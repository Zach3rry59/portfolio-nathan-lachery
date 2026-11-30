import { readFile, writeFile } from 'node:fs/promises';
import { landingEvidence, publicPages, publicSite } from '../shared/public-pages.js';

const dist = new URL('../frontend/dist/', import.meta.url);
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': publicSite + '/#nathan-lachery',
  name: 'Nathan Lachery',
  url: publicSite + '/',
  sameAs: ['https://github.com/Zach3rry59', 'https://www.linkedin.com/in/nathan-lachery/'],
};

const cvLinks = {
  '/dev': '<a href="/cv/dev.pdf">CV Développement (PDF)</a>',
  '/maintenance': '<a href="/cv/industrie.pdf">CV Maintenance (PDF)</a>',
};

const portfolioPreviews = {
  '/dev': { file: 'developpement.jpg', alt: 'Ordinateur portable affichant du code' },
  '/maintenance': { file: 'maintenance.jpg', alt: 'Moteur électrique et roulement sur un établi' },
};

function previewTags(path) {
  const preview = portfolioPreviews[path];
  if (!preview) return '<meta name="twitter:card" content="summary">';
  const imageUrl = `${publicSite}/apercus/${preview.file}`;
  return `<meta property="og:image" content="${imageUrl}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="628">
<meta property="og:image:alt" content="${escape(preview.alt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${imageUrl}">`;
}

function summary(path, page) {
  const cv = cvLinks[path] || Object.values(cvLinks).join(' · ');
  return `<main class="public-summary">
    <h1>${escape(page.title)}</h1>
    <p>${escape(page.description)}</p>
    <nav aria-label="Parcours professionnels"><a href="/">Accueil</a> · <a href="/dev">Développement web</a> · <a href="/maintenance">Maintenance industrielle</a></nav>
    <p>${cv}</p>
    <p><a href="https://cert.efset.org/ZL3F62">Anglais C1 avancé · Certificat EF SET, 63/100</a></p>
    <p><a href="mailto:lachery.nathan59@gmail.com">Contacter Nathan Lachery</a></p>
    ${path === '/' ? '<p>' + escape(landingEvidence.dev) + '</p><p>' + escape(landingEvidence.industrie) + '</p>' : ''}
    <footer><a href="${person.sameAs[0]}">GitHub</a> · <a href="${person.sameAs[1]}">LinkedIn</a></footer>
  </main>`;
}

function renderPage(template, { title, description }, head, body) {
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${escape(description)}">`)
    .replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

export async function generatePublicPages(output = dist) {
  const template = await readFile(new URL('index.html', output), 'utf8');
  for (const [path, page] of Object.entries(publicPages)) {
    const url = publicSite + path;
    const head = `<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}">
<meta property="og:url" content="${url}">${previewTags(path)}
<script type="application/ld+json">${JSON.stringify(person)}</script>`;
    const filename = path === '/' ? 'index.html' : path.slice(1) + '.html';
    await writeFile(new URL(filename, output), renderPage(template, page, head, summary(path, page)));
  }
  for (const [path, title] of [['admin', 'Administration'], ['privacy', 'Confidentialité']]) {
    const page = { title: title + ' — Nathan Lachery', description: title + ' du portfolio de Nathan Lachery.' };
    const body = '<noscript>Activez JavaScript pour ouvrir cette page. <a href="/">Retour au portfolio</a></noscript>';
    await writeFile(new URL(path + '.html', output), renderPage(template, page, '<meta name="robots" content="noindex">', body));
  }
  const entries = Object.keys(publicPages).map(path => `<url><loc>${publicSite}${path}</loc></url>`).join('');
  await writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`);
}
