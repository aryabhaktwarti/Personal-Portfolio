import { useState } from 'react';
import { motion } from 'framer-motion';

const PHOTONS = [0, 1, 2, 3, 4];

export default function QkdDemo() {
  const [interceptPct, setInterceptPct] = useState(20);

  // In BB84 intercept-resend, each intercepted photon introduces ~25% error rate.
  const qber = +(interceptPct * 0.25).toFixed(1);
  const aboveThreshold = qber > 11;
  const thresholdPos = (11 / 25) * 100; // 44% across a 0-25% gauge
  const gaugePos = Math.min((qber / 25) * 100, 100);

  return (
    <div
      className="mt-5 rounded-2xl border border-white/85 bg-white/55 p-4 sm:p-5"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-roseaccent">
          BB84 Eavesdropping Demo
        </span>
        <span className="rounded-full border border-roseaccent/20 bg-softpink/45 px-2.5 py-0.5 text-[11px] font-medium text-plum">
          Simplified illustration
        </span>
      </div>

      {/* Photon channel */}
      <div className="relative flex items-center justify-between overflow-hidden rounded-xl border border-white/80 bg-blush/70 px-3 py-5 sm:px-5">
        <div className="z-10 flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border border-white bg-white/85 text-[11px] font-semibold text-plum shadow-sm sm:h-12 sm:w-12">
          Alice
        </div>

        {/* Dashed fiber line + animated pink photons */}
        <div className="relative mx-2 flex-1">
          <div className="h-[2px] w-full border-t-2 border-dashed border-roseaccent/30" />

          {/* Eavesdropper node in the middle */}
          <div
            aria-hidden="true"
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-opacity duration-200 ${
              interceptPct > 0
                ? 'border-roseaccent/40 bg-white/90 text-roseaccent opacity-100'
                : 'border-white/70 bg-white/60 text-plum/50 opacity-50'
            }`}
          >
            Eve {interceptPct}%
          </div>

          {PHOTONS.map((idx) => {
            const disturbed = (idx + 1) * 20 <= interceptPct;
            return (
              <motion.span
                key={idx}
                aria-hidden="true"
                className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full"
                style={{
                  background: disturbed ? '#D6336C' : '#F472B6',
                  boxShadow: disturbed
                    ? '0 0 10px rgba(214, 51, 108, 0.75)'
                    : '0 0 8px rgba(248, 187, 208, 0.95)',
                }}
                initial={{ left: '0%', opacity: 0 }}
                animate={{
                  left: ['0%', '48%', '100%'],
                  y: disturbed ? [0, -7, 3] : [0, 0, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: idx * 0.52,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            );
          })}
        </div>

        <div className="z-10 flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border border-white bg-white/85 text-[11px] font-semibold text-plum shadow-sm sm:h-12 sm:w-12">
          Bob
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-plum/85">
          <label htmlFor="eve-slider">Photons intercepted by Eve</label>
          <span className="font-semibold text-plum">{interceptPct}%</span>
        </div>
        <input
          id="eve-slider"
          type="range"
          min={0}
          max={100}
          step={5}
          value={interceptPct}
          onChange={(e) => setInterceptPct(Number(e.target.value))}
          className="qkd-slider focus-ring"
        />
      </div>

      {/* QBER bar with 11% threshold line */}
      <div className="mt-4">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-plum/85">
            Estimated Error Rate (QBER):{' '}
            <strong className="text-plum">{qber.toFixed(1)}%</strong>
          </span>
          <span
            className={`font-semibold ${
              aboveThreshold ? 'text-roseaccent' : 'text-plum/75'
            }`}
          >
            {aboveThreshold
              ? 'Above 11% threshold — alarm triggered'
              : interceptPct > 0
                ? 'Below 11% threshold — subtle attack'
                : 'No eavesdropping detected'}
          </span>
        </div>

        <div className="relative h-3 w-full overflow-visible rounded-full bg-white/85">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${gaugePos}%`,
              background: aboveThreshold
                ? 'linear-gradient(90deg, #F472B6 0%, #D6336C 100%)'
                : 'linear-gradient(90deg, #F8BBD0 0%, #EC4899 100%)',
            }}
          />
          {/* 11% threshold marker */}
          <div
            className="absolute -top-1 bottom-[-4px] w-[2px] bg-plum"
            style={{ left: `${thresholdPos}%` }}
            aria-hidden="true"
          />
        </div>
        <div className="relative mt-1 h-4 text-[10px] font-medium text-plum/70">
          <span className="absolute left-0">0%</span>
          <span
            className="absolute -translate-x-1/2 font-semibold text-plum"
            style={{ left: `${thresholdPos}%` }}
          >
            11% threshold
          </span>
          <span className="absolute right-0">25%</span>
        </div>
      </div>
    </div>
  );
}
