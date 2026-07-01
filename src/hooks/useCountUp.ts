import { useEffect, useRef, useState } from 'react';

// Animated number counter using requestAnimationFrame
export function useCountUp(target: number, duration = 1200, start = 0): number {
  const [value, setValue] = useState(start);
  const fromRef = useRef(start);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    fromRef.current = value;
    const from = fromRef.current;
    const delta = target - from;
    if (delta === 0) return;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(from + delta * eased);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  return value;
}
