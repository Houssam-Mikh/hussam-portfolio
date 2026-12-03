import React from 'react';
import { pathFor } from '../routes.mjs';
import { Workflow } from './Workflow.jsx';

export function ProjectCard({ story, lang, copy }) {
  return (
    <article className="card">
      <a className="card-link" href={pathFor(lang, story)}>
        <div className="card-body">
          <span className="eyebrow">{story.type}</span>
          <h3>{story.title}</h3>
          <p>{story.summary}</p>
        </div>
        <Workflow story={story} caption={copy.diagram} />
        <div className="card-foot">
          <span className="micro">Oracle</span>
          <span className="text-link">{copy.caseAction}</span>
        </div>
      </a>
    </article>
  );
}
