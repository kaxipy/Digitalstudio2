'use client';

import Link from 'next/link';
import Reveal from './Reveal';
import { useLang } from './Providers';

export function BrowserFrame({ project, large = false }) {
  return (
    <div className="frame">
      <div className="bar">
        <i />
        <i />
        <i />
        <span>{project.host}</span>
      </div>
      <div className={`shot ${project.shotClass}${large ? ' big' : ''}`}>
        <b>{project.title}</b>
        <em>{project.emoji}</em>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, delay = 0 }) {
  const { t } = useLang();
  return (
    <Reveal as="article" className="card proj" delay={delay}>
      <BrowserFrame project={project} />
      <h3>{project.title}</h3>
      <p>{t[project.descKey]}</p>
      <div className="tags">
        {t[project.tagsKey].split('|').map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="row">
        <Link className="btn btn-ghost" href={`/portfolio/${project.slug}`}>
          {t.case_view}
        </Link>
        <a className="btn btn-ghost" target="_blank" rel="noopener" href={project.url}>
          {t.preview}
        </a>
      </div>
    </Reveal>
  );
}
