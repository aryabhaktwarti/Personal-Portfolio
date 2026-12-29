import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data';

export default function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-navy/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
      >
        <a
          href="#home"
          className="focus-ring flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-textWhite"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purpleAccent to-blueAccent text-xs font-bold text-navy shadow-glowBlue">
            AB
          </span>
          <span>
            Arya<span className="text-blueAccent">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`focus-ring relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-blueAccent'
                      : 'text-textMuted hover:text-textWhite'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-gradient-to-r from-purpleAccent to-blueAccent"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 bg-navyLight/80 px-4 py-2 text-xs font-semibold text-textWhite transition-all hover:border-blueAccent/60 hover:text-blueAccent"
          >
            <Download size={14} />
            Resume
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navyLight/80 text-textWhite lg:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-navy/95 px-5 pb-5 pt-3 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`focus-ring block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-purpleAccent/15 text-blueAccent'
                        : 'text-textMuted hover:bg-white/5 hover:text-textWhite'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            onClick={() => setOpen(false)}
            className="focus-ring mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purpleAccent to-blueAccent px-4 py-2.5 text-sm font-semibold text-navy"
          >
            <Download size={15} />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
