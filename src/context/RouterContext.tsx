import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { LangCode } from '../i18n/types';
import {
  buildLocalizedPath,
  parseLocalizedPath,
  stripBasePath,
  withBasePath,
} from '../utils/ngoLogic';

const LANG_STORAGE_KEY = 'jbnk_preferred_lang';
const APP_BASE_URL = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';

interface RouterContextValue {
  pathname: string;
  basePath: string;
  search: string;
  lang: LangCode;
  navigate: (to: string, targetLang?: LangCode) => void;
  setLang: (nextLang: LangCode) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  basePath: '/',
  search: '',
  lang: 'en',
  navigate: () => {},
  setLang: () => {},
});

function readStoredLang(): LangCode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi' || saved === 'mr') return saved;
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'en';
}

function writeStoredLang(lang: LangCode): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => {
    const parsed = parseLocalizedPath(stripBasePath(window.location.pathname, APP_BASE_URL));
    // Default language is English unless URL explicitly specifies /hi or /mr
    const lang: LangCode = parsed.explicitLang ? parsed.lang : 'en';
    return {
      pathname: buildLocalizedPath(parsed.basePath, lang),
      basePath: parsed.basePath,
      search: window.location.search,
      lang,
    };
  });

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocalizedPath(stripBasePath(window.location.pathname, APP_BASE_URL));
      const nextLang: LangCode = parsed.explicitLang ? parsed.lang : 'en';
      setLocationState({
        pathname: buildLocalizedPath(parsed.basePath, nextLang),
        basePath: parsed.basePath,
        search: window.location.search,
        lang: nextLang,
      });
      writeStoredLang(nextLang);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep <html lang="..."> synchronized
  useEffect(() => {
    document.documentElement.lang = locationState.lang;
  }, [locationState.lang]);

  const navigate = useCallback(
    (to: string, targetLang?: LangCode) => {
      const url = new URL(to, window.location.origin);
      const parsed = parseLocalizedPath(stripBasePath(url.pathname, APP_BASE_URL));
      const effectiveLang = targetLang ?? (parsed.explicitLang ? parsed.lang : locationState.lang);
      const nextPathname = buildLocalizedPath(parsed.basePath, effectiveLang);
      const nextSearch = url.search;
      window.history.pushState({}, '', `${withBasePath(nextPathname, APP_BASE_URL)}${nextSearch}${url.hash}`);
      writeStoredLang(effectiveLang);
      setLocationState({
        pathname: nextPathname,
        basePath: parsed.basePath,
        search: nextSearch,
        lang: effectiveLang,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [locationState.lang],
  );

  const setLang = useCallback(
    (nextLang: LangCode) => {
      const nextPathname = buildLocalizedPath(locationState.basePath, nextLang);
      window.history.pushState({}, '', `${withBasePath(nextPathname, APP_BASE_URL)}${locationState.search}`);
      writeStoredLang(nextLang);
      setLocationState((prev) => ({
        ...prev,
        pathname: nextPathname,
        lang: nextLang,
      }));
    },
    [locationState.basePath, locationState.search],
  );

  // Respect stored language only if user explicitly navigated using helper (default remains English on root)
  void readStoredLang;

  return (
    <RouterContext.Provider value={{ ...locationState, navigate, setLang }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  targetLang?: LangCode;
  children: React.ReactNode;
}

export function Link({ to, targetLang, onClick, children, ...rest }: LinkProps) {
  const { navigate, lang } = useRouter();
  const isExternal = /^https?:\/\/|^mailto:|^tel:|^upi:/.test(to);

  const resolvedHref = isExternal
    ? to
    : (() => {
        const url = new URL(to, 'https://placeholder.local');
        const parsed = parseLocalizedPath(stripBasePath(url.pathname, APP_BASE_URL));
        const effLang = targetLang ?? (parsed.explicitLang ? parsed.lang : lang);
        const appPathname = buildLocalizedPath(parsed.basePath, effLang);
        return `${withBasePath(appPathname, APP_BASE_URL)}${url.search}`;
      })();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      isExternal ||
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, targetLang);
  };

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
