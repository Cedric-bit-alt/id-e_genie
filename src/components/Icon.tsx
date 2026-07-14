import type { ReactNode } from 'react';

interface IconProps {
  name: string;
  filled?: boolean;
  size?: number;
  className?: string;
  as?: 'span' | 'button' | 'i';
  children?: ReactNode;
}

export function Icon({ name, filled = false, size = 24, className = '' }: IconProps) {
  const style: React.CSSProperties = {
    fontSize: `${size}px`,
    fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' ${size}`,
  };
  return (
    <span aria-hidden className={`material-symbols-outlined ${className}`} style={style}>
      {name}
    </span>
  );
}
