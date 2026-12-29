import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experience } from '../data';

export default function Internship() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-purpleAccent">
            04 // Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-textWhite sm:text-4xl">
            Internship Timeline
          </h2>
        </motion.div>

        <div className="relative border-l border-purpleAccent/40 pl-7 sm:pl-10">
          {experience.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-blueAccent bg-navy shadow-glowBlue sm:-left-[49px]"
              >
                <span className="h-2 w-2 rounded-full bg-blueAccent" />
              </span>

              <div className="gradient-border rounded-2xl bg-navyLight p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blueAccent/15 text-blueAccent">
                      <Briefcase size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-textWhite sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-blueAccent">
                        {item.company} · {item.type}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-navy/80 px-3.5 py-1 font-mono text-xs text-textMuted">
                    {item.period}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-textMuted sm:text-base">
                  {item.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-lg border border-white/10 bg-navy/80 px-3 py-1 font-mono text-xs text-textWhite/90"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
