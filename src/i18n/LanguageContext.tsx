import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { defaultMessages, loadMessages, type Messages } from './messages';

export type Lang = 'pt' | 'en' | 'es';

const LANGS: readonly Lang[] = ['pt', 'en', 'es'];
const isLang = (value: string | null): value is Lang => !!value && (LANGS as readonly string[]).includes(value);

interface LangCtx {
  lang: Lang;
  messages: Messages;
  /** Troca o idioma. O texto novo é baixado antes de aplicar, então a tela nunca mistura idiomas. */
  setLang: (l: Lang) => void;
  /** Começa a baixar os textos de um idioma (ex.: ao passar o mouse no botão). */
  prefetch: (l: Lang) => void;
}

const Ctx = createContext<LangCtx>({ lang: 'pt', messages: defaultMessages, setLang: () => {}, prefetch: () => {} });

/**
 * Idioma inicial: `?lang=` na URL (links compartilháveis e hreflang) > preferência salva > português.
 * Não usa o idioma do navegador de propósito: o site é brasileiro e os buscadores precisam ver sempre a mesma versão em `/`.
 */
function initialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLang(fromUrl)) return fromUrl;
    const saved = localStorage.getItem('lang');
    if (isLang(saved)) return saved;
  } catch { /* storage bloqueado: segue com o padrão */ }
  return 'pt';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Começa sempre em português, como o HTML pré-renderizado (senão a hidratação não bate).
  // Se a visita pediu outro idioma, os textos dele são baixados e aplicados logo em seguida.
  const [state, setState] = useState<{ lang: Lang; messages: Messages }>({ lang: 'pt', messages: defaultMessages });

  useEffect(() => {
    const lang = initialLang();
    if (lang === 'pt') return;
    let alive = true;
    loadMessages(lang).then(messages => { if (alive) setState({ lang, messages }); });
    return () => { alive = false; };
  }, []);

  const setLang = useCallback((lang: Lang) => {
    try { localStorage.setItem('lang', lang); } catch { /* sem persistência */ }
    loadMessages(lang).then(messages => setState({ lang, messages }));
  }, []);
  const prefetch = useCallback((lang: Lang) => { void loadMessages(lang); }, []);

  const value = useMemo(() => ({ ...state, setLang, prefetch }), [state, setLang, prefetch]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Força português para um trecho (páginas só em PT, como as de segmento): ignora o idioma escolhido. */
export function PortugueseOnly({ children }: { children: ReactNode }) {
  const parent = useContext(Ctx);
  const value = useMemo(() => ({ ...parent, lang: 'pt' as Lang, messages: defaultMessages }), [parent]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() { return useContext(Ctx); }
