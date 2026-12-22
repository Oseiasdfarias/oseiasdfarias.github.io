import React, { useId } from 'react';

// ─── Ícones com as peças do kit "corte técnico" ─────────────────────────────────
// Mesmo desenho das cenas (contorno reto, hachura a 45°), em SVG de 48 × 48 nas cores
// do tema. Decorativos: o texto ao lado já diz o que são.

export type KitIconName =
  | 'agent' | 'guard' | 'pipeline' | 'gauge' | 'signal' | 'servers' | 'layers' | 'terminal'
  | 'store' | 'chip' | 'cloud' | 'browser' | 'bars' | 'route' | 'check' | 'papers' | 'cut' | 'top' | 'target' | 'ticket';

type Draw = (h: string) => React.ReactNode;      // h = preenchimento hachurado
const BG = 'var(--kit-bg, var(--panel))', INK = 'currentColor';
const box = (x: number, y: number, w: number, h: number, fill: string = BG) => <rect x={x} y={y} width={w} height={h} fill={fill} />;

const ICONS: Record<KitIconName, Draw> = {
  // modelo com a câmara aberta e a mensagem entrando
  agent: h => <>{box(8, 5, 38, 38, h)}{box(14, 11, 26, 26)}<path d="M8 21h9.6a10 10 0 1 1 0 6H8" fill={BG} />{box(2, 21, 9, 6, INK)}</>,
  // chapa com uma fenda; só o que passa por ela segue
  guard: h => <>{box(20, 3, 9, 14, h)}{box(20, 29, 9, 16, h)}<path d="M2 23h44" strokeDasharray="8 3 2 3" /><path d="M2 37h12M9 32l5 5-5 5" /></>,
  // dado → modelo
  pipeline: h => <><path d="M4 14v20c0 5 15 5 15 0V14" fill={h} /><ellipse cx="11.5" cy="14" rx="7.5" ry="3.6" fill={BG} /><path d="M19 24h7" />{box(27, 13, 18, 22, h)}{box(32, 19, 8, 10)}</>,
  gauge: h => <>{box(16, 4, 16, 40)}{box(19, 18, 10, 23, h)}<path d="M9 14h30" /></>,
  signal: h => <>{box(3, 9, 42, 30)}{box(22, 9, 10, 30, h)}<path d="M6 24l4-7 5 14 4-9 3 2h3l3 9 4-14 4 9 3-4" /></>,
  servers: h => <>{[5, 19, 33].map((y, i) => <React.Fragment key={y}>{box(6, y, 36, 10, i === 1 ? h : BG)}<path d={`M11 ${y + 5}h5`} /></React.Fragment>)}</>,
  layers: h => <>{box(4, 32, 40, 11, h)}{box(10, 19, 28, 13)}{box(17, 6, 14, 13, h)}</>,
  terminal: h => <>{box(4, 7, 40, 34)}{box(4, 7, 40, 8, h)}<path d="M11 22l6 5-6 5M21 33h10" /></>,
  store: h => <><path d="M9 11v26c0 7 30 7 30 0V11" fill={h} /><ellipse cx="24" cy="11" rx="15" ry="5.5" fill={BG} /></>,
  chip: h => <><path d="M17 4v40M24 4v40M31 4v40M4 17h40M4 24h40M4 31h40" />{box(11, 11, 26, 26, h)}{box(18, 18, 12, 12)}</>,
  cloud: h => <><path d="M13 39a9.5 9.5 0 0 1-1-19 12.5 12.5 0 0 1 24-1 10 10 0 0 1 0 20z" fill={h} /></>,
  browser: h => <>{box(4, 7, 40, 34)}{box(4, 7, 40, 8, h)}<path d="M11 23h26M11 31h16" /></>,
  bars: h => <><path d="M4 43h40" />{box(8, 26, 8, 17, h)}{box(20, 14, 8, 29, h)}{box(32, 5, 8, 38, h)}</>,
  route: h => <><path d="M10 38h14V12h14" strokeDasharray="8 3 2 3" />{box(4, 32, 12, 12, h)}{box(32, 6, 12, 12, h)}</>,
  check: () => <>{box(6, 9, 36, 30, INK)}<path d="M15 24l6 7 12-14" stroke={BG} strokeWidth="4" /></>,
  papers: h => <><path d="M16 4h18l8 8v26H16z" fill={h} /><path d="M6 11h18l8 8v25H6z" fill={BG} /><path d="M12 25h14M12 31h14M12 37h8" /></>,
  // uma barra inteira e o que sobrou dela depois do corte de 76%
  cut: h => <>{box(3, 10, 42, 10)}{box(3, 28, 42, 10)}{box(3, 28, 10, 10, h)}{box(3, 10, 42, 10, h)}</>,
  // vinte vagas, uma preenchida: 5%
  top: () => <>{Array.from({ length: 20 }, (_, i) => <rect key={i} x={3 + (i % 5) * 9} y={6 + Math.floor(i / 5) * 9.5} width="6" height="6" fill={i === 0 ? INK : BG} strokeWidth="1.4" />)}</>,
  target: h => <>{box(5, 5, 38, 38, h)}{box(12, 12, 24, 24)}{box(20, 20, 8, 8, INK)}</>,
  ticket: h => <><path d="M4 12h40v8h-4v8h4v8H4v-8h4v-8H4z" fill={BG} />{box(26, 12, 7, 24, h)}</>,
};

export const KitIcon: React.FC<{ name: KitIconName; size?: number; style?: React.CSSProperties }> = ({ name, size = 48, style }) => {
  const id = `kh${useId().replace(/[^\w]/g, '')}`;
  // em tamanho pequeno a hachura abre e o traço engrossa, para o desenho não virar mancha
  const small = size < 28, step = small ? 10 : 5;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" fill="none" stroke={INK}
      strokeWidth={small ? 3 : 1.9} strokeLinejoin="miter" style={{ display: 'block', flexShrink: 0, color: 'var(--fg)', ...style }}>
      <defs>
        <pattern id={id} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={step} height={step} fill={BG} stroke="none" /><rect width={small ? 4 : 1.7} height={step} fill={INK} stroke="none" />
        </pattern>
      </defs>
      {ICONS[name](`url(#${id})`)}
    </svg>
  );
};
