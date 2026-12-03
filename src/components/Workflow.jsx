import React from 'react';
import { Icon } from './Icon.jsx';

const workflowIcons = {
  cloud: ['screen', 'api', 'cloud'],
  mcp: ['chat', 'bridge', 'services']
};

export function Workflow({ story, caption }) {
  const icons = workflowIcons[story.key];
  return (
    <figure className={'flow flow-' + story.key}>
      <figcaption>{caption}</figcaption>
      <ol>
        {story.diagramSteps.map((label, index) => (
          <li key={label}>
            <span className="flow-node"><Icon name={icons[index]} /></span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
