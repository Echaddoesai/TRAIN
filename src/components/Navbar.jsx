import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import ProgressBar from './ProgressBar';
import { MISSIONS } from '../utils/progress';

const navLinks = [
  { to: '/', label: 'HQ' },
  ...MISSIONS.map((m) => ({ to: m.path, label: `M${String(m.id).padStart(2, '0')}` })),
  { to: '/quiz', label: 'Certification' },
  { to: '/vault', label: 'Vault' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-ink-gold/10 bg-ink-black/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-ink-gold/15 text-ink-gold'
                    : 'text-ink-text/70 hover:text-ink-gold'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden w-36 lg:block">
          <ProgressBar compact />
        </div>

        <button
          type="button"
          className="rounded border border-ink-gold/30 p-2 text-ink-gold lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-gold/10 bg-ink-charcoal px-4 py-4 lg:hidden">
          <div className="mb-4">
            <ProgressBar />
          </div>
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`rounded px-3 py-2 text-sm uppercase tracking-wider ${
                  location.pathname === link.to
                    ? 'bg-ink-gold/15 text-ink-gold'
                    : 'text-ink-text/80'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
