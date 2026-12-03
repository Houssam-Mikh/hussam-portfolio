import React from 'react';
import { pathFor } from './routes.mjs';
import { renderToStaticMarkup } from 'react-dom/server';
import { identity, locales } from './content.mjs';
import { Icon } from './components/Icon.jsx';
import { Home } from './Home.jsx';
import { CaseStudy } from './CaseStudy.jsx';

const sectionIds = ['work','experience','about','contact'];

function Header({ lang, story, copy }) {
  return <>
    <a className="skip" href="#main">{copy.skip}</a>
    <header className="wrap mast">
      <a className="brand" href={pathFor(lang)} aria-label={identity.name + ' · ' + copy.home}>
        <span className="monogram" aria-hidden="true">hm<span>.</span></span><span>{identity.name}</span>
      </a>
      <nav className="main-nav" aria-label={copy.navigation}>{copy.nav.map((label, index) =>
        <a key={label} href={pathFor(lang) + '#' + sectionIds[index]}>{label}</a>)}</nav>
      <nav className="languages" aria-label={copy.language}>{Object.keys(locales).map(key =>
        <a key={key} href={pathFor(key, story)} lang={key} hrefLang={key}
           aria-label={key === 'fr' ? 'Français' : 'English'}
           aria-current={key === lang ? 'page' : undefined}>{key.toUpperCase()}</a>)}</nav>
    </header>
  </>;
}

function Footer({ copy }) {
  return <footer id="contact"><div className="wrap footer-body">
    <div><h2>{copy.contact}</h2><p>{copy.contactCopy}</p></div>
    <div className="contact-links"><a className="email" href={'mailto:' + identity.email}><Icon name="mail"/>{identity.email}</a>
      <div><a href={identity.linkedin}>LinkedIn</a><a href={identity.github}>GitHub</a></div>
    </div>
  </div></footer>;
}

export function renderPage(lang, origin, story) {
  const copy = locales[lang];
  const title = story ? story.title + ' | ' + identity.name : identity.name + ' | ' + copy.role;
  const description = story?.summary ?? copy.intro;
  const url = origin + pathFor(lang, story);
  return '<!doctype html>\n' + renderToStaticMarkup(<html lang={lang}><head>
    <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>{title}</title><meta name="description" content={description}/>
    <meta property="og:title" content={title}/><meta property="og:description" content={description}/>
    <meta property="og:locale" content={copy.locale}/><meta property="og:type" content={story ? 'article' : 'website'}/>
    <meta property="og:image" content={origin + '/assets/social-' + lang + '.png'}/>
    {origin && <><link rel="canonical" href={url}/><meta property="og:url" content={url}/>
      {Object.keys(locales).map(key => <link key={key} rel="alternate" hrefLang={key} href={origin + pathFor(key, story)}/>)}</>}
    <meta name="theme-color" content="#faf9f6"/><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"/><link rel="stylesheet" href="/assets/site.css"/>
  </head><body><Header lang={lang} copy={copy} story={story}/>
    {story ? <CaseStudy lang={lang} copy={copy} story={story}/> : <Home lang={lang} copy={copy}/>}
    <Footer copy={copy}/>
  </body></html>);
}

