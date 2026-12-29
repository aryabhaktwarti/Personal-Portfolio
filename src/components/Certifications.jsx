import { Award } from 'lucide-react';
import { certifications } from '../data';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-roseaccent">
          Certifications
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-plum">
          Participation &amp; training
        </h2>
      </div>

      <div className="glass-panel rounded-3xl p-4 sm:p-6">
        <ul className="divide-y divide-white/70">
          {certifications.map((cert) => (
            <li
              key={cert.text}
              className="flex flex-col gap-3 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-softpink/55 text-roseaccent">
                  <Award size={15} />
                </span>
                <p className="text-sm leading-relaxed text-plum/90 sm:text-[15px]">
                  {cert.text}
                </p>
              </div>
              <span className="w-fit shrink-0 rounded-full border border-white/85 bg-white/65 px-3 py-1 text-xs font-semibold text-plum/80">
                {cert.badge}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
