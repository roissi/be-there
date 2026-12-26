import assert from 'node:assert/strict';
import { test } from 'node:test';

// Run against a local production build or set SEO_BASE_URL after deployment.
const origin = 'https://bethere.cyrildegraeve.dev';
const base = process.env.SEO_BASE_URL || 'http://localhost:3000';
const articles = [
  'anne-lamort',
  'hugues-de-bourbon',
  'numero-k',
  'pierre-saunier',
  'assistant-genai',
];
const paths = { fr: '/fr/etudes-de-cas/', en: '/en/case-studies/' };

async function get(path, status = 200) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' });
  assert.equal(response.status, status, path);
  return response;
}

for (const locale of ['fr', 'en']) {
  const lang = locale.toUpperCase();
  const cv = `/Cyril-De-Graeve-CV-${lang}.pdf`;

  test(`${lang}: both legacy document links point to the current CV`, async () => {
    for (const path of [
      `/CV_${lang}_CyrilDeGraeve.pdf`,
      `/TekFile_${lang}.pdf`,
    ]) {
      const redirect = await get(path, 308);
      assert.equal(
        new URL(redirect.headers.get('location'), base).href,
        new URL(cv, base).href
      );
    }
    const pdf = await get(cv);
    assert.match(pdf.headers.get('content-type'), /application\/pdf/);
    assert.equal(
      Buffer.from(await pdf.arrayBuffer()).toString('ascii', 0, 5),
      '%PDF-'
    );
  });

  test(`${lang}: portfolio metadata is present without JavaScript`, async () => {
    const page = await get('/' + locale);
    assert.doesNotMatch(page.headers.get('x-robots-tag') || '', /noindex/);
    const html = await page.text();
    const head = html.split('</head>')[0];
    assert.ok(head.includes(`<html lang="${locale}"`));
    assert.ok(head.includes(`rel="canonical" href="${origin}/${locale}"`));
    assert.match(head, /name="robots" content="index, follow"/);
    assert.ok(html.includes(`href="${cv}"`));
    const image = `/bethere-${locale}.jpg`;
    assert.ok(head.includes(`property="og:image" content="${origin}${image}"`));
    assert.match((await get(image)).headers.get('content-type'), /image\/jpeg/);
  });

  test(`${lang}: profile, CV and services match the rendered portfolio`, async () => {
    const html = await (await get('/' + locale)).text();
    const data = html.match(
      /<script type="application\/ld\+json">([^<]+)<\/script>/
    );
    assert.ok(data);
    assert.doesNotMatch(data[1], /\/(?:movie|flop|TekFile_|CV_)/);
    const profile = JSON.parse(data[1]);
    const url = `${origin}/${locale}`;
    assert.equal(profile['@type'], 'ProfilePage');
    assert.equal(profile.url, url);
    assert.equal(profile.inLanguage, locale);
    const { mainEntity: person, isPartOf: site, mentions: studies } = profile;
    assert.equal(site['@type'], 'WebSite');
    assert.equal(site.url, origin + '/');
    assert.equal(site.author['@id'], person['@id']);
    assert.equal(person['@type'], 'Person');
    assert.equal(person['@id'], 'https://www.cyrildegraeve.dev/#person');
    assert.equal(person.name, 'Cyril De Graeve');
    assert.equal(person.subjectOf.url, origin + cv);
    assert.equal(person.subjectOf.inLanguage, locale);
    assert.equal(person.subjectOf.encodingFormat, 'application/pdf');
    assert.ok(html.includes(`href="mailto:${person.email}"`));

    const ids = new Set();
    for (const { itemOffered } of person.makesOffer) {
      assert.equal(itemOffered['@type'], 'Service');
      assert.equal(itemOffered.provider['@id'], person['@id']);
      assert.ok(itemOffered.name && !itemOffered.name.startsWith('meta.'));
      ids.add(itemOffered['@id']);
    }
    assert.equal(ids.size, 4);

    const cards = [...html.matchAll(/<article\b[^>]*\bid="([^"]+)"/g)];
    assert.equal(studies['@type'], 'ItemList');
    assert.deepEqual(
      cards.map((card) => card[1]),
      articles
    );
    assert.equal(studies.numberOfItems, cards.length);
    assert.equal(studies.itemListElement.length, cards.length);
    const topics = new Set();
    studies.itemListElement.forEach(({ position, item }, index) => {
      assert.equal(position, index + 1);
      const slug = cards[index][1];
      assert.equal(item.url, origin + paths[locale] + slug);
      assert.ok(html.includes(`href="${paths[locale]}${slug}"`));
      assert.equal(item.inLanguage, locale);
      assert.equal(item.author['@id'], person['@id']);
      assert.ok(item.about?.length, item.name);
      for (const topic of item.about) topics.add(topic['@id']);
    });
    assert.deepEqual(topics, ids);
  });

  for (const slug of articles) {
    test(`${lang}: ${slug} has a canonical, translated article and return link`, async () => {
      const path = paths[locale] + slug;
      const url = origin + path;
      const html = await (await get(path)).text();
      const head = html.split('</head>')[0];
      assert.ok(head.includes(`<html lang="${locale}"`));
      assert.ok(head.includes(`rel="canonical" href="${url}"`));
      assert.ok(head.includes(`property="og:url" content="${url}"`));
      assert.match(head, /property="og:type" content="article"/);
      assert.doesNotMatch(head, /noindex/);
      for (const [language, prefix] of Object.entries({
        ...paths,
        'x-default': paths.en,
      })) {
        assert.ok(
          head
            .toLowerCase()
            .includes(`hreflang="${language}" href="${origin}${prefix}${slug}"`)
        );
      }
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
      assert.ok(html.includes(`href="/${locale}#${slug}"`));
      assert.ok(html.includes(`href="${cv}"`));
      const next = articles[(articles.indexOf(slug) + 1) % articles.length];
      assert.ok(html.includes(`href="${paths[locale]}${next}"`));
      if (slug === 'pierre-saunier') {
        assert.ok(
          html.includes('href="https://pierre-saunier.fr/search-advanced"')
        );
      }
      const data = html.match(
        /<script type="application\/ld\+json">([^<]+)<\/script>/
      );
      assert.ok(data);
      const graph = JSON.parse(data[1])['@graph'];
      const article = graph.find((entry) => entry['@type'] === 'Article');
      const crumbs = graph.find((entry) => entry['@type'] === 'BreadcrumbList');
      assert.equal(article.url, url);
      assert.equal(
        article.author['@id'],
        'https://www.cyrildegraeve.dev/#person'
      );
      assert.equal(article.inLanguage, locale);
      assert.equal(article.articleSection.length, 4);
      assert.equal((html.match(/<h2\b/g) ?? []).length, 4);
      assert.equal(crumbs.itemListElement.at(-1).item, url);
      assert.ok(head.includes(article.image));
      assert.match(
        (await get(new URL(article.image).pathname)).headers.get(
          'content-type'
        ),
        /image\/webp/
      );
    });
  }
}

test('unpublished and mismatched study URLs do not expose duplicate pages', async () => {
  for (const path of [
    '/en/etudes-de-cas/anne-lamort',
    '/fr/case-studies/numero-k',
    '/fr/etudes-de-cas/unknown',
  ]) {
    await get(path, 404);
  }
});

test('cinema stays accessible but outside the portfolio index', async () => {
  const sitemap = await (await get('/sitemap.xml')).text();
  assert.equal(
    (sitemap.match(/<loc>/g) ?? []).length,
    2 * (articles.length + 1)
  );
  for (const lang of ['en', 'fr']) {
    assert.ok(sitemap.includes(`<loc>${origin}/${lang}</loc>`));
    for (const slug of articles)
      assert.ok(sitemap.includes(`<loc>${origin}${paths[lang]}${slug}</loc>`));
  }
  assert.doesNotMatch(sitemap, /\/(movie|flop)/);

  for (const year of [2024, 2025, 2026]) {
    const html = await (await get('/movie' + year)).text();
    assert.match(html, /name="robots" content="noindex/);
    assert.doesNotMatch(html, /"@type":"ProfilePage"/);
    if (year === 2026)
      assert.ok(html.includes('/movies/2026/top-cine-2026.jpg'));
  }
  const cover = await get('/movies/2026/top-cine-2026.jpg');
  assert.equal(cover.headers.get('x-robots-tag'), 'noindex');
});
