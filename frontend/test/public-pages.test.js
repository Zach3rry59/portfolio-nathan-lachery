import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFile, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { generatePublicPages } from '../../scripts/public-pages.mjs';
import { profileFromPath, profilePath, initialScene, publicPages } from '../../shared/public-pages.js';
test('Direct candidature routes select the right profile, including trailing slash',()=>{
  for(const path of ['/maintenance','/maintenance/']) { assert.equal(profileFromPath(path),'industrie');assert.equal(initialScene(path),'profile'); }
  assert.equal(profileFromPath('/dev'),'dev');assert.equal(initialScene('/dev'),'profile');assert.equal(initialScene('/'),'home');
  assert.equal(profilePath('industrie'),'/maintenance');assert.equal(profilePath('dev'),'/dev');
  assert.match(publicPages['/maintenance'].description,/poste en maintenance industrielle/);assert.match(publicPages['/dev'].description,/junior/);
});

test('Public routes contain a readable profile and crawlable links before JavaScript runs', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'portfolio-pages-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await copyFile(new URL('../index.html', import.meta.url), join(dir, 'index.html'));
  await generatePublicPages(pathToFileURL(dir + sep));
  for (const [path, page] of Object.entries(publicPages)) {
    const file = path === '/' ? 'index' : path.slice(1);
    const html = await readFile(join(dir, file + '.html'), 'utf8');
    assert.ok(html.includes('<h1>' + page.title + '</h1>'));
    assert.ok(html.includes('<p>' + page.description + '</p>'));
    assert.ok(html.includes('rel="canonical" href="https://nathan-lachery.pages.dev' + path + '"'));
    if (path === '/dev' || path === '/maintenance') {
      const fileName = path === '/dev' ? 'developpement.jpg' : 'maintenance.jpg';
      const image = 'https://nathan-lachery.pages.dev/apercus/' + fileName;
      assert.ok(html.includes(`<meta property="og:image" content="${image}">`));
      const bytes = await readFile(new URL('../public/apercus/' + fileName, import.meta.url));
      assert.equal(bytes.readUInt16BE(0), 0xffd8);
    }
    for (const href of ['/dev', '/maintenance', 'https://cert.efset.org/ZL3F62', 'https://www.linkedin.com/in/nathan-lachery/']) assert.ok(html.includes('href="' + href + '"'));
    assert.doesNotMatch(html, /noindex|<div id="root"><noscript>/);
    if (path === '/') {
      for (const link of ['/cv/dev.pdf', '/cv/industrie.pdf', 'mailto:lachery.nathan59@gmail.com']) assert.ok(html.includes('href="' + link + '"'));
      assert.match(html, /application de gestion de clés/);
      assert.match(html, /remplacement d’un moteur thermique/);
    }
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(person.name, 'Nathan Lachery');
  }
  const sitemap = await readFile(join(dir, 'sitemap.xml'), 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname), Object.keys(publicPages));
  for (const path of ['admin', 'privacy']) {
    const html = await readFile(join(dir, path + '.html'), 'utf8');
    assert.match(html, /name="robots" content="noindex"/);
    assert.doesNotMatch(html, /rel="canonical"|application\/ld\+json/);
  }
});
