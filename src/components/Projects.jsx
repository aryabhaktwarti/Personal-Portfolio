import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck, ShieldAlert } from 'lucide-react';
import { secondaryProjects } from '../data';
import QkdDemo from './QkdDemo';

function TiltCard({ children }) {
  const [style, setStyle] = useState({});

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`,
    });
  };

  const onLeave = () => {
    setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)' });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={style}
      className="transition-transform duration-200 ease-out"
    >
      {children}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 bg-navyLight/35 px-5 py-20 sm:px-8 lg:py-24"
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
            03 // More Projects &amp; Research
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-textWhite sm:text-4xl">
            Featured Explorations
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {secondaryProjects.map((project, idx) => {
            const isQkd = project.id === 'qkd-guard';
            const Icon = isQkd ? ShieldAlert : BookOpenCheck;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard>
                  <article className="gradient-border flex h-full flex-col justify-between rounded-3xl bg-navyLight p-6 shadow-card sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-blueAccent">
                          {project.category}
                        </span>
                        <span className="rounded-full border border-purpleAccent/35 bg-purpleAccent/15 px-3 py-0.5 font-mono text-[11px] font-medium text-purpleAccent">
                          {project.status}
                        </span>
                      </div>

                      <div className="mt-5 flex items-start gap-4">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purpleAccent/20 to-blueAccent/20 text-blueAccent">
                          <Icon size={23} />
                        </span>
                        <div>
                          <h3 className="font-display text-2xl font-bold text-textWhite sm:text-3xl">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-textMuted">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-textMuted sm:text-base">
                        {project.description}
                      </p>

                      {/* Key achievement pill */}
                      <div className="mt-5 rounded-xl border border-blueAccent/25 bg-blueAccent/10 px-4 py-3 text-xs font-medium text-textWhite sm:text-sm">
                        {project.achievement}
                      </div>

                      {/* Bullet highlights */}
                      <ul className="mt-5 space-y-2 text-sm text-textMuted">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purpleAccent"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Interactive demo for QKD-Guard */}
                      {isQkd ? (
                        <QkdDemo />
                      ) : (
                        /* Skill Archive visual illustration */
                        <div className="mt-6 rounded-xl border border-white/10 bg-navy/85 p-5">
                          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-purpleAccent">
                            <span>Retention Curve Illustration</span>
                            <span className="text-textMuted">IEEE Format</span>
                          </div>
                          <svg
                            viewBox="0 0 320 90"
                            className="h-24 w-full"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id="decayGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#8B5CF6" />
                                <stop offset="100%" stopColor="#38BDF8" />
                              </linearGradient>
                            </defs>
                            <line
                              x1="10"
                              y1="78"
                              x2="310"
                              y2="78"
                              stroke="rgba(148,163,184,0.2)"
                              strokeWidth="1"
                            />
                            <path
                              d="M 10 18 Q 55 58 100 54 T 190 42 T 310 22"
                              fill="none"
                              stroke="url(#decayGrad)"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <circle cx="10" cy="18" r="4" fill="#8B5CF6" />
                            <circle cx="100" cy="54" r="4" fill="#6366F1" />
                            <circle cx="190" cy="42" r="4" fill="#38BDF8" />
                            <circle cx="310" cy="22" r="4" fill="#F8FAFC" />
                          </svg>
                        </div>
                      )}
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-lg border border-white/10 bg-navy/80 px-3 py-1 font-mono text-xs text-textWhite/90"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
