import { useEffect, useState } from 'react';

function computeRemainingUtc(): string {
  const now = new Date();
  const nextUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0),
  );
  const diff = Math.max(0, nextUtc.getTime() - now.getTime());
  const hrs = String(Math.floor(diff / 3600000)).padStart(2, '0');
  const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  return `${hrs}:${mins}:${secs}`;
}

export function useUtcCountdown(): string {
  // Deterministic initial placeholder for SSR hydration parity
  const [countdown, setCountdown] = useState<string>('--:--:--');

  useEffect(() => {
    const tick = () => setCountdown(computeRemainingUtc());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return countdown;
}
