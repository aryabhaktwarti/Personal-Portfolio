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
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden"
    >
      <div
        className="h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 transition-transform duration-150 ease-out"
        style={{
          position: 'fixed',
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(214,51,108,0.18) 0%, rgba(248,187,208,0.14) 38%, rgba(255,240,245,0) 72%)',
        }}
      />
    </div>
  );
}
