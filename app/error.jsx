'use client';

import { useLang } from '@/components/Providers';

// Must be a client component. Shown when something throws while rendering a page.
export default function ErrorPage({ reset }) {
  const { t } = useLang();
  return (
    <section className="sec wrap center">
      <h1 className="big-404 grad-text">!</h1>
      <h2>{t.err_title}</h2>
      <p className="sub mid">{t.err_text}</p>
      <button className="btn btn-wa" onClick={() => reset()}>
        {t.err_retry}
      </button>
    </section>
  );
}
