import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const slugs = ['gotravel', 'blurb-books', 'map', 'mirana-app'];
const home = readFileSync('out/index.html', 'utf8');
for (const id of ['home', 'overview', 'about', 'work', 'experience', 'skills', 'applied-ai', 'contact', 'main']) {
  assert(home.includes(`id="${id}"`), `Missing section target: ${id}`);
}
for (const text of ['Software Engineer', 'GoTravel', 'Blurb Books', 'MAP', 'Mirana App', 'Medi-Connect', 'Mirana Innovations', 'GeeksforGeeks', 'Planned', 'have not been implemented']) {
  assert(home.includes(text) || home.toLowerCase().includes(text.toLowerCase()), `Missing content or disclosure: ${text}`);
}
assert(home.includes('aria-roledescription="carousel"'), 'Missing accessible carousel region');
assert(home.includes('aria-label="Pause project rotation"'), 'Missing carousel pause control');
assert(home.includes('aria-label="Show 3D ring view"') || home.includes('List View'), 'Missing showcase/ring view toggle');
assert(home.includes('moonlit-garden.webp'), 'Missing generated hero artwork');
assert(home.includes('aria-label="Main navigation"'), 'Missing labelled bottom dock');
assert(home.includes('aria-label="Next engineering chapter"'), 'Missing notebook page controls');
assert(home.includes('tech-map') && home.includes('skills-orbit'), 'Missing visual skill evidence');
assert(home.includes('class="entrance-name"') && home.includes('id="landing"'), 'Missing name-first scroll entrance');
assert(home.includes('Pause ambient motion'), 'Missing ambient motion pause control');
assert(home.includes('Turn right page forward'), 'Missing direct page-turn interaction');
for (const asset of ['squirrel-hd.webp', 'ball-pointer.png', 'circuit-pointer.svg']) {
  assert(existsSync(`out/cursors/${asset}`), `Missing cursor asset: ${asset}`);
}
assert(home.includes('contact-book-title') && home.includes('name="message"'), 'Missing contact dialog');
assert.equal((home.match(/data-map-node=/g) || []).length, 16, 'Missing measured technology-map anchors');
const ids = [...home.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate homepage IDs break navigation or accessible relationships');
for (const match of home.matchAll(/href="\/?#([^"]+)"/g)) assert(ids.includes(match[1]), `Broken homepage anchor: ${match[1]}`);
for (const id of ['map', 'mirana-app', 'websites']) {
  assert(home.includes(`id="tab-${id}"`) && home.includes(`id="panel-${id}"`), `Missing notebook tab/panel: ${id}`);
  assert(home.includes(`aria-controls="panel-${id}"`), `Broken notebook tab relationship: ${id}`);
}
let references = 0;
for (const file of ['out/index.html', ...slugs.map(slug => `out/work/${slug}/index.html`)]) {
  assert(existsSync(file), `Missing shareable case study: ${file}`);
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:src|href)="(\/[^"?]*)/g)) {
    const path = decodeURIComponent(match[1].split('#')[0]);
    assert(existsSync(`out${path}`), `${file}: missing asset or route ${path}`);
    references++;
  }
  assert(!html.includes('href="#"'), `${file}: found placeholder link`);
  if (file !== 'out/index.html') {
    assert(html.includes('My contribution.') && html.includes('ONE TECHNICAL DECISION'), `${file}: incomplete case study`);
    const slug = file.split('/')[2];
    assert(html.includes(`https://rpragya.github.io/work/${slug}/`), `${file}: missing case-study canonical URL`);
  }
}
for (const url of ['mailto:pragyarai.work@gmail.com', 'https://github.com/Rpragya', 'https://www.linkedin.com/in/pragya-rai-5096a21b1/']) {
  assert(home.includes(url), `Missing functional contact URL: ${url}`);
}
for (const [slug, url] of [['gotravel','https://go-travel-jet.vercel.app/'], ['blurb-books','https://blurb-books.vercel.app/']]) {
  assert(readFileSync(`out/work/${slug}/index.html`, 'utf8').includes(url), `Missing live project URL: ${url}`);
}
assert(existsSync('out/Pragya-Rai-Resume.docx'), 'Missing downloadable résumé');
assert(existsSync('out/robots.txt') && existsSync('out/sitemap.xml'), 'Missing SEO exports');
const sitemap = readFileSync('out/sitemap.xml', 'utf8');
slugs.forEach(slug => assert(sitemap.includes(`/work/${slug}/`), `Missing sitemap entry: ${slug}`));
console.log(`Verified 9 section targets, 4 shareable case studies, ${references} asset/route references, notebook relationships, carousel controls, disclosures, résumé and SEO exports.`);
