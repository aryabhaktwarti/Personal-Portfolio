import { motion } from 'framer-motion';
import { Atom, BrainCircuit, Code2, GraduationCap } from 'lucide-react';
import { education, profile } from '../data';

const focusAreas = [
  { icon: Code2, label: 'Software Engineering', accent: 'text-blueAccent' },
  { icon: BrainCircuit, label: 'Machine Learning', accent: 'text-purpleAccent' },
  { icon: Atom, label: 'Quantum Computing', accent: 'text-blueAccent' },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-blueAccent">
            01 // About
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-textWhite sm:text-4xl">
            About Me
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Left column: Intro & Highlight Quote */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-8"
          >
            <div className="space-y-4 text-base leading-relaxed text-textMuted sm:text-lg">
              <p>
                I&apos;m <strong className="font-semibold text-textWhite">{profile.name}</strong>,
                an aspiring software engineer pursuing a B.Tech in Information Technology
                at G H Raisoni College of Engineering, Nagpur.
              </p>
              <p>
                My technical interests span core software engineering with Java, SQL,
                and DSA, applied machine learning using Python and Scikit-learn, and
                exploring quantum computing algorithms with Qiskit.
              </p>
            </div>

            <blockquote className="gradient-border rounded-2xl bg-navyLight/90 p-6">
              <p className="font-display text-lg font-medium leading-snug text-textWhite sm:text-xl">
                &ldquo;{profile.highlightQuote}&rdquo;
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-3">
              {focusAreas.map(({ icon: Icon, label, accent }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-navyLight/75 px-4 py-2 text-sm font-medium text-textWhite"
                >
                  <Icon size={16} className={accent} />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column: Academic & Professional cards */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="gradient-border rounded-2xl bg-navyLight p-6 sm:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-purpleAccent">
                    Education
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-textWhite">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-sm text-textMuted">{education.degree}</p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purpleAccent/15 text-purpleAccent">
                  <GraduationCap size={22} />
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-navyLight p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blueAccent">
                CGPA
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-textWhite">
                {education.cgpa}
              </p>
              <p className="mt-1 text-xs text-textMuted">Current academic standing</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-navyLight p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-purpleAccent">
                Graduation
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-textWhite">
                2027
              </p>
              <p className="mt-1 text-xs text-textMuted">Expected B.Tech IT</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-navyLight/80 p-6 sm:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blueAccent">
                Goal
              </p>
              <p className="mt-2 text-sm leading-relaxed text-textMuted">
                Seeking an entry-level software engineering role to contribute to
                impactful projects, continuously upskill, and deliver quality solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
