import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data';
import QuantumSphere from './QuantumSphere';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-76px)] items-center px-5 pb-16 pt-8 sm:px-8 lg:py-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        {/* Left column */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs font-medium uppercase tracking-[0.28em] text-blueAccent sm:text-sm"
          >
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-3 font-display text-4xl font-bold leading-[1.04] tracking-tight text-textWhite sm:text-6xl xl:text-[4.6rem]"
          >
            <span className="gradient-text">{profile.displayName}</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 font-display text-xl font-medium leading-snug text-textWhite/90 sm:text-2xl md:text-3xl"
          >
            {profile.tagline}
          </motion.h2>

          {/* Animated cycling role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-4 flex h-9 items-center gap-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-purpleAccent shadow-glowPurple" />
            <div className="relative h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.rotatingRoles[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-mono text-sm font-medium text-blueAccent sm:text-base"
                >
                  {profile.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-textMuted sm:text-base"
          >
            {profile.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#qml-ids"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purpleAccent to-blueAccent px-7 py-3.5 text-sm font-semibold text-navy shadow-glowPurple transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-glowBlue"
            >
              Explore My Projects
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 bg-navyLight/70 px-7 py-3.5 text-sm font-semibold text-textWhite transition-all duration-200 hover:-translate-y-0.5 hover:border-blueAccent/60 hover:text-blueAccent"
            >
              Let&apos;s Connect
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.46 }}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navyLight/70 text-textMuted transition-colors hover:border-purpleAccent/60 hover:text-textWhite"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navyLight/70 text-textMuted transition-colors hover:border-blueAccent/60 hover:text-blueAccent"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right column: Quantum Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <QuantumSphere />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="focus-ring absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-textMuted/70 transition-colors hover:text-blueAccent md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} />
        </motion.span>
      </a>
    </section>
  );
}
