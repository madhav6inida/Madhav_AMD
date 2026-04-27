import React from 'react';

const Footer = () => (
  <footer className="border-t py-12" style={{ borderColor: '#564337', background: '#1b110b' }}>
    <div className="max-w-container mx-auto px-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-10">
        <div className="sm:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-app-md flex items-center justify-center" style={{ background: '#ff8c32' }}>
              <span className="text-on-primary font-display font-bold text-sm">F2</span>
            </div>
            <span className="font-display font-bold text-lg text-on-surface">
              Fud<span style={{ color: '#ffb787' }}>2</span>Fit
            </span>
          </div>
          <p className="text-sm text-on-surface-variant font-body leading-relaxed">
            Smart nutrition tracking for a healthier you.
          </p>
        </div>

        {[
          { title: 'Product', links: ['Features', 'Dashboard', 'Meals', 'Progress'] },
          { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
          { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Security'] },
        ].map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold text-on-surface uppercase tracking-widest font-body mb-4">{col.title}</p>
            <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-on-surface-variant hover:text-on-surface transition-colors font-body">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: '#564337' }}>
        <p className="text-xs text-on-surface-variant font-body">© 2026 Fud2Fit. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {['Twitter', 'Instagram', 'LinkedIn'].map((s) => (
            <a key={s} href="#" className="text-xs text-on-surface-variant hover:text-on-surface transition-colors font-body">{s}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
