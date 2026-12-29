import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { certifications } from '../data';

export default function Certifications() {
  return (
    <section
      id="certifications"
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
            05 // Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-textWhite sm:text-4xl">
            Certifications &amp; Events
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="gradient-border flex items-start gap-4 rounded-2xl bg-navyLight p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purpleAccent/15 text-purpleAccent">
                <Award size={21} />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-textWhite">
                    {cert.title}
                  </h3>
                  <span className="rounded-full border border-blueAccent/25 bg-blueAccent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blueAccent">
                    {cert.kind}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-textMuted">
                  {cert.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
