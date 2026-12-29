import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data';

export default function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-panel mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6"
      >
        <a
          href="#home"
          className="focus-ring font-display text-lg font-semibold tracking-tight text-plum transition-colors hover:text-roseaccent"
        >
          {profile.name.split(' ')[0]}
          <span className="text-roseaccent">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`focus-ring relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/75 text-roseaccent shadow-sm'
                      : 'text-plum/80 hover:bg-white/50 hover:text-plum'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/55 text-plum transition-colors hover:bg-white/80 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div
          id="mobile-nav"
          className="glass-panel mx-auto mt-2 max-w-5xl rounded-3xl p-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`focus-ring block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/80 text-roseaccent'
                        : 'text-plum/85 hover:bg-white/50'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
