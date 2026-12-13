'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import { useLang, useContact } from './Providers';
import { PLANS, priceText } from '@/lib/i18n';

export default function PricingView() {
  const { lang, t } = useLang();
  const openContact = useContact();
  const [tab, setTab] = useState('dev');

  return (
    <section className="sec wrap top">
      <h1 className="page-title">{t.price_title}</h1>
      <p className="sub">{t.price_sub}</p>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'dev'} className={tab === 'dev' ? 'tab on' : 'tab'} onClick={() => setTab('dev')}>
          {t.tabA}
        </button>
        <button role="tab" aria-selected={tab === 'care'} className={tab === 'care' ? 'tab on' : 'tab'} onClick={() => setTab('care')}>
          {t.tabB}
        </button>
      </div>

      <div key={tab} className="grid3 fade-in">
        {PLANS[tab].map((plan, i) => (
          <Reveal key={plan.id} as="article" className={plan.hot ? 'card price hot' : 'card price'} delay={i * 80}>
            {plan.hot && <span className="hot-badge">{t.popular}</span>}
            <h3>{plan.n[lang]}</h3>
            <div className="amt">
              {plan.p}
              {plan.m && <small> / {t.per_month}</small>}
            </div>
            <p>{plan.d[lang]}</p>
            <button className={plan.hot ? 'btn btn-wa' : 'btn btn-ghost'} onClick={() => openContact(t.msg_plan(plan.n[lang], priceText(plan, t)))}>
              {t.order_plan}
            </button>
          </Reveal>
        ))}
      </div>
      <p className="note">{t.domain_note}</p>
    </section>
  );
}
