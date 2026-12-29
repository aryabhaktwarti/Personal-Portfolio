import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5]">
      <div
        className="h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150 ease-out"
        style={{
          position: 'fixed',
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(56,189,248,0.12) 0%, rgba(139,92,246,0.08) 40%, rgba(8,11,20,0) 72%)',
        }}
      />
    </div>
  );
}
