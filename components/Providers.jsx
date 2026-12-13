'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { TEXT, LANGS } from '@/lib/i18n';
import ContactModal from './ContactModal';

const LangContext = createContext(null);
const ContactContext = createContext(() => {});

export const useLang = () => useContext(LangContext);
export const useContact = () => useContext(ContactContext);

// Language (ka/en/ru) + the "how would you like to reach us" modal, available everywhere.
export default function Providers({ children }) {
  const [lang, setLangState] = useState('ka');
  const [modalMsg, setModalMsg] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (saved && LANGS.includes(saved)) setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem('lang', next);
    } catch {}
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: TEXT[lang] }), [lang, setLang]);
  const openContact = useCallback((msg) => setModalMsg(msg ?? ''), []);

  return (
    <LangContext.Provider value={value}>
      <ContactContext.Provider value={openContact}>
        {children}
        {modalMsg !== null && <ContactModal message={modalMsg} onClose={() => setModalMsg(null)} />}
      </ContactContext.Provider>
    </LangContext.Provider>
  );
}
