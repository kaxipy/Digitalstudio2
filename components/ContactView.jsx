'use client';

import { useState } from 'react';
import { useLang, useContact } from './Providers';
import { ALL_PLANS, priceText } from '@/lib/i18n';
import { PHONE_DISPLAY } from '@/lib/config';

const empty = { name: '', phone: '', type: 0, pkg: 0, message: '', website: '' };

export default function ContactView() {
  const { lang, t } = useLang();
  const openContact = useContact();
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [sent, setSent] = useState(null);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    const plan = ALL_PLANS[form.pkg];
    const packageLabel = `${plan.n[lang]} — ${priceText(plan, t)}`;
    const businessType = t.types[form.type];
    setStatus('sending');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, phone: form.phone, businessType, package: packageLabel, message: form.message, website: form.website }),
      });
      if (!res.ok) throw new Error('failed');
      setSent({ name: form.name.trim(), businessType, planName: plan.n[lang], price: priceText(plan, t) });
      setForm(empty);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="sec wrap top">
      <h1 className="page-title">{t.contact_title}</h1>
      <p className="sub">{t.contact_sub}</p>

      <div className="contact-grid">
        <form className="card quote-form" onSubmit={handleSubmit}>
          <label>
            <span>{t.f_name}</span>
            <input value={form.name} onChange={update('name')} placeholder={t.q_name_ph} required minLength={2} maxLength={80} />
          </label>
          <label>
            <span>{t.f_phone}</span>
            <input type="tel" value={form.phone} onChange={update('phone')} placeholder="+995 5XX XX XX XX" required />
          </label>
          <label>
            <span>{t.q_type}</span>
            <select value={form.type} onChange={update('type')}>
              {t.types.map((x, i) => (
                <option key={x} value={i}>
                  {x}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t.q_pkg}</span>
            <select value={form.pkg} onChange={update('pkg')}>
              {ALL_PLANS.map((p, i) => (
                <option key={p.id} value={i}>
                  {p.n[lang]} — {priceText(p, t)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t.f_msg}</span>
            <textarea rows={4} value={form.message} onChange={update('message')} maxLength={1000} />
          </label>
          {/* Honeypot field: real visitors never see or fill it. */}
          <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={form.website} onChange={update('website')} />

          <button className="btn btn-wa" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? t.f_sending : t.f_send}
          </button>

          {status === 'success' && (
            <div className="notice success" role="status">
              <p>{t.f_ok}</p>
              {sent && (
                <button type="button" className="btn btn-ghost" onClick={() => openContact(t.msg_quote(sent.name, sent.businessType, sent.planName, sent.price))}>
                  {t.f_continue}
                </button>
              )}
            </div>
          )}
          {status === 'error' && (
            <p className="notice error" role="alert">
              {t.f_err}
            </p>
          )}
        </form>

        <aside className="card side">
          <h3>{t.f_or}</h3>
          <p>📞 {PHONE_DISPLAY}</p>
          <p>📍 {t.loc}</p>
          <button className="btn btn-wa" onClick={() => openContact(t.msg_gen)}>
            {t.cta_order}
          </button>
        </aside>
      </div>
    </section>
  );
}
