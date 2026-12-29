import { Linkedin, Mail } from 'lucide-react';
import { profile } from '../data';

export default function Contact() {
  return (
    <footer
      id="contact"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-16 pt-12 sm:px-6 md:pb-20"
    >
      <div className="glass-panel rounded-[2rem] p-7 text-center sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-roseaccent">
          Contact
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-plum sm:text-4xl">
          Let&apos;s connect
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-plum/80 sm:text-base">
          Seeking an entry-level software role. Feel free to reach out via email
          or LinkedIn.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring glass-interactive inline-flex items-center gap-2 rounded-full bg-roseaccent px-6 py-3 text-sm font-semibold text-white shadow-md shadow-roseaccent/25 hover:bg-roseaccent/90"
          >
            <Mail size={16} />
            {profile.email}
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring glass-interactive inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/65 px-6 py-3 text-sm font-semibold text-plum hover:bg-white/85"
          >
            <Linkedin size={16} className="text-roseaccent" />
            {profile.linkedinLabel}
          </a>
        </div>

        <p className="mt-8 text-xs text-plum/60">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
