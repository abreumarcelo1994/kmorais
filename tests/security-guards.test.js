const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeLinkUrl } = require('../cms.src.js');
const { isAllowedLocalApiRequest } = require('../server.js');

test('CMS links allow only HTTP and HTTPS destinations', () => {
  assert.equal(normalizeLinkUrl('javascript:alert(1)'), '');
  assert.equal(normalizeLinkUrl('data:text/html,example'), '');
  assert.equal(normalizeLinkUrl('https://www.instagram.com/kemoraiso/'), 'https://www.instagram.com/kemoraiso/');
  assert.equal(normalizeLinkUrl('/portfolio'), 'https://kellymorais.com.br/portfolio');
});

test('development APIs accept only local hosts and matching origins', () => {
  assert.equal(isAllowedLocalApiRequest({ headers: { host: 'localhost:3000' } }), true);
  assert.equal(
    isAllowedLocalApiRequest({
      headers: { host: 'localhost:3000', origin: 'http://localhost:3000' }
    }, true),
    true
  );
  assert.equal(
    isAllowedLocalApiRequest({
      headers: { host: 'localhost:3000', origin: 'https://attacker.example' }
    }),
    false
  );
  assert.equal(
    isAllowedLocalApiRequest({ headers: { host: 'example.com' } }),
    false
  );
  assert.equal(
    isAllowedLocalApiRequest({ headers: { host: 'localhost:3000' } }, true),
    false
  );
});
