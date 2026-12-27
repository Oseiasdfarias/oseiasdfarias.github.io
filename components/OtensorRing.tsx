import React, { useId } from 'react';

const INK = 'currentColor';

/** Anel do otensor: letra "o" com o quadrado amarelo da marca. O anel segue a cor do tema. */
export const OtensorRing: React.FC<{ size: number }> = ({ size }) => {
  const id = `or${useId().replace(/[^\w]/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="76 76 248 248" aria-hidden="true" focusable="false" style={{ display: 'block', flexShrink: 0, color: 'var(--fg)' }}>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="400"><rect width="400" height="400" fill="#fff" /><rect x="240" y="76" width="84" height="84" fill="#000" /></mask>
      <circle cx="200" cy="200" r="98" fill="none" stroke={INK} strokeWidth="50" mask={`url(#${id})`} />
      <rect x="254" y="90" width="56" height="56" fill="#ffe03a" stroke={INK} strokeWidth="5" />
    </svg>
  );
};
