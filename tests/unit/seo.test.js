import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';

const SITE = 'https://www.barbershop-studio.com';
const ROOT = new URL('../../', import.meta.url);
const read = path => readFileSync(new URL(path, ROOT), 'utf8');

// Every page at the root or one folder deep is checked, so new ones are too.
const files = globSync(['*.html', '*/index.html'], {
  cwd: ROOT,
  exclude: ['node_modules', 'playwright-report', 'dist'],
});
const pages = files.map(file => {
  const html = read(file);
  const one = pattern => html.match(pattern)?.[1].replace(/\s+/g, ' ').trim();
  return {
    file,
    html,
    url: `${SITE}/${file.replace(/index\.html$/, '')}`,
    noindex: /name="robots"\s+content="noindex/.test(html),
    title: one(/<title>([^<]*)<\/title>/),
    description: one(/name="description"\s+content="([^"]*)"/),
    canonical: one(/rel="canonical"\s+href="([^"]*)"/),
    ogUrl: one(/property="og:url"\s+content="([^"]*)"/),
  };
});
const indexable = pages.filter(page => !page.noindex);
const sitemap = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(
  match => match[1]
);

for (const page of pages) {
  test(`${page.file}: one h1, a title and no useless tags`, () => {
    assert.equal(page.html.match(/<h1[\s>]/g)?.length, 1);
    assert.ok(page.title.length > 0 && page.title.length <= 65, page.title);
    assert.doesNotMatch(
      page.html,
      /maximum-scale|user-scalable|name="(keywords|classification|category|twitter:site|msapplication-config)"/
    );
  });

  test(`${page.file}: never uses the address that redirects`, () => {
    assert.doesNotMatch(page.html, /https?:\/\/barbershop-studio\.com/);
  });
}

for (const page of indexable) {
  test(`${page.file}: canonical, og:url and description`, () => {
    assert.equal(page.canonical, page.url);
    assert.equal(page.ogUrl, page.url);
    const { length } = page.description;
    assert.ok(length >= 70 && length <= 160, `description: ${length}`);
  });

  test(`${page.file}: JSON-LD parses`, () => {
    for (const [, json] of page.html.matchAll(
      /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
    ))
      JSON.parse(json);
  });
}

test('titles and descriptions are not repeated', () => {
  for (const key of ['title', 'description']) {
    const values = indexable.map(page => page[key]);
    assert.equal(new Set(values).size, values.length, key);
  }
});

test('the sitemap lists exactly the indexable pages', () => {
  assert.deepEqual(sitemap.sort(), indexable.map(page => page.url).sort());
});

test('robots.txt allows everything and points to the sitemap', () => {
  const robots = read('robots.txt');
  assert.match(robots, new RegExp(`^Sitemap: ${SITE}/sitemap.xml$`, 'm'));
  assert.doesNotMatch(robots, /^(Disallow: \/|Crawl-delay)/m);
});

// The workflows copy a hand-written list: a page left out never goes live.
for (const workflow of ['ci-cd.yml', 'release.yml']) {
  test(`${workflow} deploys every page and only files that exist`, () => {
    const copied = read(`.github/workflows/${workflow}`)
      .match(/cp -r ([\s\S]*?)dist\//)[1]
      .split(/[\s\\]+/)
      .filter(Boolean);
    for (const { file } of pages)
      assert.ok(copied.includes(file.split('/')[0]), `${file} is missing`);
    for (const path of copied)
      assert.ok(existsSync(new URL(path, ROOT)), `${path} does not exist`);
  });
}

const home = pages.find(page => page.file === 'index.html');
const subpages = indexable.filter(page => page !== home);

test('the home page says what it is and where', () => {
  const h1 = home.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  for (const text of [home.title, h1]) {
    assert.match(text, /barber[ií]as?/i);
    assert.match(text, /Costa Rica/);
  }
});

test('structured data names the site, the company and the product', () => {
  const graph = JSON.parse(
    home.html.match(/id="structured-data"[^>]*>([\s\S]*?)<\/script>/)[1]
  )['@graph'];
  assert.deepEqual(
    graph.map(node => node['@type']),
    ['WebSite', 'Organization', 'SoftwareApplication']
  );
  for (const offer of graph[2].offers) {
    assert.equal(offer.priceSpecification.unitCode, 'MON');
    assert.equal(offer.priceSpecification.price, offer.price);
  }
});

// Reads width and height from the JPEG itself.
function jpegSize(path) {
  const data = readFileSync(new URL(path, ROOT));
  for (let i = 2; i < data.length; i += 2 + data.readUInt16BE(i + 2))
    if (data[i + 1] >= 0xc0 && data[i + 1] <= 0xc2)
      return [data.readUInt16BE(i + 7), data.readUInt16BE(i + 5)];
}

// width and height of a lossy WebP.
function webpSize(path) {
  const data = readFileSync(new URL(path, ROOT));
  assert.equal(data.toString('latin1', 12, 16), 'VP8 ', path);
  return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
}

for (const page of pages) {
  test(`${page.file}: links and files exist, images declare their shape`, () => {
    const base = page.file.replace(/index\.html$|404\.html$/, '');
    const local = [...page.html.matchAll(/\s(?:href|src)="([^"]+)"/g)]
      .map(match => match[1])
      .filter(url => !/^(https?:|mailto:|#)/.test(url));
    for (const url of local) {
      const path = url.split('#')[0];
      const file = path.startsWith('/') ? path.slice(1) : base + path;
      const target =
        file === '' || file.endsWith('/') ? `${file}index.html` : file;
      assert.ok(existsSync(new URL(target, ROOT)), `${url} is broken`);
    }
    for (const [tag] of page.html.matchAll(/<img[^>]*>/g)) {
      const attr = name => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
      assert.ok(attr('alt'), tag);
      const [width, height] = webpSize(attr('src').replace(/^\//, ''));
      const declared = Number(attr('width')) / Number(attr('height'));
      assert.ok(Math.abs(declared - width / height) < 0.02, attr('src'));
    }
  });
}

for (const page of indexable) {
  test(`${page.file}: has a share image of the declared size`, () => {
    const image = page.html.match(
      /property="og:image"\s+content="https:\/\/www\.barbershop-studio\.com\/([^"]+)"/
    )[1];
    assert.deepEqual(jpegSize(image), [1200, 630]);
    assert.match(page.html, /og:image:width" content="1200"/);
    assert.match(page.html, /og:image:height" content="630"/);
  });
}

for (const page of subpages) {
  const path = page.url.slice(SITE.length);

  test(`${page.file}: linked from the home page and links to signup`, () => {
    assert.ok(home.html.includes(`href="${path}"`));
    assert.match(
      page.html,
      /class="btn[^"]*"\s+href="https:\/\/app\.barbershop-studio\.com\/signup"/
    );
  });

  // The header and footer are copied by hand, so they must not drift apart.
  test(`${page.file}: same header and footer as the other pages`, () => {
    const shared = html => [
      html
        .match(/<nav class="site-nav[\s\S]*?<\/nav>/)[0]
        .replace('aria-current="page"', ''),
      html.match(/<footer class="site-footer[\s\S]*?<\/footer>/)[0],
    ];
    const compact = html => shared(html).map(part => part.replace(/\s+/g, ''));
    assert.deepEqual(compact(page.html), compact(subpages[0].html));
  });
}

test('prices are the same on every page', () => {
  const prices = html =>
    [...new Set(html.match(/₡\d\d,\d{3}\s*<span/g))].map(p => p.slice(0, 7));
  assert.deepEqual(prices(home.html), ['₡17,000', '₡23,000']);
  const pricing = pages.find(page => page.file === 'precios/index.html');
  assert.deepEqual(prices(pricing.html), prices(home.html));
});
