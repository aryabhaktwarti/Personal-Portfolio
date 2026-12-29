import { motion } from 'framer-motion';

export default function QuantumSphere() {
  return (
    <div
      className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px] lg:h-[440px] lg:w-[440px]"
      aria-hidden="true"
    >
      {/* Ambient core halo */}
      <div
        className="pulse-soft absolute inset-8 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.42) 0%, rgba(56,189,248,0.28) 45%, rgba(8,11,20,0) 72%)',
        }}
      />

      <svg
        viewBox="0 0 400 400"
        className="relative h-full w-full drop-shadow-[0_0_28px_rgba(56,189,248,0.25)]"
      >
        <defs>
          <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F8FAFC" stopOpacity="1" />
            <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#8B5CF6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#080B14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="ringB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer dashed containment ring */}
        <circle
          cx="200"
          cy="200"
          r="176"
          fill="none"
          stroke="rgba(148,163,184,0.18)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />

        {/* Interconnected network lines */}
        <g stroke="rgba(56,189,248,0.22)" strokeWidth="1">
          <line x1="200" y1="200" x2="92" y2="128" />
          <line x1="200" y1="200" x2="312" y2="132" />
          <line x1="200" y1="200" x2="112" y2="294" />
          <line x1="200" y1="200" x2="298" y2="288" />
          <line x1="92" y1="128" x2="312" y2="132" strokeOpacity="0.12" />
          <line x1="112" y1="294" x2="298" y2="288" strokeOpacity="0.12" />
        </g>

        {/* Orbital Ring 1 */}
        <g className="orbit-slow">
          <ellipse
            cx="200"
            cy="200"
            rx="150"
            ry="58"
            fill="none"
            stroke="url(#ringA)"
            strokeWidth="2"
            transform="rotate(-24 200 200)"
          />
          <circle cx="338" cy="142" r="6" fill="#38BDF8" />
          <circle cx="62" cy="258" r="4.5" fill="#8B5CF6" />
        </g>

        {/* Orbital Ring 2 */}
        <g className="orbit-reverse">
          <ellipse
            cx="200"
            cy="200"
            rx="150"
            ry="58"
            fill="none"
            stroke="url(#ringB)"
            strokeWidth="2"
            transform="rotate(32 200 200)"
          />
          <circle cx="72" cy="126" r="5.5" fill="#8B5CF6" />
          <circle cx="326" cy="274" r="6" fill="#38BDF8" />
        </g>

        {/* Orbital Ring 3 */}
        <g className="orbit-slow" style={{ animationDuration: '30s' }}>
          <ellipse
            cx="200"
            cy="200"
            rx="116"
            ry="116"
            fill="none"
            stroke="rgba(139,92,246,0.32)"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle cx="200" cy="84" r="4.5" fill="#F8FAFC" />
          <circle cx="200" cy="316" r="4.5" fill="#38BDF8" />
        </g>

        {/* Floating outer quantum nodes */}
        <motion.circle
          cx="92"
          cy="128"
          r="5"
          fill="#38BDF8"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.circle
          cx="312"
          cy="132"
          r="4"
          fill="#8B5CF6"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: 0.4 }}
        />
        <motion.circle
          cx="112"
          cy="294"
          r="4"
          fill="#8B5CF6"
          animate={{ opacity: [0.35, 0.95, 0.35] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: 0.8 }}
        />
        <motion.circle
          cx="298"
          cy="288"
          r="5"
          fill="#38BDF8"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.9, repeat: Infinity, delay: 1.2 }}
        />

        {/* Central glowing quantum core */}
        <circle cx="200" cy="200" r="62" fill="url(#coreGrad)" />
        <circle
          cx="200"
          cy="200"
          r="26"
          fill="#080B14"
          fillOpacity="0.65"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />
        <text
          x="200"
          y="206"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fontWeight="600"
        >
          |ψ⟩
        </text>
      </svg>

      {/* Subtle corner badge labels */}
      <div className="glass-surface absolute left-2 top-10 rounded-full px-3 py-1 font-mono text-[11px] text-blueAccent sm:left-0">
        Qiskit · QSVM
      </div>
      <div className="glass-surface absolute bottom-10 right-2 rounded-full px-3 py-1 font-mono text-[11px] text-purpleAccent sm:right-0">
        ML · Java · Python
      </div>
    </div>
  );
}
