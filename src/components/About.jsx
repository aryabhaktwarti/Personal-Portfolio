import { GraduationCap } from 'lucide-react';
import { education } from '../data';

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel rounded-3xl p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-roseaccent">
            About
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-plum">
            Grounded in fundamentals, curious about quantum &amp; ML.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-plum/85 sm:text-base">
            I am an Information Technology undergraduate based in Nagpur, focusing on
            Java, SQL, DSA, and Python-based machine learning, alongside hands-on project
            work in quantum machine learning and quantum key distribution.
          </p>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-roseaccent">
                Education
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-plum">
                {education.institution}
              </h3>
              <p className="mt-1 text-base font-medium text-plum/85">
                {education.degree}
              </p>
            </div>
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/85 bg-white/60 text-roseaccent">
              <GraduationCap size={22} />
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/80 bg-white/65 px-4 py-1.5 text-sm font-medium text-plum">
              {education.expected}
            </span>
            <span className="rounded-full border border-roseaccent/20 bg-softpink/45 px-4 py-1.5 text-sm font-semibold text-plum">
              CGPA: {education.cgpa}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
