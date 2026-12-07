import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * The OF mark: the "O" is a node and its signal runs into the "F".
 * Colors follow the theme (--fg plate, --bg strokes), so it inverts in dark mode.
 * With `draw`, the strokes are drawn when the mark scrolls into view.
 */
export const LogoMark: React.FC<{ size?: number; draw?: boolean; className?: string; title?: string }> = ({
  size = 28, draw = false, className, title,
}) => {
  const reduce = useReducedMotion();
  const animate = draw && !reduce;
  const stroke = { fill: 'none', stroke: 'var(--bg)', strokeWidth: 2.6, strokeLinecap: 'round' as const };
  const drawn = (delay: number) => animate ? {
    // opacity hides the round cap, which shows as a dot while the length is 0
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { pathLength: { duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] as const }, opacity: { duration: 0.01, delay } },
  } : {};

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32"
      role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <rect width="32" height="32" rx="8" fill="var(--fg)" />
      <g transform="translate(-0.6 0)">
        <motion.circle cx="11" cy="16" r="5.6" {...stroke} {...drawn(0)} />
        <motion.path d="M16.6 16H24.5" {...stroke} {...drawn(0.55)} />
        <motion.path d="M21 22.5V9.5" {...stroke} {...drawn(0.8)} />
        <motion.path d="M21 9.5H27" {...stroke} {...drawn(1.15)} />
        <motion.circle cx="11" cy="16" r="1.7" fill="var(--bg)"
          {...(animate ? {
            initial: { scale: 0 }, whileInView: { scale: 1 }, viewport: { once: true, amount: 0.6 },
            transition: { duration: 0.3, delay: 0.4 }, style: { transformOrigin: '11px 16px' },
          } : {})} />
      </g>
    </svg>
  );
};
