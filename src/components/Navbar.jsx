import React, { useState } from 'react';
import Button from './Button';

const NAV_LINKS = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Meals', href: '#meals' },
  { label: 'Progress', href: '#progress' },
  { label: 'Explore', href: '#explore' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-app-md flex items-center justify-center flex-shrink-0"
            style={{ background: '#ff8c32', boxShadow: '0 0 16px rgba(255,140,50,0.4)' }}
          >
            <span className="text-on-primary font-display font-bold text-sm">F2</span>
          </div>
          <span className="font-display font-bold text-lg text-on-surface group-hover:text-primary transition-colors duration-150">
            Fud<span style={{ color: '#ffb787' }}>2</span>Fit
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="px-4 py-2 text-sm font-body font-medium text-on-surface-variant hover:text-on-surface rounded-app-md transition-all duration-150 block"
                style={{ ':hover': { background: 'rgba(245,239,230,0.06)' } }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="btn-ghost text-sm px-4 py-2">Sign In</button>
          <button className="btn-primary text-sm px-4 py-2">Get Started</button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 text-on-surface-variant hover:text-on-surface transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 py-4 flex flex-col gap-2 border-t"
          style={{ background: '#281d17', borderColor: 'rgba(86,67,55,0.5)' }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 px-3 text-sm font-body text-on-surface-variant hover:text-on-surface rounded-app-md transition-all block"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 mt-2">
            <button className="btn-secondary text-sm flex-1">Sign In</button>
            <button className="btn-primary text-sm flex-1">Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
