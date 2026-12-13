'use client';

import Link from 'next/link';
import { BrowserFrame } from './ProjectCard';
import Reveal from './Reveal';
import { useLang, useContact } from './Providers';

export default function ProjectDetail({ project }) {
  const { lang, t } = useLang();
  const openContact = useContact();

  return (
    <section className="sec wrap top detail">
      <Link href="/portfolio" className="link">
        {t.back_port}
      </Link>
      <h1 className="page-title">{project.title}</h1>
      <p className="lead">{t[project.descKey]}</p>
      <div className="tags">
        {t[project.tagsKey].split('|').map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <Reveal className="detail-frame">
        <BrowserFrame project={project} large />
      </Reveal>

      <h2>{t.incl}</h2>
      <ul className="checks">
        {project.details[lang].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="row">
        <a className="btn btn-wa" href={project.url} target="_blank" rel="noopener">
          {t.preview}
        </a>
        <button className="btn btn-ghost" onClick={() => openContact(t.msg_gen)}>
          {t.cta_order}
        </button>
      </div>
    </section>
  );
}
