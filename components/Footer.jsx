'use client';

import Link from 'next/link';
import { useLang, useContact } from './Providers';
import { BRAND, PHONE_DISPLAY } from '@/lib/config';

export default function Footer() {
  const { t } = useLang();
  const openContact = useContact();

  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Link href="/" className="brand">
            {BRAND}
          </Link>
          <p>{t.foot_desc}</p>
          <p className="loc">📍 {t.loc}</p>
        </div>
        <div className="fl">
          <Link href="/">{t.nav_home}</Link>
          <Link href="/portfolio">{t.nav_portfolio}</Link>
          <Link href="/pricing">{t.nav_pricing}</Link>
          <Link href="/contact">{t.nav_contact}</Link>
        </div>
        <div className="fl">
          <button className="linklike" onClick={() => openContact(t.msg_gen)}>
            📞 {PHONE_DISPLAY}
          </button>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
      <p className="copy wrap">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {BRAND}
      </p>
    </footer>
  );
}
