import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { translations } from '../../js/translations.js';

function keyPaths(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value)) return [`${path}[]`];
    if (value && typeof value === 'object') return keyPaths(value, path);
    return [path];
  });
}

test('es and en locales exist', () => {
  assert.ok(translations.es);
  assert.ok(translations.en);
});

test('es and en have identical key shapes', () => {
  const esKeys = keyPaths(translations.es).sort();
  const enKeys = keyPaths(translations.en).sort();
  assert.deepEqual(enKeys, esKeys);
});

test('array fields have the same length in both locales', () => {
  assert.equal(
    translations.es.features.serviceManagement.bullets.length,
    translations.en.features.serviceManagement.bullets.length
  );
  assert.equal(
    translations.es.benefits.cards.length,
    translations.en.benefits.cards.length
  );
  assert.equal(
    translations.es.customization.items.length,
    translations.en.customization.items.length
  );
});

// Crawlers read the HTML; visitors get it replaced by translations.js.
test('the Spanish text in index.html is the one in translations.js', () => {
  const html = readFileSync(
    new URL('../../index.html', import.meta.url),
    'utf8'
  );
  const clean = text => text.replace(/\s+/g, ' ').trim();
  const found = [...html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)];
  assert.ok(found.length > 100);
  for (const [, path, text] of found) {
    const expected = path
      .split('.')
      .reduce((value, key) => value?.[key], translations.es);
    assert.equal(clean(text), clean(String(expected)), path);
  }
});
