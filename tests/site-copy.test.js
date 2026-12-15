const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { applySiteCopy } = require('../cms.src.js');

function installTemplateDocument() {
  const originalDocument = global.document;
  global.document = {
    createElement() {
      return {
        content: { children: [] },
        _html: '',
        set innerHTML(value) {
          this._html = String(value);
        },
        get innerHTML() {
          return this._html;
        }
      };
    }
  };
  return () => {
    if (originalDocument === undefined) delete global.document;
    else global.document = originalDocument;
  };
}

test('content.json includes a persisted value for every bound public copy key', () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const capa = fs.readFileSync(path.join(root, 'capa.js'), 'utf8');
  const content = JSON.parse(fs.readFileSync(path.join(root, 'content.json'), 'utf8'));
  const keys = new Set([...`${html}\n${capa}`.matchAll(/data-cms-copy="([^"]+)"/g)].map(match => match[1]));
  const missing = [...keys].filter(key => !Object.prototype.hasOwnProperty.call(content.siteCopy, key));

  assert.deepEqual(missing, []);
});

test('capa loads between CMS and interaction scripts so its contact CTA is wired', () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const cmsPosition = html.indexOf('<script src="cms.js"');
  const capaPosition = html.indexOf('<script src="capa.js"');
  const interactionsPosition = html.indexOf('<script src="script.js"');
  const capa = fs.readFileSync(path.join(root, 'capa.js'), 'utf8');

  assert.ok(cmsPosition >= 0 && cmsPosition < capaPosition);
  assert.ok(capaPosition < interactionsPosition);
  assert.match(capa, /id="hero-title"/);
  assert.match(capa, /data-open-contact=""/);
});

test('portfolio has the five configured niches and exact video capacities', () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const content = JSON.parse(fs.readFileSync(path.join(root, 'content.json'), 'utf8'));
  const expected = {
    beleza: 8,
    saude: 6,
    comidas: 4,
    casa: 2,
    tech: 3
  };

  assert.deepEqual(content.categories.map(category => [category.id, category.capacity]), [
    ['beleza', 8],
    ['saude', 6],
    ['comidas', 4],
    ['tech', 3],
    ['casa', 2]
  ]);
  assert.equal(content.portfolioVideos.length, 23);

  for (const [id, capacity] of Object.entries(expected)) {
    const marker = `data-category="${id}"`;
    const start = html.indexOf(marker);
    assert.notEqual(start, -1, `missing category ${id}`);
    const next = html.indexOf('<div class="category-block reveal"', start + marker.length);
    const end = next === -1 ? html.indexOf('</section>', start) : next;
    const block = html.slice(start, end);
    assert.equal((block.match(/<article class="video-card"/g) || []).length, capacity);
  }
});

test('site copy updates bound text and attributes without changing unrelated elements', () => {
  const restoreDocument = installTemplateDocument();
  const textElement = {
    dataset: { cmsCopy: 'header.status' },
    innerHTML: 'Original'
  };
  const attributeElement = {
    dataset: { cmsCopy: 'seo.description', cmsCopyAttribute: 'content' },
    attributes: { content: 'Old description' },
    getAttribute(name) {
      return this.attributes[name] || null;
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    }
  };
  const unrelatedElement = {
    dataset: { cmsCopy: 'not.in.content' },
    innerHTML: 'Untouched'
  };
  const parsedDocument = {
    querySelectorAll: () => [textElement, attributeElement, unrelatedElement],
    querySelector: () => null
  };

  try {
    const changed = applySiteCopy({
      'header.status': 'Disponível para novos projetos',
      'seo.description': 'Descrição atualizada'
    }, parsedDocument);

    assert.equal(changed, true);
    assert.equal(textElement.innerHTML, 'Disponível para novos projetos');
    assert.equal(attributeElement.attributes.content, 'Descrição atualizada');
    assert.equal(unrelatedElement.innerHTML, 'Untouched');
  } finally {
    restoreDocument();
  }
});

test('site copy updates FAQ and service text in the structured-data graph', () => {
  const schemaScript = {
    textContent: JSON.stringify({
      '@graph': [
        {
          '@type': 'FAQPage',
          mainEntity: [{
            '@type': 'Question',
            name: 'Pergunta antiga',
            acceptedAnswer: { '@type': 'Answer', text: 'Resposta antiga' }
          }]
        },
        {
          '@type': 'ProfessionalService',
          hasOfferCatalog: {
            itemListElement: [{
              itemOffered: { '@type': 'Service', name: 'Serviço antigo' }
            }]
          }
        }
      ]
    })
  };
  const parsedDocument = {
    querySelectorAll: () => [],
    querySelector: () => schemaScript
  };

  const changed = applySiteCopy({
    'schema.faq.1.question': 'Pergunta atualizada',
    'schema.faq.1.answer': 'Resposta atualizada',
    'schema.service.offer.1.name': 'Novo serviço'
  }, parsedDocument);
  const graph = JSON.parse(schemaScript.textContent)['@graph'];

  assert.equal(changed, true);
  assert.equal(graph[0].mainEntity[0].name, 'Pergunta atualizada');
  assert.equal(graph[0].mainEntity[0].acceptedAnswer.text, 'Resposta atualizada');
  assert.equal(graph[1].hasOfferCatalog.itemListElement[0].itemOffered.name, 'Novo serviço');
});
