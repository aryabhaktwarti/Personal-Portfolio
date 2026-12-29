import { motion } from 'framer-motion';
import { Activity, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { qmlIds } from '../data';

export default function QmlIdsShowcase() {
  return (
    <section
      id="qml-ids"
      className="relative scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purpleAccent/35 bg-purpleAccent/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-purpleAccent">
            <Sparkles size={13} />
            Flagship Project Showcase
          </div>
          <h2 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight text-textWhite sm:text-4xl lg:text-5xl">
            {qmlIds.name}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-textMuted sm:text-lg">
            {qmlIds.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {qmlIds.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-blueAccent/25 bg-blueAccent/10 px-3.5 py-1 font-mono text-xs font-medium text-blueAccent"
              >
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Dashboard Showcase Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="gradient-border overflow-hidden rounded-3xl bg-navyLight shadow-card"
        >
          {/* Fake window topbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-navy/80 px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-purpleAccent/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-blueAccent/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-3 font-mono text-xs text-textMuted">
                qml-ids / analytics-dashboard
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-blueAccent">
              {qmlIds.category}
            </span>
          </div>

          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-2 lg:gap-8">
            {/* Panel 1: 5,000-Record Live Detection Experiment */}
            <div className="rounded-2xl border border-white/10 bg-navy/75 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Activity size={18} className="text-blueAccent" />
                  <h3 className="font-display text-lg font-semibold text-textWhite">
                    {qmlIds.liveDetection.label}
                  </h3>
                </div>
                <span className="rounded-full bg-blueAccent/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blueAccent">
                  {qmlIds.liveDetection.model}
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {qmlIds.liveDetection.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-navyLight/90 p-4"
                  >
                    <p className="font-display text-2xl font-bold text-textWhite sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-textMuted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Visual bars for live detection */}
              <div className="mt-6 space-y-3.5">
                {qmlIds.liveDetection.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="mb-1 flex justify-between font-mono text-[11px] text-textMuted">
                      <span>{metric.label}</span>
                      <span className="text-blueAccent">{metric.value}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.numeric}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-purpleAccent to-blueAccent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Panel 2: 100-Record Balanced Test Benchmark */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-navy/75 p-5 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck size={18} className="text-purpleAccent" />
                    <h3 className="font-display text-lg font-semibold text-textWhite">
                      {qmlIds.balancedBenchmark.label}
                    </h3>
                  </div>
                  <span className="rounded-full bg-purpleAccent/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-purpleAccent">
                    Comparison
                  </span>
                </div>

                {/* Chart comparison */}
                <div className="mt-7 grid grid-cols-2 items-end gap-6 px-2 pt-2">
                  {qmlIds.balancedBenchmark.models.map((model) => (
                    <div key={model.name} className="flex flex-col items-center">
                      <span className="mb-2 font-display text-2xl font-bold text-textWhite sm:text-3xl">
                        {model.accuracy}%
                      </span>
                      <div className="relative flex h-44 w-full max-w-[110px] items-end overflow-hidden rounded-t-xl border border-white/10 bg-navyLight/60">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${model.accuracy}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full rounded-t-lg"
                          style={{
                            background: `linear-gradient(180deg, ${model.color} 0%, ${model.color}44 100%)`,
                            boxShadow: `0 0 24px ${model.color}55`,
                          }}
                        />
                      </div>
                      <p className="mt-3 text-center text-sm font-semibold text-textWhite">
                        {model.name}
                      </p>
                      <p className="mt-0.5 text-center text-[11px] text-textMuted">
                        {model.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-purpleAccent/25 bg-purpleAccent/10 px-4 py-3 text-xs text-textWhite/90">
                <Clock size={15} className="shrink-0 text-purpleAccent" />
                <span>
                  Main bottleneck identified:{' '}
                  <strong className="font-mono text-purpleAccent">
                    {qmlIds.balancedBenchmark.bottleneck}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          {/* Pipeline & Highlights row */}
          <div className="border-t border-white/10 bg-navy/60 px-5 py-6 sm:px-7">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-textMuted">
              End-to-End Pipeline
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {qmlIds.pipelineSteps.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-navyLight/75 px-4 py-3"
                >
                  <span className="font-mono text-xs font-semibold text-blueAccent">
                    0{i + 1}
                  </span>
                  <span className="text-xs font-medium text-textWhite/90">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
