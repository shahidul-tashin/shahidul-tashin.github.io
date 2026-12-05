import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X, Languages } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { lang, toggleLanguage, isDark, toggleTheme, content } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-base-100/95 backdrop-blur border-b border-base-300">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Academic Name */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-serif-academic text-9xl sm:text-xl font-semibold tracking-tight text-primary hover:opacity-85 transition-opacity whitespace-nowrap"
        >
          {content.nav.brandName}
        </Link>

        {/* Center/Right: Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {content.nav.links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-ui text-sm transition-colors pb-0.5 ${
                  isActive
                    ? 'text-primary font-semibold border-b-2 border-primary'
                    : 'text-base-content/75 hover:text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Language (EN/বাংলা) + Theme (Light/Dark) Toggles */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            title={lang === 'en' ? 'Switch to Bangla (বাংলা)' : 'Switch to English'}
            className="btn btn-ghost btn-xs sm:btn-sm font-ui font-medium border border-base-300 text-base-content/85 hover:border-primary hover:text-primary px-2.5 gap-1.5"
            aria-label="Toggle Language"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{content.nav.langToggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? content.nav.themeLight : content.nav.themeDark}
            className="btn btn-ghost btn-xs sm:btn-sm btn-square border border-base-300 text-base-content/85 hover:border-primary hover:text-primary"
            aria-label="Toggle Dark or Light Mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-ghost btn-sm btn-square md:hidden text-base-content"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-base-300 bg-base-100 px-5 py-3 flex flex-col gap-1"
        >
          {content.nav.links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-ui text-sm py-2 px-3 rounded-md transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-base-content/80 hover:bg-base-200 hover:text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
