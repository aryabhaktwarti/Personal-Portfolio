import { Briefcase } from 'lucide-react';
import { internship } from '../data';

export default function Internship() {
  return (
    <section
      id="internship"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="glass-panel rounded-3xl p-7 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/85 bg-white/65 text-roseaccent">
              <Briefcase size={22} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-roseaccent">
                Internship
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-plum sm:text-3xl">
                {internship.role}
              </h2>
              <p className="mt-1 text-base font-medium text-plum/85">
                {internship.company}
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-white/85 bg-white/65 px-4 py-1.5 text-sm font-medium text-plum">
            {internship.period}
          </span>
        </div>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-plum/85 sm:text-base">
          {internship.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {internship.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/80 bg-white/60 px-3.5 py-1 text-xs font-medium text-plum"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
