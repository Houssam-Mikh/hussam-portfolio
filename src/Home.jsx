import React from 'react';
import { Icon } from './components/Icon.jsx';
import { ProjectCard } from './components/ProjectCard.jsx';

export function Home({ lang, copy }) {
  const project = copy.academic;
  return <main id="main" className="wrap">
    <section className="hero">
      <div><p className="place"><Icon name="pin"/>{copy.location}</p><h1>Houssam <em>Mikh.</em></h1>
        <p className="roles">{copy.role}<span aria-hidden="true"> / </span>{copy.specialty}</p></div>
      <div className="hero-note"><p className="intro">{copy.intro}</p><div className="actions">
        <a className="button primary" href="#work">{copy.workAction}</a>
        <a className="button secondary" href={'/cv/Houssam_Mikh_' + lang.toUpperCase() + '.pdf'} download><Icon name="download"/>{copy.download}</a>
      </div></div>
    </section>
    <section className="work section" id="work">
      <div className="section-head"><h2>{copy.work}<em>.</em></h2></div>
      <div className="cards">{copy.stories.map(story => <ProjectCard key={story.slug} story={story} lang={lang} copy={copy}/>)}</div>
      <article className="academic"><div className="academic-icon" aria-hidden="true"><Icon name="code"/></div>
        <div><span className="eyebrow">{project.label}</span><h3>{project.title}</h3><p>{project.body}</p></div>
        <a className="text-link" href="https://github.com/Houssam-Mikh/GestionDesTicket-APP-MicroServices">{project.link}</a>
      </article>
    </section>
    <section className="section experience" id="experience"><div className="section-head"><h2>{copy.experience}<em>.</em></h2></div>
      {copy.roles.map(([dates,title,official,description]) => <article className="job" key={dates}>
        <div className="job-meta"><strong>{copy.company}</strong><span>{dates}</span></div>
        <div><h3>{title}</h3><p className="official">{official}</p><p>{description}</p></div>
      </article>)}
    </section>
    <section className="section about" id="about">
      <div><span className="eyebrow">{copy.about}</span><h2>{copy.aboutTitle}</h2><p>{copy.aboutText}</p></div>
      <div className="skills"><h3>{copy.skills}</h3><dl>{copy.skillRows.map(([label,value]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    </section>
  </main>;
}
