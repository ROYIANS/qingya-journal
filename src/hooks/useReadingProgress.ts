import { useEffect, useState } from 'react';

export function useReadingProgress(enabled: boolean): number {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return;
    }

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(Number(pct.toFixed(1)));
    };

    const rafId = window.requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [enabled]);

  return enabled ? progress : 0;
}
