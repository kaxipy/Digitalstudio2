'use client';

import Link from 'next/link';
import { useLang } from './Providers';

export default function NotFoundView() {
  const { t } = useLang();
  return (
    <section className="sec wrap center">
      <h1 className="big-404 grad-text">404</h1>
      <h2>{t.nf_title}</h2>
      <p className="sub mid">{t.nf_text}</p>
      <Link href="/" className="btn btn-wa">
        {t.nf_home}
      </Link>
    </section>
  );
}
