import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data';

export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 px-5 pb-16 pt-20 sm:px-8 lg:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-purpleAccent">
            06 // Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-textWhite sm:text-5xl">
            LET&apos;S BUILD SOMETHING
            <br />
            <span className="gradient-accent-text">AMAZING TOGETHER.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-textMuted sm:text-base">
            Open to entry-level software engineering roles, collaborations, and
            conversations around machine learning and quantum computing.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring gradient-border group rounded-2xl bg-navyLight p-5 transition-transform duration-200 hover:-translate-y-1"
          >
            <Mail size={20} className="text-blueAccent" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-textMuted">
              Email
            </p>
            <p className="mt-1 break-all text-sm font-semibold text-textWhite group-hover:text-blueAccent">
              {profile.email}
            </p>
          </a>

          <a
            href={profile.phoneHref}
            className="focus-ring gradient-border group rounded-2xl bg-navyLight p-5 transition-transform duration-200 hover:-translate-y-1"
          >
            <Phone size={20} className="text-purpleAccent" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-textMuted">
              Phone
            </p>
            <p className="mt-1 text-sm font-semibold text-textWhite group-hover:text-purpleAccent">
              {profile.phone}
            </p>
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring gradient-border group rounded-2xl bg-navyLight p-5 transition-transform duration-200 hover:-translate-y-1"
          >
            <Linkedin size={20} className="text-blueAccent" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-textMuted">
              LinkedIn
            </p>
            <p className="mt-1 text-sm font-semibold text-textWhite group-hover:text-blueAccent">
              {profile.linkedinLabel}
            </p>
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring gradient-border group rounded-2xl bg-navyLight p-5 transition-transform duration-200 hover:-translate-y-1"
          >
            <Github size={20} className="text-purpleAccent" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-textMuted">
              GitHub
            </p>
            <p className="mt-1 text-sm font-semibold text-textWhite group-hover:text-purpleAccent">
              {profile.githubLabel}
            </p>
          </a>
        </div>

        {/* Action buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purpleAccent to-blueAccent px-7 py-3.5 text-sm font-semibold text-navy shadow-glowPurple transition-transform hover:-translate-y-0.5"
          >
            <Mail size={16} />
            Send Email
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 bg-navyLight px-7 py-3.5 text-sm font-semibold text-textWhite transition-all hover:-translate-y-0.5 hover:border-blueAccent/60 hover:text-blueAccent"
          >
            <Linkedin size={16} />
            Connect on LinkedIn
          </a>
        </div>

        <p className="mt-14 border-t border-white/10 pt-8 text-center font-mono text-xs text-textMuted">
          © {new Date().getFullYear()} {profile.name} · Built with React, Tailwind CSS &amp; Framer Motion
        </p>
      </div>
    </footer>
  );
}
