import { useState } from 'react';
import { motion } from 'framer-motion';

const PHOTONS = [0, 1, 2, 3, 4];

export default function QkdDemo() {
  const [interceptPct, setInterceptPct] = useState(20);
  const qber = +(interceptPct * 0.25).toFixed(1);
  const aboveThreshold = qber > 11;
  const thresholdPos = (11 / 25) * 100;
  const gaugePos = Math.min((qber / 25) * 100, 100);

  return (
    <div className="mt-5 rounded-xl border border-white/10 bg-navy/85 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-blueAccent">
          BB84 Photon Simulation
        </span>
        <span className="rounded-full border border-white/10 bg-navyLight px-2.5 py-0.5 font-mono text-[10px] text-textMuted">
          Simplified illustration
        </span>
      </div>

      {/* Alice -> Eve -> Bob */}
      <div className="relative flex items-center justify-between overflow-hidden rounded-lg border border-white/10 bg-navyLight/60 px-3 py-4">
        <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blueAccent/40 bg-navy text-[10px] font-mono font-semibold text-blueAccent">
          Alice
        </div>

        <div className="relative mx-2 flex-1">
          <div className="h-[1px] w-full border-t border-dashed border-blueAccent/35" />
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border px-2 py-0.5 font-mono text-[10px] transition-opacity ${
              interceptPct > 0
                ? 'border-purpleAccent/50 bg-navy text-purpleAccent opacity-100'
                : 'border-white/10 bg-navy text-textMuted opacity-50'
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
                className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full"
                style={{
                  background: disturbed ? '#8B5CF6' : '#38BDF8',
                  boxShadow: disturbed
                    ? '0 0 10px rgba(139, 92, 246, 0.9)'
                    : '0 0 8px rgba(56, 189, 248, 0.9)',
                }}
                initial={{ left: '0%', opacity: 0 }}
                animate={{
                  left: ['0%', '48%', '100%'],
                  y: disturbed ? [0, -6, 3] : [0, 0, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.6,
                  delay: idx * 0.5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            );
          })}
        </div>

        <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-purpleAccent/40 bg-navy text-[10px] font-mono font-semibold text-purpleAccent">
          Bob
        </div>
      </div>

      {/* Slider */}
      <div className="mt-3.5">
        <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-textMuted">
          <label htmlFor="eve-slider">Eavesdropper interception</label>
          <span className="text-textWhite">{interceptPct}%</span>
        </div>
        <input
          id="eve-slider"
          type="range"
          min={0}
          max={100}
          step={5}
          value={interceptPct}
          onChange={(e) => setInterceptPct(Number(e.target.value))}
          className="focus-ring h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-purpleAccent"
        />
      </div>

      {/* QBER gauge */}
      <div className="mt-3.5">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-textMuted">
            QBER: <strong className="text-textWhite">{qber.toFixed(1)}%</strong>
          </span>
          <span className={aboveThreshold ? 'text-purpleAccent' : 'text-blueAccent'}>
            {aboveThreshold
              ? 'Above 11% threshold — alarm'
              : interceptPct > 0
                ? 'Below 11% — subtle attack'
                : 'Channel secure'}
          </span>
        </div>
        <div className="relative h-2 w-full rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${gaugePos}%`,
              background: 'linear-gradient(90deg, #38BDF8 0%, #8B5CF6 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -top-1 bottom-[-4px] w-[2px] bg-textWhite"
            style={{ left: `${thresholdPos}%` }}
          />
        </div>
        <div className="relative mt-1 h-3.5 font-mono text-[10px] text-textMuted">
          <span className="absolute left-0">0%</span>
          <span
            className="absolute -translate-x-1/2 text-textWhite"
            style={{ left: `${thresholdPos}%` }}
          >
            11%
          </span>
          <span className="absolute right-0">25%</span>
        </div>
      </div>
    </div>
  );
}
