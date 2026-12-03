import React from 'react';
import { pathFor } from './routes.mjs';
import { Workflow } from './components/Workflow.jsx';

export function CaseStudy({ lang, story, copy }) {
  const next = copy.stories.find(other => other.slug !== story.slug);
  return <main id="main" className="wrap story">
    <a className="text-link" href={pathFor(lang) + '#work'}>{copy.back}</a>
    <div className="case-lead"><div><p className="eyebrow">{copy.team} / {copy.detail}</p>
      <h1>{story.title}<em>.</em></h1><p className="intro">{story.summary}</p><p className="micro stack">{story.tech}</p></div>
      <Workflow story={story} caption={copy.diagram}/>
    </div>
    <div className="case-prose">{story.sections.map(([title,body]) =>
      <section key={title}><h2>{title}</h2><p>{body}</p></section>)}</div>
    <div className="more"><span className="eyebrow">{copy.next}</span><a href={pathFor(lang, next)}>{next.title}</a></div>
  </main>;
}
