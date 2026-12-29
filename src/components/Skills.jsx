import { motion } from 'framer-motion';
import {
  Atom,
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data';

const ICONS = {
  programming: Code2,
  web: Globe,
  core: Cpu,
  ml: BrainCircuit,
  quantum: Atom,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 bg-navyLight/35 px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-purpleAccent">
              02 // Technical Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-textWhite sm:text-4xl">
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="max-w-sm text-sm text-textMuted">
            Core foundations across software development, machine learning, and quantum computing.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, idx) => {
            const Icon = ICONS[cat.id] || Code2;
            const isBlue = cat.accent === 'blue';
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="gradient-border group rounded-2xl bg-navyLight/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                      isBlue
                        ? 'bg-blueAccent/15 text-blueAccent'
                        : 'bg-purpleAccent/15 text-purpleAccent'
                    }`}
                  >
                    <Icon size={21} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-textWhite">
                    {cat.title}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/10 bg-navy/80 px-3 py-1.5 font-mono text-xs font-medium text-textWhite/90 transition-colors group-hover:border-white/20"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
