import { mkdir, readdir, readFile, writeFile, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { pages, renderRoute } from './.vite-build/site.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const origin = (process.env.SITE_ORIGIN || '').replace(/\/$/, '');
if (origin && (new URL(origin).origin !== origin || new URL(origin).protocol !== 'https:')) {
  throw new Error('Set SITE_ORIGIN to the HTTPS origin of the approved site.');
}
const assets = new Map();
const routes = [...pages.keys()].filter(path => path !== '/');
for (const path of pages.keys()) {
  assets.set(path.slice(1) + 'index.html', renderRoute(path, origin));
}
for (const name of ['site.css', 'favicon.svg', 'social-en.png', 'social-fr.png']) {
  assets.set('assets/' + name, await readFile(join(root, 'assets', name)));
}
for (const lang of ['EN', 'FR']) {
  const name = 'cv/Houssam_Mikh_' + lang + '.pdf';
  assets.set(name, await readFile(join(root, 'assets', name)));
}
assets.set('404.html', await readFile(join(root, '404.html')));
assets.set('robots.txt', 'User-agent: *\nAllow: /\n' + (origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''));
if (origin) assets.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${origin}${route}</loc></url>`).join('')}</urlset>`);

// Refuse to mix private or stale files into a release.
await mkdir(out, {recursive:true});
async function checkDirectory(relative = '') {
  for (const entry of await readdir(join(out, relative), {withFileTypes:true})) {
    const name = relative ? relative + '/' + entry.name : entry.name;
    if (name === 'sitemap.xml' && entry.isFile() && !origin) await unlink(join(out,name));
    else if (entry.isDirectory()) await checkDirectory(name);
    else if (!entry.isFile() || !assets.has(name)) throw new Error('Unexpected output file: ' + name + '. Move it outside dist before rebuilding.');
  }
}
await checkDirectory();
for (const [name, content] of assets) {
  const dest = join(out,name);
  await mkdir(dirname(dest),{recursive:true});
  await writeFile(dest,content);
}
console.log(`Built ${routes.length} localized pages and ${assets.size} public files in ${out}`);

