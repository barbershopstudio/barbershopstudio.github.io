import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path =>
  readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8').replace(
    /\s+/g,
    ' '
  );
const pages = { html: read('index.html'), copy: read('js/translations.js') };

// Things the product does not do. Bring a line back only with the feature.
const FALSE_CLAIMS = [
  /especialidad/i,
  /specialt/i,
  /as[ií]gnalo a un barbero|assign it to a barber/i,
  /pantalla de (acceso|inicio de sesión)|sign-in screen/i,
  /en los correos|correos del sistema|system's emails|and its emails|emails the system sends/i,
  /inventario|inventory|\bPOS\b/i,
  /7 ?hrs/i,
  /Escríbenos para coordinar el pago|Write to us to arrange payment/i,
];

for (const [name, text] of Object.entries(pages)) {
  test(`${name}: makes no claim the app can't keep`, () => {
    for (const claim of FALSE_CLAIMS) assert.doesNotMatch(text, claim);
  });

  test(`${name}: uses the official product name`, () => {
    assert.match(text, /Barbershop Studio App/);
    assert.doesNotMatch(text, /Studio Barbershop Pro/);
  });
}

test('head has no placeholder verification code or duplicate hreflang', () => {
  assert.doesNotMatch(pages.html, /google-site-verification|hreflang/);
});

test('og:image declares the real size of the file', () => {
  assert.match(pages.html, /og:image:width" content="1920"/);
  assert.match(pages.html, /og:image:height" content="1600"/);
});
