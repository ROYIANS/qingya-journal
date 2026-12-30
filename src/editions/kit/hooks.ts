/**
 * 独立文章世界共享交互工具箱（SSR 安全）
 *
 * 约定：
 * - 渲染期间绝不读取 window / document / Math.random / Date.now，保证预渲染与水合一致。
 * - 所有"显现"动效请直接使用 <Reveal>（它会在挂载后加 kit-armed 与自定义 variant 类，
 *   进入视口后加 kit-in 类；切勿手写 .in-view 或依赖 data-kit-ready）。
 * - 尊重 prefers-reduced-motion：降级为静态呈现。
 */
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { RefObject } from 'react';
import type { FontSizeMode } from '../../types/journal';

export function readerSizeClass(fontSize: FontSizeMode): string {
  return fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
}

const emptySubscribe = () => () => {};

/** 客户端挂载后返回 true；SSR 与首次水合时为 false。 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onStoreChange);
  return () => mq.removeEventListener('change', onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
}

/**
 * 元素进入视口后返回 true（默认只触发一次）。
 */
export function useInView<T extends Element>(
  options: { threshold?: number; rootMargin?: string; once?: boolean } = {},
): [RefObject<T | null>, boolean] {
  const { threshold = 0.2, rootMargin = '0px 0px -8% 0px', once = true } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || (once && entry.boundingClientRect.bottom <= 0)) {
            setInView(true);
            if (once) io.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView];
}

/**
 * 元素穿过视口的进度 0 → 1（元素顶部触及视口底部为 0，元素底部离开视口顶部为 1）。
 * rAF 节流；SSR 时为 0。
 */
export function useScrollProgress<T extends Element>(): [RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height + vh;
      const passed = vh - rect.top;
      const p = Math.min(1, Math.max(0, passed / total));
      setProgress((prev) => (Math.abs(prev - p) > 0.002 ? p : prev));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    frame = window.requestAnimationFrame(measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return [ref, progress];
}

/**
 * 容器从顶对齐到滚动至底对齐的精确进度 0 → 1（rect.top === 0 为 0，rect.bottom === vh 为 1）。
 * 适合整篇文章根容器（温度、水位、时钟、进度）以及 sticky 横向长卷轨道。
 * rAF 节流；SSR 时为 0。
 */
export function useSpanProgress<T extends Element>(): [RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = Math.max(1, rect.height - vh);
      const p = Math.min(1, Math.max(0, -rect.top / span));
      setProgress((prev) => (Math.abs(prev - p) > 0.002 ? p : prev));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    frame = window.requestAnimationFrame(measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return [ref, progress];
}

/**
 * 在一组子元素中，返回当前位于视口中线附近的索引（用于"随滚动切换场景"）。
 * 子元素需带 data-step 属性。
 */
export function useActiveStep<T extends Element>(): [RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.step);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return [ref, active];
}

/** 指针在元素内的归一化坐标（0..1），用于光源 / 视差等。触屏下保持中心。 */
export function usePointer<T extends HTMLElement>(): [
  RefObject<T | null>,
  { x: number; y: number; active: boolean },
] {
  const ref = useRef<T | null>(null);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5, active: false });

  const handle = useCallback((e: PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / (rect.width || 1))),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / (rect.height || 1))),
      active: true,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const leave = () => setPos((p) => ({ ...p, active: false }));
    el.addEventListener('pointermove', handle);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', handle);
      el.removeEventListener('pointerleave', leave);
    };
  }, [handle]);

  return [ref, pos];
}

/** 确定性伪随机（按种子），可在渲染期安全使用。 */
export function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
