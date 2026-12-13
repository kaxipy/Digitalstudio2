'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from './Providers';
import { WA_NUMBER, VIBER_NUMBER, INSTAGRAM_USER, MESSENGER_USER } from '@/lib/config';

const svg = (inner) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: inner }} />
);

const ICONS = {
  wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.4-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5Z"/>',
  vb: '<path d="M12 3C7.5 3 4 5.5 4 10c0 2.3 1 4.2 2.6 5.5V20l3.2-2c.7.1 1.4.2 2.2.2 4.5 0 8-2.6 8-7.2S16.5 3 12 3Z"/><path d="M9.2 7.5c0 3 2.3 5.3 5.3 5.3l.9-1.1-1.6-.8-.8.6c-.8-.3-1.6-1.1-1.9-1.9l.6-.8-.8-1.6-1.7.3Z"/>',
  ms: '<path d="M12 3C7 3 3 6.8 3 11.5c0 2.6 1.2 4.8 3.2 6.3V21l3-1.7c.9.2 1.8.4 2.8.4 5 0 9-3.8 9-8.5S17 3 12 3Z"/><path d="M6.8 14l3.5-3.7 2.2 2 3.5-2.8-3.4 3.8-2.2-2-3.6 2.7Z"/>',
  ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>',
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
};

const digits = (v) => String(v || '').replace(/\D/g, '');

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function ContactModal({ message, onClose }) {
  const { t } = useLang();
  const [note, setNote] = useState('');
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const wa = digits(WA_NUMBER);
  const viber = digits(VIBER_NUMBER) || wa;
  const options = [
    { id: 'wa', name: 'WhatsApp', color: '#25D366', href: `https://wa.me/${wa}?text=${encodeURIComponent(message)}`, kind: 'tab' },
    { id: 'vb', name: 'Viber', color: '#8F7BFF', href: `viber://chat?number=%2B${viber}`, kind: 'app', copy: true },
    MESSENGER_USER && { id: 'ms', name: 'Messenger', color: '#3B9BFF', href: `https://m.me/${MESSENGER_USER}`, kind: 'tab', copy: true },
    INSTAGRAM_USER && { id: 'ig', name: 'Instagram', color: '#F0509B', href: `https://ig.me/m/${INSTAGRAM_USER}`, kind: 'tab', copy: true },
    { id: 'tel', name: t.cx_call, color: 'var(--blue)', href: `tel:+${wa}`, kind: 'tel' },
  ].filter(Boolean);

  async function doCopy() {
    const ok = await copyText(message);
    setNote(ok ? t.cx_copied : t.cx_fail);
    return ok;
  }

  function choose(option) {
    if (option.copy) doCopy();
    if (option.kind === 'tel') {
      window.location.href = option.href;
    } else if (option.kind === 'app') {
      let left = false;
      const onVisibility = () => {
        if (document.hidden) left = true;
      };
      document.addEventListener('visibilitychange', onVisibility);
      setTimeout(() => {
        document.removeEventListener('visibilitychange', onVisibility);
        if (!left) setNote(t.cx_appfail);
      }, 1800);
      window.location.href = option.href;
    } else {
      window.open(option.href, '_blank', 'noopener');
    }
  }

  return (
    <div className="cx-wrap" role="dialog" aria-modal="true" aria-label={t.cx_title}>
      <div className="cx-back" onClick={onClose} />
      <div className="cx-box">
        <button ref={closeRef} className="cx-x" aria-label={t.cx_close} onClick={onClose}>
          ✕
        </button>
        <h2>{t.cx_title}</h2>
        <p className="cx-sub">{t.cx_sub}</p>
        <div className="cx-list">
          {options.map((o) => (
            <button key={o.id} className="cx-opt" onClick={() => choose(o)}>
              <span style={{ color: o.color, display: 'grid' }}>{svg(ICONS[o.id])}</span>
              <span className="n">{o.name}</span>
              <span className="a">→</span>
            </button>
          ))}
        </div>
        <div className="cx-msg">{message}</div>
        <button className="cx-copy" onClick={doCopy}>
          {t.cx_copy}
        </button>
        <p className="cx-note" role="status">
          {note}
        </p>
      </div>
    </div>
  );
}
