import { BASE, PLANS } from './i18n.base';
import { EXTRA } from './i18n.extra';

export { PLANS };
export const LANGS = ['ka', 'en', 'ru'];
export const TEXT = {
  ka: { ...BASE.ka, ...EXTRA.ka },
  en: { ...BASE.en, ...EXTRA.en },
  ru: { ...BASE.ru, ...EXTRA.ru },
};
export const ALL_PLANS = [...PLANS.dev, ...PLANS.care];
export const priceText = (plan, t) => plan.p + (plan.m ? ` / ${t.per_month}` : '');
