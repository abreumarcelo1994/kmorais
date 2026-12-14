const test = require('node:test');
const assert = require('node:assert/strict');
const { KMCMS } = require('../cms.src.js');

function installBrowserGlobals({ isAdminPage = false, visibilityState = 'visible' } = {}) {
  const originalWindow = global.window;
  const originalDocument = global.document;
  const intervals = [];
  const windowListeners = {};
  const documentListeners = {};

  global.window = {
    addEventListener(type, listener) {
      windowListeners[type] = listener;
    },
    setInterval(callback, delay) {
      intervals.push({ callback, delay });
      return intervals.length;
    }
  };
  global.document = {
    visibilityState,
    addEventListener(type, listener) {
      documentListeners[type] = listener;
    },
    getElementById(id) {
      return id === 'admin-save-btn' && isAdminPage ? {} : null;
    }
  };

  return {
    documentListeners,
    intervals,
    windowListeners,
    restore() {
      if (originalWindow === undefined) delete global.window;
      else global.window = originalWindow;
      if (originalDocument === undefined) delete global.document;
      else global.document = originalDocument;
    }
  };
}

test('public pages refresh immediately, on focus, and on the polling interval', async () => {
  const browser = installBrowserGlobals();
  try {
    const cms = Object.create(KMCMS.prototype);
    const pending = [];
    cms.fetchPublishedContent = () => new Promise(resolve => pending.push(resolve));

    cms.startPublishedContentSync();
    assert.equal(pending.length, 1);
    assert.equal(browser.intervals[0].delay, 15000);
    assert.equal(typeof browser.windowListeners.focus, 'function');
    assert.equal(typeof browser.documentListeners.visibilitychange, 'function');

    browser.windowListeners.focus();
    assert.equal(pending.length, 1, 'overlapping refreshes are suppressed');

    pending[0](null);
    await Promise.resolve();
    await Promise.resolve();

    browser.intervals[0].callback();
    assert.equal(pending.length, 2);
  } finally {
    browser.restore();
  }
});

test('a later published version is applied to an already-open public page', async () => {
  const browser = installBrowserGlobals();
  const originalFetch = global.fetch;
  const originalLocalStorage = global.localStorage;
  const storage = new Map();
  const versions = [
    { updatedAt: '2026-12-13T21:00:00.000Z', hero: { title: 'Primeira versão' } },
    { updatedAt: '2026-12-13T21:01:00.000Z', hero: { title: 'Versão atualizada' } }
  ];

  global.localStorage = {
    getItem(key) {
      return storage.has(key) ? storage.get(key) : null;
    },
    setItem(key, value) {
      storage.set(key, String(value));
    }
  };
  global.fetch = async (_url, options) => {
    assert.equal(options.cache, 'no-store');
    return { ok: true, json: async () => versions.shift() };
  };

  try {
    const cms = Object.create(KMCMS.prototype);
    let applyCount = 0;
    cms.applyToPage = async () => {
      applyCount += 1;
    };

    cms.startPublishedContentSync();
    await cms.publishedContentSyncInFlight;
    assert.equal(cms.data.hero.title, 'Primeira versão');

    browser.intervals[0].callback();
    await cms.publishedContentSyncInFlight;

    assert.equal(cms.data.hero.title, 'Versão atualizada');
    assert.equal(applyCount, 2);
    assert.equal(
      JSON.parse(storage.get('kmorais_cms_content_v1')).hero.title,
      'Versão atualizada'
    );
  } finally {
    browser.restore();
    if (originalFetch === undefined) delete global.fetch;
    else global.fetch = originalFetch;
    if (originalLocalStorage === undefined) delete global.localStorage;
    else global.localStorage = originalLocalStorage;
  }
});

test('admin pages do not start public-content polling', () => {
  const browser = installBrowserGlobals({ isAdminPage: true });
  try {
    const cms = Object.create(KMCMS.prototype);
    let fetchCount = 0;
    cms.fetchPublishedContent = () => {
      fetchCount += 1;
      return Promise.resolve(null);
    };

    cms.startPublishedContentSync();

    assert.equal(fetchCount, 0);
    assert.equal(browser.intervals.length, 0);
  } finally {
    browser.restore();
  }
});

test('hidden public pages skip refreshes until they become visible', () => {
  const browser = installBrowserGlobals({ visibilityState: 'hidden' });
  try {
    const cms = Object.create(KMCMS.prototype);
    let fetchCount = 0;
    cms.fetchPublishedContent = () => {
      fetchCount += 1;
      return Promise.resolve(null);
    };

    cms.startPublishedContentSync();
    assert.equal(fetchCount, 0);

    global.document.visibilityState = 'visible';
    browser.documentListeners.visibilitychange();
    assert.equal(fetchCount, 1);
  } finally {
    browser.restore();
  }
});
