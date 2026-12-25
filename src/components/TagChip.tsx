import type { MouseEvent } from 'react';
import { Link } from 'react-router';

interface TagChipProps {
  label: string;
  count?: number;
  active?: boolean;
  large?: boolean;
  to?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export function TagChip({ label, count, active = false, large = false, to, onClick }: TagChipProps) {
  const className = [
    'tag-chip',
    large ? 'tag-chip-lg' : '',
    active ? 'active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{label}</span>
      {typeof count === 'number' && <span className="tag-chip-count tabular-nums">{count}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}
