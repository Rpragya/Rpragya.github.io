import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('out/index.html', 'utf8');
for (const id of ['home', 'about', 'work', 'experience', 'skills', 'contact', 'main']) {
  assert(html.includes(`id="${id}"`), `Missing navigation target: ${id}`);
}
for (const content of ['Pragya', 'GoTravel', 'Blurb Books', 'Medi-Connect', 'Mirana Innovations', 'GeeksforGeeks']) {
  assert(html.includes(content), `Missing content: ${content}`);
}
const localPaths = [...html.matchAll(/(?:src|href)="(\/[^"#?]*)/g)].map(match => match[1]);
for (const path of localPaths) {
  assert(existsSync(`out${decodeURIComponent(path)}`), `Missing local resource: ${path}`);
}
assert(html.includes('mailto:pragyarai.work@gmail.com'), 'Missing email link');
assert(html.includes('https://go-travel-jet.vercel.app'), 'Missing GoTravel live URL');
assert(html.includes('https://blurb-books.vercel.app'), 'Missing Blurb Books live URL');
assert(existsSync('out/robots.txt') && existsSync('out/sitemap.xml'), 'Missing SEO output');
assert(existsSync('out/images/social-card.png'), 'Missing social preview');
assert(!html.includes('href="#"'), 'Found a placeholder link');
console.log(`Verified all 7 section targets, project content, ${localPaths.length} local asset references, contact/project links and SEO exports.`);
