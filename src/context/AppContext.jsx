import { createContext, useContext, useEffect, useState } from 'react';
import { siteContent } from '../data/siteData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Language state: 'en' (English) | 'bn' (Bangla)
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('academic-site-lang');
    return saved === 'bn' ? 'bn' : 'en';
  });

  // Theme state: 'academic-light' (White mood) | 'academic-dark' (Black mood)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('academic-site-theme');
    return saved === 'academic-dark' ? 'academic-dark' : 'academic-light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('academic-site-lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('academic-site-theme', theme);
  }, [theme]);

  const toggleLanguage = () => setLang((prev) => (prev === 'en' ? 'bn' : 'en'));
  const toggleTheme = () =>
    setTheme((prev) => (prev === 'academic-light' ? 'academic-dark' : 'academic-light'));

  const isDark = theme === 'academic-dark';
  const content = siteContent[lang];

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLanguage,
        theme,
        setTheme,
        toggleTheme,
        isDark,
        content,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
