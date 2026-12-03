import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { locales } from '../src/content.mjs';

const read = (path, encoding) => readFile(new URL('../' + path, import.meta.url), encoding);
const prefix = (process.env.SITE_BASE_PATH || '').replace(/\/$/, '');

for (const [lang, copy] of Object.entries(locales)) {
  test(lang + ' homepage links to its CV and each translated case study', async () => {
    const home = await read('dist/' + lang + '/index.html', 'utf8');
    const cv = 'cv/Houssam_Mikh_' + lang.toUpperCase() + '.pdf';
    assert.ok(home.includes('href="' + prefix + '/' + cv + '"'));
    assert.deepEqual(await read('dist/' + cv), await read('assets/' + cv));

    for (const story of copy.stories) {
      const route = lang + '/' + story.slug + '/';
      assert.ok(home.includes('href="' + prefix + '/' + route + '"'));
      const page = await read('dist/' + route + 'index.html', 'utf8');
      assert.ok(page.includes('<html lang="' + lang + '">'));
      assert.ok(page.includes('<h1>'));
      for (const other of Object.keys(locales).filter(key => key !== lang)) {
        const translatedRoute = other + '/' + story.slug + '/';
        assert.ok(page.includes('href="' + prefix + '/' + translatedRoute + '"'));
        const translation = await read('dist/' + translatedRoute + 'index.html', 'utf8');
        assert.ok(translation.includes('<html lang="' + other + '">'));
      }
    }
  });
}
