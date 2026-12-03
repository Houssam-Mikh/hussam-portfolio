import { locales } from './content.mjs';
import { renderPage } from './renderPage.jsx';
import { pathFor } from './routes.mjs';

// Both the development server and the build use this table of public URLs.
export const pages = new Map([['/', { lang: 'en' }]]);
for (const [lang, copy] of Object.entries(locales)) {
  pages.set(pathFor(lang), { lang });
  for (const story of copy.stories) pages.set(pathFor(lang, story), { lang, story });
}

export function renderRoute(path, origin = '') {
  const page = pages.get(path);
  return page && renderPage(page.lang, origin, page.story);
}
