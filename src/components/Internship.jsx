import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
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
            Professional Timeline
          </h2>
        </motion.div>

        <div className="relative space-y-8 border-l border-purpleAccent/40 pl-7 sm:pl-10">
          {experience.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-navy sm:-left-[49px] ${
                  item.current
                    ? 'border-blueAccent shadow-glowBlue'
                    : 'border-purpleAccent/70'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.current ? 'bg-blueAccent animate-pulse' : 'bg-purpleAccent/70'
                  }`}
                />
              </span>

              <article
                className={`gradient-border rounded-2xl p-6 sm:p-8 ${
                  item.current ? 'bg-navyLight shadow-card' : 'bg-navyLight/75'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        item.current
                          ? 'bg-blueAccent/15 text-blueAccent'
                          : 'bg-purpleAccent/15 text-purpleAccent'
                      }`}
                    >
                      <Briefcase size={20} />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {item.current ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blueAccent/40 bg-blueAccent/15 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blueAccent">
                            <span className="h-1.5 w-1.5 rounded-full bg-blueAccent animate-pulse" />
                            Currently Working
                          </span>
                        ) : (
                          <span className="rounded-full border border-white/10 bg-navy/70 px-3 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-textMuted">
                            Previous Internship
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-textWhite sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-blueAccent">
                        {item.company}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-textMuted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} className="text-purpleAccent" />
                          {item.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={13} className="text-blueAccent" />
                          {item.period}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="rounded-full border border-white/10 bg-navy/80 px-3.5 py-1 font-mono text-xs text-textMuted">
                    {item.type}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-textMuted sm:text-base">
                  {item.description}
                </p>

                {item.exposure && item.exposure.length > 0 && (
                  <div className="mt-5 border-t border-white/10 pt-5">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-textMuted">
                      Key Areas of Exposure
                    </p>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {item.exposure.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-snug text-textWhite/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blueAccent"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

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
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
