import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView, useMounted } from './hooks';

interface RevealProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** 进入视口前的状态类名，由各文章 CSS 自定义动效；默认淡入上移。 */
  variant?: string;
  threshold?: number;
}

/**
 * 预渲染与无 JS 时内容始终可见；挂载后添加 `kit-armed <variant>`，进入视口后添加 `kit-in`。
 * 若自定义 `variant`，CSS 必须匹配 `.kit-armed.<variant>` 与 `.kit-armed.<variant>.kit-in`
 * （切勿写 `:not(.in-view)`，否则正文会永久透明！）。
 */
export function Reveal({
  as: Tag = 'div',
  className = '',
  style,
  children,
  variant = 'kit-rise',
  threshold = 0.15,
}: RevealProps) {
  const mounted = useMounted();
  const [ref, inView] = useInView<HTMLElement>({ threshold });
  const armed = mounted ? `kit-armed ${variant}` : '';
  return (
    <Tag ref={ref} className={`${className} ${armed} ${inView ? 'kit-in' : ''}`.trim()} style={style}>
      {children}
    </Tag>
  );
}
