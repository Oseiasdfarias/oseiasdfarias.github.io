import React from 'react';

/** Símbolo do otensor: a esfera com a grade e o valor laranja no centro. O traço segue a cor do tema. */
export const OtensorMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 480 480" aria-hidden="true" focusable="false" style={{ display: 'block', flexShrink: 0, color: 'var(--fg)' }}>
    <path fill="#ff5a1f" fillRule="evenodd" d="M113.08 113.08A480 480 0 0 1 366.92 113.08A480 480 0 0 1 366.92 366.92A480 480 0 0 1 113.08 366.92A480 480 0 0 1 113.08 113.08Z" />
    <path fill="currentColor" fillRule="evenodd" d="M0 240a240 240 0 1 0 480 0a240 240 0 1 0 -480 0ZM122.89 122.89A468 468 0 0 1 357.11 122.89A468 468 0 0 1 357.11 357.11A468 468 0 0 1 122.89 357.11A468 468 0 0 1 122.89 122.89ZM96.32 130.6A468 468 0 0 0 78.01 136.93A192 192 0 0 0 78.01 343.07A468 468 0 0 0 96.32 349.4A492 492 0 0 1 96.32 130.6ZM349.4 96.32A468 468 0 0 0 343.07 78.01A192 192 0 0 0 136.93 78.01A468 468 0 0 0 130.6 96.32A492 492 0 0 1 349.4 96.32ZM383.68 349.4A468 468 0 0 0 401.99 343.07A192 192 0 0 0 401.99 136.93A468 468 0 0 0 383.68 130.6A492 492 0 0 1 383.68 349.4ZM130.6 383.68A468 468 0 0 0 136.93 401.99A192 192 0 0 0 343.07 401.99A468 468 0 0 0 349.4 383.68A492 492 0 0 1 130.6 383.68Z" />
  </svg>
);
