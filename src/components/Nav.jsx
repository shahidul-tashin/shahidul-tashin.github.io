import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/research', label: 'Research' },
  { to: '/blog', label: 'Writing' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `${isActive ? 'text-ink font-medium border-b-2 border-brass' : 'text-slate'} pb-1 hover:text-brass transition-colors`

  return (
    <div className="navbar bg-paper/90 backdrop-blur border-b border-line sticky top-0 z-50 px-4 sm:px-8 max-w-content mx-auto">
      <div className="navbar-start">
        <NavLink to="/" className="font-display text-lg font-semibold text-ink">
          S. I. Tashin
        </NavLink>
      </div>

      <div className="navbar-end hidden md:flex items-center gap-7 text-sm">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
            {link.label}
          </NavLink>
        ))}
        <ThemeToggle />
      </div>

      <div className="navbar-end md:hidden flex items-center gap-3">
        <ThemeToggle />
        <button
          className="btn btn-ghost btn-sm font-mono text-xs"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <ul className="absolute top-full left-0 right-0 bg-paper border-b border-line flex flex-col gap-4 p-6 md:hidden">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} onClick={() => setOpen(false)} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
