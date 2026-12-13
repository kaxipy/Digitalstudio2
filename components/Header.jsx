'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useLang, useContact } from './Providers';
import { BRAND } from '@/lib/config';
import { LANGS } from '@/lib/i18n';

const LANG_LABEL = { ka: '🇬🇪 GE', en: '🇬🇧 EN', ru: '🇷🇺 RU' };

export default function Header() {
  const { lang, setLang, t } = useLang();
  const openContact = useContact();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark');
  }, []);

  const links = [
    { href: '/', label: t.nav_home },
    { href: '/portfolio', label: t.nav_portfolio },
    { href: '/pricing', label: t.nav_pricing },
    { href: '/contact', label: t.nav_contact },
  ];
  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
          {BRAND}
        </Link>

        <nav id="menu" className={menuOpen ? 'links open' : 'links'} aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? 'on' : ''} onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ctrls">
          <div className="langs" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button key={l} className={lang === l ? 'lang-btn on' : 'lang-btn'} onClick={() => setLang(l)}>
                {LANG_LABEL[l]}
              </button>
            ))}
          </div>
          <button className="icon-btn" aria-label="Theme" onClick={toggleTheme}>
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
          <button className="btn btn-wa nav-cta" onClick={() => openContact(t.msg_gen)}>
            {t.cta_order}
          </button>
          <button className="icon-btn burger" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
