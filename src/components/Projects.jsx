import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { projects } from '../data';
import QkdDemo from './QkdDemo';

function ProjectCard({ project, isOpen, onToggle, isFeature }) {
  return (
    <article
      className={`glass-panel rounded-3xl transition-shadow ${
        isFeature ? 'p-6 sm:p-8 lg:col-span-2' : 'p-6'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`project-details-${project.id}`}
        className="focus-ring group flex w-full items-start justify-between gap-4 rounded-2xl text-left"
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-roseaccent">
              {project.meta}
            </span>
            {project.status && (
              <span className="rounded-full border border-roseaccent/25 bg-softpink/55 px-2.5 py-0.5 text-[11px] font-semibold text-plum">
                {project.status}
              </span>
            )}
            {isFeature && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/85 bg-white/70 px-2.5 py-0.5 text-[11px] font-semibold text-roseaccent">
                <Sparkles size={11} />
                Featured
              </span>
            )}
          </div>

          <h3
            className={`mt-2 font-display font-semibold tracking-tight text-plum group-hover:text-roseaccent transition-colors ${
              isFeature ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-plum/85 sm:text-base">
            {project.summary}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/85 bg-white/65 text-plum transition-transform duration-200 group-hover:bg-white/90 ${
            isOpen ? 'rotate-180 text-roseaccent' : ''
          }`}
        >
          <ChevronDown size={18} />
        </span>
      </button>

      {/* Tech tags */}
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <li
            key={item}
            className="rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs font-medium text-plum/90"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Key metrics on featured QML-IDS card */}
      {isFeature && project.metrics && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/80 bg-white/55 p-3.5"
            >
              <p className="font-display text-xl font-semibold text-roseaccent sm:text-2xl">
                {metric.value}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-plum/75">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Expandable details */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`project-details-${project.id}`}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 border-t border-white/75 pt-4">
              <ul className="space-y-2 text-sm leading-relaxed text-plum/90">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-roseaccent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {project.hasDemo && <QkdDemo />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState({
    'qml-ids': true,
    'qkd-guard': true,
    'skill-archive': false,
  });

  const toggle = (id) =>
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-roseaccent">
            Projects
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-plum">
            Selected work &amp; ongoing research
          </h2>
        </div>
        <p className="text-sm text-plum/70">
          Click any project to expand or collapse details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isFeature={project.featured}
            isOpen={Boolean(expanded[project.id])}
            onToggle={() => toggle(project.id)}
          />
        ))}
      </div>
    </section>
  );
}
