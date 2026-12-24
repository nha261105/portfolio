import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from '../lib/motion';
import { LanguageContext } from './context';
import { translate } from './types';
import type { Lang, Text } from './types';
import { ui } from './ui';

const STORAGE_KEY = 'lang';

const initialLang = (): Lang => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en';
};

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    if (document.startViewTransition && !prefersReducedMotion()) {
      const root = document.documentElement;
      root.classList.add('lang-switching');
      document
        .startViewTransition(() => flushSync(() => setLangState(next)))
        .finished.finally(() => root.classList.remove('lang-switching'));
    } else {
      setLangState(next);
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this visit */
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t: (v: Text) => translate(lang, v), ui: ui[lang] }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
