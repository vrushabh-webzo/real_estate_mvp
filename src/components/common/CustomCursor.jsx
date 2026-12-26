import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorLabel, setCursorLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopPointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target.closest('[data-cursor]');
      setCursorLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div
      className={`custom-cursor ${cursorLabel ? 'is-expanded' : ''}`}
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`
      }}
      aria-hidden="true"
    >
      {cursorLabel && <span className="custom-cursor-label">{cursorLabel}</span>}
    </div>
  );
}
