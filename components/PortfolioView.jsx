'use client';

import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import { useLang } from './Providers';

export default function PortfolioView({ projects, repos }) {
  const { t } = useLang();

  return (
    <section className="sec wrap top">
      <h1 className="page-title">{t.port_title}</h1>
      <p className="sub">{t.port_sub}</p>
      <div className="grid2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} delay={i * 120} />
        ))}
      </div>

      <h2 className="gap-top">{t.gh_title}</h2>
      <p className="sub">{t.gh_sub}</p>
      {repos === null ? (
        <p className="note">{t.gh_fail}</p>
      ) : repos.length === 0 ? (
        <p className="note">{t.gh_empty}</p>
      ) : (
        <div className="grid3">
          {repos.map((r, i) => (
            <Reveal key={r.id} as="article" className="card repo" delay={i * 70}>
              <h3>{r.name}</h3>
              <p>{r.description || '—'}</p>
              <div className="repo-foot">
                {r.language ? <span className="chip sm">{r.language}</span> : <span />}
                <a className="link" href={r.url} target="_blank" rel="noopener">
                  {t.gh_view} →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
