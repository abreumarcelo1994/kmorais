const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeLinkUrl, preserveWhatsAppMessage } = require('../cms.src.js');
const { isAllowedLocalApiRequest } = require('../server.js');

test('CMS links allow only HTTP and HTTPS destinations', () => {
  assert.equal(normalizeLinkUrl('javascript:alert(1)'), '');
  assert.equal(normalizeLinkUrl('data:text/html,example'), '');
  assert.equal(normalizeLinkUrl('https://www.instagram.com/kemoraiso/'), 'https://www.instagram.com/kemoraiso/');
  assert.equal(normalizeLinkUrl('/portfolio'), 'https://kellymorais.com.br/portfolio');
});

test('CMS WhatsApp number updates preserve the button-specific message', () => {
  const updatedLink = new URL(preserveWhatsAppMessage(
    'https://wa.me/5511956367834',
    'https://wa.me/5511999999999?text=Oi%2C%20Kelly!%20Quero%20um%20orcamento.'
  ));

  assert.equal(updatedLink.pathname, '/5511956367834');
  assert.equal(updatedLink.searchParams.get('text'), 'Oi, Kelly! Quero um orcamento.');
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
