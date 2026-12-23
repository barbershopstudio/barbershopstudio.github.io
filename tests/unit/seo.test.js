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
