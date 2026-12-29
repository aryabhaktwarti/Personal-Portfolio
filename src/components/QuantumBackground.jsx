import { motion } from 'framer-motion';

const PARTICLES = [
  { x: '8%', y: '14%', size: 2, delay: 0 },
  { x: '18%', y: '42%', size: 3, delay: 0.8 },
  { x: '29%', y: '22%', size: 2, delay: 1.4 },
  { x: '42%', y: '10%', size: 2.5, delay: 0.4 },
  { x: '58%', y: '18%', size: 2, delay: 1.1 },
  { x: '72%', y: '34%', size: 3, delay: 0.2 },
  { x: '84%', y: '16%', size: 2, delay: 1.7 },
  { x: '91%', y: '48%', size: 2.5, delay: 0.6 },
  { x: '12%', y: '74%', size: 2.5, delay: 1.3 },
  { x: '26%', y: '86%', size: 2, delay: 0.5 },
  { x: '48%', y: '78%', size: 3, delay: 1.6 },
  { x: '66%', y: '68%', size: 2, delay: 0.9 },
  { x: '82%', y: '82%', size: 2.5, delay: 0.1 },
  { x: '94%', y: '76%', size: 2, delay: 1.2 },
];

export default function QuantumBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-navy"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid absolute inset-0 opacity-60" />

      {/* Deep ambient violet & electric blue glows */}
      <div
        className="pulse-soft absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.22) 0%, rgba(8,11,20,0) 72%)',
        }}
      />
      <div
        className="pulse-soft absolute -right-28 top-[18%] h-[32rem] w-[32rem] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(8,11,20,0) 72%)',
          animationDelay: '-2.2s',
        }}
      />
      <div
        className="pulse-soft absolute bottom-[5%] left-[25%] h-[28rem] w-[28rem] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.14) 0%, rgba(56,189,248,0.08) 45%, rgba(8,11,20,0) 72%)',
          animationDelay: '-1.1s',
        }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full bg-blueAccent/60"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 8px rgba(56, 189, 248, 0.55)',
          }}
          animate={{
            y: [0, -14, 0],
            opacity: [0.25, 0.8, 0.25],
          }}
          transition={{
            duration: 5.5 + (idx % 4),
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
