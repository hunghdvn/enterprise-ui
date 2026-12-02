import type { ReactNode } from 'react';
import styles from './Icon.module.css';
import type { IconComponentProps } from './types';

export function SvgIcon({
  size = 16,
  label,
  className = '',
  children,
}: IconComponentProps & { children: ReactNode }) {
  const accessible = !!label;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={accessible ? undefined : true}
      role={accessible ? 'img' : undefined}
      aria-label={label}
      className={`${styles.icon} ${className}`.trim()}
    >
      {accessible && <title>{label}</title>}
      {children}
    </svg>
  );
}
