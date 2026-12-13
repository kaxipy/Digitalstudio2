'use client';

import Link from 'next/link';
import Reveal from './Reveal';
import Counter from './Counter';
import ProjectCard from './ProjectCard';
import { useLang, useContact } from './Providers';

const FEATURES = [
  { icon: '⚡', title: 'f1t', text: 'f1d' },
  { icon: '📱', title: 'f2t', text: 'f2d' },
  { icon: '💬', title: 'f3t', text: 'f3d' },
  { icon: '🗺️', title: 'f4t', text: 'f4d' },
];
const STEPS = [
  { title: 's1t', text: 's1d' },
  { title: 's2t', text: 's2d' },
  { title: 's3t', text: 's3d' },
];

// Highlights the "48" in the hero title with an animated gradient.
function HeroTitle({ text }) {
  return (
    <h1>
      {text.split(/(48)/).map((part, i) =>
        part === '48' ? (
          <span key={i} className="grad-text">
            48
          </span>
        ) : (
          part
        )
      )}
    </h1>
  );
}

export default function HomeView({ projects }) {
  const { t } = useLang();
  const openContact = useContact();
  const chips = [...t.types, ...t.types];

  return (
    <>
      <section className="hero wrap">
        <div className="blob b1" aria-hidden="true" />
        <div className="blob b2" aria-hidden="true" />
        <div className="hero-text">
          <p className="pill rise" style={{ animationDelay: '0ms' }}>{t.hero_pill}</p>
          <div className="rise" style={{ animationDelay: '100ms' }}>
            <HeroTitle text={t.hero_title} />
          </div>
          <p className="lead rise" style={{ animationDelay: '200ms' }}>{t.hero_sub}</p>
          <div className="row rise" style={{ animationDelay: '300ms' }}>
            <button className="btn btn-wa" onClick={() => openContact(t.msg_gen)}>
              {t.cta_order}
            </button>
            <Link className="btn btn-ghost" href="/portfolio">
              {t.hero_view}
            </Link>
          </div>
        </div>
        <div className="hero-art rise" style={{ animationDelay: '250ms' }} aria-hidden="true">
          <div className="phone">
            <div className="ph-top" />
            <div className="ph-hero" />
            <div className="ph-line" />
            <div className="ph-line s" />
            <div className="ph-btn">WhatsApp</div>
            <div className="ph-map">📍</div>
          </div>
          <div className="badge48">
            <b>
              <Counter to={48} />
            </b>
            <span>{t.hours}</span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {chips.map((c, i) => (
            <span key={i} className="chip">
              {c}
            </span>
          ))}
        </div>
      </div>

      <section className="sec wrap">
        <Reveal as="h2">{t.why_title}</Reveal>
        <div className="grid4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} as="article" className="card" delay={i * 90}>
              <div className="ico">{f.icon}</div>
              <h3>{t[f.title]}</h3>
              <p>{t[f.text]}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec wrap">
        <Reveal as="h2">{t.port_title}</Reveal>
        <div className="grid2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} delay={i * 120} />
          ))}
        </div>
        <Reveal className="more">
          <Link className="btn btn-ghost" href="/portfolio">
            {t.hero_view} →
          </Link>
        </Reveal>
      </section>

      <section className="sec wrap">
        <Reveal as="h2">{t.how_title}</Reveal>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} as="li" className="card" delay={i * 120}>
              <span className="num">{i + 1}</span>
              <h3>{t[s.title]}</h3>
              <p>{t[s.text]}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="sec wrap">
        <Reveal className="card cta">
          <div>
            <h2>{t.cta_title}</h2>
            <p className="sub">{t.cta_sub}</p>
          </div>
          <button className="btn btn-wa" onClick={() => openContact(t.msg_gen)}>
            {t.cta_order}
          </button>
        </Reveal>
      </section>
    </>
  );
}
