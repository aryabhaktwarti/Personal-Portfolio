import { motion } from 'framer-motion';
import { ArrowDownRight, Download, User } from 'lucide-react';
import { profile } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20"
    >
      <div className="glass-panel rounded-[2rem] p-6 sm:p-10 md:p-12">
        <div className="grid items-center gap-10 md:grid-cols-[1.35fr_0.65fr]">
          <div>
            <motion.p
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-roseaccent"
            >
              {profile.shortRole}
            </motion.p>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0.08}
              variants={fadeUp}
              className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-plum sm:text-5xl md:text-[3.6rem]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.16}
              variants={fadeUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-plum/85 sm:text-lg"
            >
              {profile.objective}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.24}
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="focus-ring glass-interactive inline-flex items-center gap-2 rounded-full bg-roseaccent px-6 py-3 text-sm font-semibold text-white shadow-md shadow-roseaccent/25 hover:bg-roseaccent/90"
              >
                View projects
                <ArrowDownRight size={16} />
              </a>

              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="focus-ring glass-interactive inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/65 px-6 py-3 text-sm font-semibold text-plum hover:bg-white/85"
              >
                <Download size={16} className="text-roseaccent" />
                Download resume
              </a>
            </motion.div>
          </div>

          {/* Round photo placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative flex h-48 w-48 items-center justify-center rounded-full border-2 border-white/85 bg-gradient-to-br from-softpink/80 via-white/60 to-lavender/80 shadow-glass sm:h-56 sm:w-56">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-dashed border-roseaccent/35"
              />
              <div className="flex flex-col items-center gap-2 text-center">
                <User size={38} strokeWidth={1.5} className="text-roseaccent/80" />
                <span className="font-display text-xl font-semibold text-plum">
                  {profile.initials}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-plum/65">
                  Photo placeholder
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
