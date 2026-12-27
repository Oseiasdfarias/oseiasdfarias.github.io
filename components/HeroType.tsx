import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.2, 0.7, 0.2, 1] as const;

/*
 * Single-stroke letters in the style of the OF mark, for the hero headline and section titles.
 * Units: 1em = 100, baseline at y=80; strokes are centred, so caps and ascenders run 15.5–74.5,
 * lowercase 35.5–74.5 (x-height 50, cap height 70 once the stroke is added), descenders to ~96.
 */
type Glyph = { w: number; d: string[]; dots?: [number, number][] };
const BOWL = 'M45.5 55A19.5 19.5 0 1 0 6.5 55A19.5 19.5 0 1 0 45.5 55';          // lowercase o, centre (26,55)
const BOWL_R = 'M49.5 55A19.5 19.5 0 1 0 10.5 55A19.5 19.5 0 1 0 49.5 55';        // bowl right of a left stem
const TILDE = 'M12 23C16 16 21 16 26 20C31 24 36 24 40 17';
const GLYPHS: Record<string, Glyph> = {
  A: { w: 64, d: ['M7 74.5L32 15.5L57 74.5', 'M15.7 54H48.3'] },
  C: { w: 64, d: ['M56.9 24.1A29.5 29.5 0 1 0 56.9 65.9'] },
  E: { w: 58, d: ['M49 15.5H11V74.5H49', 'M11 45H43'] },
  F: { w: 54, d: ['M49 15.5H11V74.5', 'M11 45H43'] },
  I: { w: 20, d: ['M8.5 15.5V74.5'] },
  L: { w: 52, d: ['M11 15.5V74.5H47'] },
  N: { w: 62, d: ['M10 74.5V15.5L52 74.5V15.5'] },
  O: { w: 72, d: ['M65.5 45A29.5 29.5 0 1 0 6.5 45A29.5 29.5 0 1 0 65.5 45'] },
  P: { w: 58, d: ['M11 74.5V15.5H32C43 15.5 50 22 50 31.5C50 41 43 47.5 32 47.5H11'] },
  R: { w: 60, d: ['M11 74.5V15.5H32C43 15.5 50 22 50 31.5C50 41 43 47.5 32 47.5H11', 'M31 47.5L51 74.5'] },
  S: { w: 60, d: ['M50 23C46 18 39 15.5 31 15.5C19 15.5 11 21 11 30C11 39 19 42 30.5 44C42 46 51 49 51 59.5C51 69 43 74.5 31 74.5C21 74.5 13.5 71 9 65'] },
  V: { w: 62, d: ['M5 15.5L31 74.5L57 15.5'] },
  W: { w: 76, d: ['M4 15.5L19 74.5L37 24L55 74.5L70 15.5'] },
  a: { w: 56, d: [BOWL, 'M45.5 35.5V74.5'] },
  b: { w: 58, d: ['M10.5 15.5V74.5', BOWL_R] },
  c: { w: 50, d: ['M39.8 41.2A19.5 19.5 0 1 0 39.8 68.8'] },
  d: { w: 56, d: [BOWL, 'M45.5 15.5V74.5'] },
  e: { w: 54, d: ['M6.5 55H45.5A19.5 19.5 0 1 0 40.9 67.5'] },
  f: { w: 36, d: ['M33 17C30.5 15.8 28 15.5 25.5 15.5C19.5 15.5 16 19 16 26V74.5', 'M5 35.5H32'] },
  g: { w: 56, d: [BOWL, 'M45.5 35.5V80C45.5 92 38 96.5 27 96.5C19 96.5 13 94 9.5 90'] },
  h: { w: 56, d: ['M8.5 15.5V74.5', 'M8.5 54.5A18.75 19 0 0 1 46 54.5V74.5'] },
  i: { w: 20, d: ['M8.5 35.5V74.5'], dots: [[8.5, 17]] },
  j: { w: 24, d: ['M14 35.5V89C14 94.5 11 97 6 97'], dots: [[14, 17]] },
  k: { w: 48, d: ['M8.5 15.5V74.5', 'M40 35.5L8.5 61', 'M21 51L42 74.5'] },
  l: { w: 20, d: ['M8.5 15.5V74.5'] },
  m: { w: 78, d: ['M8.5 35.5V74.5', 'M8.5 52A15 16.5 0 0 1 38.5 52V74.5', 'M38.5 52A15 16.5 0 0 1 68.5 52V74.5'] },
  n: { w: 56, d: ['M8.5 35.5V74.5', 'M8.5 54.5A18.75 19 0 0 1 46 54.5V74.5'] },
  o: { w: 54, d: [BOWL] },
  p: { w: 58, d: ['M10.5 35.5V96', BOWL_R] },
  q: { w: 56, d: [BOWL, 'M45.5 35.5V96'] },
  r: { w: 38, d: ['M8.5 35.5V74.5', 'M8.5 55C8.5 43 15.5 35.5 26 35.5H31'] },
  s: { w: 52, d: ['M41 40.5C38 37 33 35.5 26.5 35.5C17 35.5 10.5 39.5 10.5 46C10.5 53 17 54.5 26 55.5C35.5 56.5 43 58.5 43 65.5C43 71.5 36 74.5 27 74.5C19 74.5 13 72.5 9 68'] },
  t: { w: 44, d: ['M20 17V66C20 72 23 74.5 29 74.5H37', 'M7 35.5H36'] },
  u: { w: 56, d: ['M8.5 35.5V55A18.75 19 0 0 0 46 55', 'M46 35.5V74.5'] },
  v: { w: 51, d: ['M6 35.5L25.5 74.5L45 35.5'] },
  x: { w: 50, d: ['M8 35.5L42 74.5', 'M42 35.5L8 74.5'] },
  "'": { w: 20, d: ['M10 15.5V30'] },
  '’': { w: 20, d: ['M10 15.5V30'] },
};
GLYPHS['ã'] = { w: 56, d: [...GLYPHS.a.d, TILDE] };
GLYPHS['õ'] = { w: 54, d: [BOWL, TILDE] };
GLYPHS['ê'] = { w: 54, d: [...GLYPHS.e.d, 'M15 25L26 15L37 25'] };
GLYPHS['ç'] = { w: 50, d: [...GLYPHS.c.d, 'M27 76L24.5 84C30.5 84 33.5 86 33.5 89.5C33.5 93.5 28.5 95.5 22 94.5'] };

/**
 * Text written stroke by stroke, letter after letter, like the logo draws itself.
 * `inView` starts the writing when the text scrolls into view instead of on load;
 * `track` tightens the letters (units of 1/100 em), like negative letter-spacing.
 * Text with a letter that has no glyph falls back to the plain font.
 */
export const StrokeText: React.FC<{ text: string; delay?: number; stroke?: number; inView?: boolean; pace?: number; track?: number }> = ({
  text, delay = 0.15, stroke = 11, inView = false, pace = 0.12, track = 0,
}) => {
  const reduce = useReducedMotion();
  if (![...text.replace(/ /g, '')].every(ch => GLYPHS[ch])) return <>{text}</>;

  const pen = { fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const go = (from: object, to: object, transition: object) => reduce ? {} : inView
    ? { initial: from, whileInView: to, viewport: { once: true, amount: 0.5 }, transition }
    : { initial: from, animate: to, transition };
  let t = delay;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, wi) => {
          let x = 0;
          const letters = [...word].map((ch, li) => {
            const g = GLYPHS[ch]; const ox = x; x += g.w - track;
            const strokes = g.d.map((d, k) => {
              const el = <motion.path key={k} d={d} {...pen} {...go(
                { pathLength: 0, opacity: 0 }, { pathLength: 1, opacity: 1 },
                // opacity hides the round cap, which shows as a dot while the length is 0
                { pathLength: { duration: pace * 2.7, delay: t, ease: [0.45, 0, 0.25, 1] }, opacity: { duration: 0.01, delay: t } },
              )} />;
              t += pace; return el;
            });
            const dots = (g.dots ?? []).map(([cx, cy], k) => (
              <motion.circle key={`d${k}`} cx={cx} cy={cy} r={stroke * 0.6} fill="currentColor"
                style={{ transformOrigin: `${cx}px ${cy}px` }}
                {...go({ scale: 0 }, { scale: 1 }, { duration: 0.2, delay: t })} />
            ));
            t += pace / 3;
            return <g key={li} transform={`translate(${ox} 0)`}>{strokes}{dots}</g>;
          });
          return (
            <React.Fragment key={wi}>
              {wi > 0 && ' '}
              <svg className="ht-word" viewBox={`-6 0 ${x + 6} 106`} style={{ width: `${(x + 6) / 100}em` }}>{letters}</svg>
            </React.Fragment>
          );
        })}
      </span>
    </>
  );
};

/** Hero headline: written on load with the heavy pen. */
export const AnimatedHeadline: React.FC<{ text: string; delay?: number; pace?: number }> = props => <StrokeText {...props} />;

/*
 * Custom initials drawn like the OF mark. Units: 1em = 100, baseline at y=80,
 * cap height 70 (Space Grotesk), stroke 13 to match weight 600.
 */
const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 13, strokeLinecap: 'round' as const };

const GlyphO: React.FC<{ draw: (d: number) => object; delay: number; pop: object }> = ({ draw, delay, pop }) => (
  <svg className="wm-glyph" viewBox="0 0 78 100" style={{ width: '.78em' }} aria-hidden="true">
    <motion.circle cx="39" cy="45" r="28.5" {...STROKE} {...draw(delay)} />
    <motion.circle cx="39" cy="45" r="7" fill="currentColor" {...pop} />
  </svg>
);

const GlyphF: React.FC<{ draw: (d: number) => object; delay: number }> = ({ draw, delay }) => (
  <svg className="wm-glyph" viewBox="0 0 58 100" style={{ width: '.58em' }} aria-hidden="true">
    <motion.path d="M12 74V16" {...STROKE} {...draw(delay)} />
    <motion.path d="M12 16H50" {...STROKE} {...draw(delay + 0.25)} />
    <motion.path d="M4 45H44" {...STROKE} {...draw(delay + 0.4)} />
  </svg>
);

/** "Oséias Farias" with the O (a node) and the F (its signal) drawn like the logo. */
export const NameWordmark: React.FC<{ delay?: number }> = ({ delay = 0.5 }) => {
  const reduce = useReducedMotion();
  const draw = (d: number) => reduce ? {} : {
    // opacity hides the round cap, which shows as a dot while the length is 0
    initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { duration: 0.55, delay: d, ease: [0.65, 0, 0.35, 1] as const }, opacity: { duration: 0.01, delay: d } },
  };
  const pop = reduce ? {} : {
    initial: { scale: 0 }, animate: { scale: 1 },
    transition: { duration: 0.3, delay: delay + 0.45 }, style: { transformOrigin: '39px 45px' },
  };
  const rest = (text: string, start: number) => [...text].map((ch, i) => (
    <motion.span key={i} className="wm-char"
      {...(reduce ? {} : {
        initial: { opacity: 0, x: '-.25em' }, animate: { opacity: 1, x: 0 },
        transition: { duration: 0.4, delay: start + i * 0.04, ease: EASE },
      })}>
      {ch === ' ' ? ' ' : ch}
    </motion.span>
  ));

  return (
    <span className="wordmark">
      <span className="sr-only">Oséias Farias</span>
      <span aria-hidden="true">
        <GlyphO draw={draw} delay={delay} pop={pop} />
        {rest('séias ', delay + 0.5)}
        <GlyphF draw={draw} delay={delay + 0.85} />
        {rest('arias', delay + 1.25)}
      </span>
    </span>
  );
};
