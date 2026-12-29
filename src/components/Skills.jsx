import { skillGroups } from '../data';

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-roseaccent">
            Skills
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-plum">
            Technical toolkit &amp; core foundations
          </h2>
        </div>
        <p className="text-sm text-plum/70">
          Grouped by area, reflecting resume proficiency labels.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, idx) => (
          <div
            key={group.category}
            className={`glass-panel rounded-3xl p-6 ${
              idx === 2 ? 'lg:col-span-1' : ''
            } ${idx === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-roseaccent">
              {group.category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/85 bg-white/65 px-3.5 py-1.5 text-sm font-medium text-plum"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
