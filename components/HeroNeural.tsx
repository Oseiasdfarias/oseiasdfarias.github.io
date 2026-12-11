import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { DIGITS_CNN } from './digitsCnn';

// ─── Hero: uma CNN reconhecendo dígitos escritos à mão ───────────────────────
// Rede de verdade, treinada por scripts/digits_cnn_train.py (98,2% no teste):
//   8×8 → conv 3×3 ×4 → pool → conv 3×3 ×8 → pool → flatten 32 → 20 → 14 → 10
// A cada dígito do conjunto de teste:
//  · a caneta escreve o dígito na grade 8×8 (seguindo o traço, não a ordem da grade);
//  · a janela 3×3 varre a imagem e os mapas de características se preenchem;
//  · o pooling reduz cada mapa pela metade; a 2ª convolução varre os 4 mapas juntos;
//  · os 2×2×8 valores finais voam para a coluna do flatten (32 entradas);
//  · daí em diante, a parte densa: ativação = brilho, peso = cor e espessura (cobre
//    positivo, azul negativo), partículas e o caminho que levou ao número escolhido;
//  · alguns dígitos são erros reais da rede, marcados com o rótulo certo.
// Canvas 2D, sem moldura; pausa fora da tela e com a aba oculta;
// com "reduzir movimento" desenha um quadro parado.

type Net = {
  acc: number; c1: number; c2: number; hid: number; hid2: number;
  K1: number[][]; k1: number[]; K2: number[][]; k2: number[];
  W1: number[][]; b1: number[]; W2: number[][]; b2: number[]; W3: number[][]; b3: number[];
  samples: { label: number; pred: number; px: number[]; path: number[] }[];
};
const NET = DIGITS_CNN as unknown as Net;
const C1 = NET.c1, C2 = NET.c2, HID = NET.hid, HID2 = NET.hid2, NF = 4 * C2;

// linha do tempo de um dígito (ms)
const DRAW_MS = 1300;                    // a caneta escreve
const T_C1 = 1350, D_C1 = 650;           // 1ª convolução varre 8×8
const T_P1 = 2050, D_P1 = 280;           // pooling 8×8 → 4×4
const T_C2 = 2380, D_C2 = 420;           // 2ª convolução varre 4×4 (nos 4 mapas)
const T_P2 = 2850, D_P2 = 240;           // pooling 4×4 → 2×2
const T_F = 3140, D_F = 420;             // flatten
const T_H = 3600, T_H2 = 3920, T_O = 4240, T_WIN = 4560;
const SAMPLE_MS = 7700, FADE_MS = 650;

const sig = (x: number) => 1 / (1 + Math.exp(-x));
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ── forward pass real (mesmas contas do treino) ──
const conv = (inp: number[][], S: number, K: number[][], kb: number[]) => {
  const Cin = inp[0].length, out: number[][] = [];
  for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) {
    const o = kb.slice();
    for (let dr = 0; dr < 3; dr++) for (let dc = 0; dc < 3; dc++) {
      const rr = r + dr - 1, cc = c + dc - 1;
      if (rr < 0 || cc < 0 || rr >= S || cc >= S) continue;
      const v = inp[rr * S + cc], k = dr * 3 + dc;
      for (let ci = 0; ci < Cin; ci++) { if (!v[ci]) continue; const row = K[k * Cin + ci]; for (let f = 0; f < o.length; f++) o[f] += v[ci] * row[f]; }
    }
    out.push(o.map(z => Math.max(0, z)));
  }
  return out;
};
const pool = (inp: number[][], S: number) => {
  const h = S / 2, out: number[][] = [];
  for (let i = 0; i < h; i++) for (let j = 0; j < h; j++) {
    const at = (a: number, b: number) => inp[(2 * i + a) * S + 2 * j + b];
    out.push(inp[0].map((_, ch) => Math.max(at(0, 0)[ch], at(0, 1)[ch], at(1, 0)[ch], at(1, 1)[ch])));
  }
  return out;
};
// o flatten guarda posição × canal; na tela a coluna fica canal × posição (os 4 valores
// de cada mapa juntos). É só a ordem do desenho: os pesos acompanham a troca.
const disp = (di: number) => (di % 4) * C2 + Math.floor(di / 4);       // índice de tela → índice real
const W1D = Array.from({ length: NF }, (_, di) => NET.W1[disp(di)]);

type Pass = {
  x: number[]; a1: number[][]; p1: number[][]; a2: number[][]; p2: number[][];
  f: number[]; h: number[]; h2: number[]; out: number[]; win: number;
  m1: number[]; m2: number[]; mp1: number[]; mp2: number[];             // máximo de cada canal (brilho)
  relF: number[]; relH: number[]; relH2: number[];
  sparks: { l: number; i: number; j: number; t0: number; dur: number; pos: boolean; s: number }[];
};
const PASSES: Pass[] = NET.samples.map((s, si) => {
  const x = s.px.map(v => v / 16);
  const a1 = conv(x.map(v => [v]), 8, NET.K1, NET.k1), p1 = pool(a1, 8);
  const a2 = conv(p1, 4, NET.K2, NET.k2), p2 = pool(a2, 4);
  const f = Array.from({ length: NF }, (_, di) => p2[di % 4][Math.floor(di / 4)]);
  const h = NET.b1.map((b, j) => sig(f.reduce((a, v, i) => a + v * W1D[i][j], b)));
  const h2 = NET.b2.map((b, j) => sig(h.reduce((a, v, i) => a + v * NET.W2[i][j], b)));
  const z = NET.b3.map((b, j) => h2.reduce((a, v, i) => a + v * NET.W3[i][j], b));
  const mz = Math.max(...z), e = z.map(v => Math.exp(v - mz)), se = e.reduce((a, v) => a + v, 0);
  const out = e.map(v => v / se);
  const win = out.indexOf(Math.max(...out));
  const chMax = (m: number[][]) => m[0].map((_, ch) => Math.max(1e-3, ...m.map(r => r[ch])));
  // relevância: quanto cada neurônio empurrou a rede para o número escolhido
  const norm = (v: number[]) => v.map(x => x / Math.max(...v, 1e-9));
  const relH2 = norm(h2.map((a, i) => Math.max(0, a * NET.W3[i][win])));
  const relH = norm(h.map((a, i) => Math.max(0, relH2.reduce((acc, r, j) => acc + a * NET.W2[i][j] * r, 0))));
  const rF0 = f.map((a, i) => Math.max(0, relH.reduce((acc, r, j) => acc + a * W1D[i][j] * r, 0)));
  const relF = rF0.map(v => v / Math.max(...rF0, 1e-9));
  const R = rng(11 + si), sparks: Pass['sparks'] = [];
  for (let i = 0; i < NF; i++) for (let j = 0; j < HID; j++) {
    const c = f[i] * W1D[i][j];
    if (Math.abs(c) > 0.8 && R() < 0.45) sparks.push({ l: 0, i, j, t0: T_F + D_F - 80 + R() * 120, dur: 420, pos: c > 0, s: Math.min(1, Math.abs(c) / 2) });
  }
  for (let i = 0; i < HID; i++) for (let j = 0; j < HID2; j++) {
    const c = h[i] * NET.W2[i][j];
    if (c > 1.2 && R() < 0.4) sparks.push({ l: 1, i, j, t0: T_H + 120 + R() * 120, dur: 360, pos: true, s: Math.min(1, c / 3) });
  }
  for (let i = 0; i < HID2; i++) for (let j = 0; j < 10; j++) {
    const c = h2[i] * NET.W3[i][j];
    if (c > 1.0 && R() < 0.6) sparks.push({ l: 2, i, j, t0: T_H2 + 120 + R() * 120, dur: 360, pos: true, s: Math.min(1, c / 3) });
  }
  return { x, a1, p1, a2, p2, f, h, h2, out, win, m1: chMax(a1), m2: chMax(a2), mp1: chMax(p1), mp2: chMax(p2), relF, relH, relH2, sparks };
});
// onde a caneta passa perto de cada pixel (índice no traço)
const NEAR = NET.samples.map(s => Array.from({ length: 64 }, (_, i) => {
  let best = 0, bd = 1e9;
  s.path.forEach((p, j) => { const d = (Math.floor(p / 8) - Math.floor(i / 8)) ** 2 + ((p % 8) - (i % 8)) ** 2; if (d < bd - 1e-9) { bd = d; best = j; } });
  return best;
}));

// ordem dos dígitos: a cada volta os acertos se embaralham e um erro entra a cada 5
const RIGHT = NET.samples.map((s, i) => i).filter(i => NET.samples[i].label === NET.samples[i].pred);
const WRONG = NET.samples.map((s, i) => i).filter(i => NET.samples[i].label !== NET.samples[i].pred);
const loops = new Map<number, number[]>();
const seqAt = (n: number) => {
  const per = RIGHT.length + WRONG.length, L = Math.floor(n / per);
  if (!loops.has(L)) {
    const R = rng(97 + L), r = [...RIGHT];
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    if (L === 0) { const k = r.indexOf(RIGHT.find(i => NET.samples[i].label === 3) ?? r[0]); [r[0], r[k]] = [r[k], r[0]]; }   // começa por um "3" com certeza alta
    const seq: number[] = [];
    let w = L % WRONG.length;
    r.forEach((v, i) => { seq.push(v); if (i % 5 === 3 && seq.length < per) seq.push(WRONG[w++ % WRONG.length]); });
    while (seq.length < per) seq.push(WRONG[w++ % WRONG.length]);
    loops.set(L, seq);
  }
  return loops.get(L)![n % per];
};

export const HeroNeural: React.FC<{ dark: boolean; label: string; height?: string }> = ({ dark, label, height = 'clamp(300px,52vh,480px)' }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cv.current!, host = wrap.current!;
    const ctx = canvas.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = (host.closest('[data-theme-root]') as HTMLElement) ?? document.documentElement;
    const read = (n: string, f: string) => getComputedStyle(root).getPropertyValue(n).trim() || f;
    const POS = read('--accent', dark ? '#f5f4ef' : '#141413');
    const NEG = read('--c-sky', dark ? '#8b8a85' : '#87867f');
    const INK = read('--fg', dark ? '#f4f4f3' : '#111');
    const SOFT = read('--fg-soft', dark ? '#8a8a86' : '#6b6b66');
    const BG = read('--bg', dark ? '#050505' : '#f5f5f4');
    const MONO = "'JetBrains Mono', monospace";
    const pt = /dígitos/i.test(label);

    // ── geometria ──
    let Wd = 0, Hd = 0, narrow = false, fs = 10, fsS = 8;
    let gx = 0, gy = 0, cell = 10, x1 = 0, c1 = 4, g1 = 6, x2 = 0, x3 = 0, c2 = 3, g2 = 4, x4 = 0;
    let sx = 0, sy0 = 0, sh = 4, sw = 6, lxH = 0, lxH2 = 0, ox = 0;
    let yH: number[] = [], yH2: number[] = [], yO: number[] = [];
    const m1y = (k: number) => Hd / 2 - (C1 * 8 * c1 + (C1 - 1) * g1) / 2 + k * (8 * c1 + g1);
    const p1y = (k: number) => m1y(k) + 2 * c1;                      // mapa 4×4 centrado no 8×8
    const m2y = (k: number) => Hd / 2 - (C2 * 4 * c2 + (C2 - 1) * g2) / 2 + k * (4 * c2 + g2);
    const p2y = (k: number) => m2y(k) + c2;
    const layout = () => {
      narrow = Wd < 480;
      fs = Math.max(10, Math.min(14, Hd / 30)); fsS = Math.max(7.5, Math.min(10, Hd / 46));
      cell = Math.max(5, Math.min((Hd * 0.4) / 8, (Wd * 0.14) / 8));
      gx = Wd * 0.03; gy = Hd / 2 - cell * 4;
      c1 = Math.max(2.5, Math.min(cell * 0.5, (Hd * 0.78 / C1 - 8) / 8)); g1 = Math.max(4, c1 * 1.3);
      x1 = gx + cell * 8 + Wd * 0.05;
      x2 = x1 + 8 * c1 + Wd * 0.035;
      c2 = Math.max(2, Math.min(c1 * 0.9, (Hd * 0.8 / C2 - 5) / 4)); g2 = Math.max(3, c2 * 0.9);
      x3 = x2 + 4 * c1 + Wd * 0.04;
      x4 = x3 + 4 * c2 + Wd * 0.03;
      sx = x4 + 2 * c2 + Wd * 0.04; sw = Math.max(5, cell * 0.5);
      sy0 = Hd * 0.1; sh = (Hd * 0.8) / NF;
      lxH = sx + sw + Wd * 0.07;
      ox = Math.max(lxH + Wd * 0.16, Wd - Wd * 0.04 - (fs * 1.6 + fs * 3.6 + 14));
      const span = (n: number, frac: number) => Array.from({ length: n }, (_, j) => Hd / 2 - (Hd * frac) / 2 + (j / (n - 1)) * Hd * frac);
      lxH2 = (lxH + ox) / 2;
      yH = span(HID, 0.84); yH2 = span(HID2, 0.72); yO = span(10, 0.6);
    };
    const pxc = (i: number) => ({ x: gx + (i % 8) * cell + cell / 2, y: gy + Math.floor(i / 8) * cell + cell / 2 });
    const stc = (i: number) => ({ x: sx + sw, y: sy0 + i * sh + sh / 2 });

    const resize = () => {
      const rc = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      Wd = rc.width; Hd = rc.height;
      canvas.width = Wd * dpr; canvas.height = Hd * dpr;
      canvas.style.width = `${Wd}px`; canvas.style.height = `${Hd}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
    };

    const curve = (xa: number, ya: number, xb: number, yb: number, g = 1) => {
      const dx = (xb - xa) * 0.5;
      ctx.beginPath(); ctx.moveTo(xa, ya);
      if (g >= 1) ctx.bezierCurveTo(xa + dx, ya, xb - dx, yb, xb, yb);
      else for (let s = 1; s <= 12; s++) {
        const t = (s / 12) * g, u = 1 - t;
        ctx.lineTo(u * u * u * xa + 3 * u * u * t * (xa + dx) + 3 * u * t * t * (xb - dx) + t * t * t * xb, u * u * u * ya + 3 * u * u * t * ya + 3 * u * t * t * yb + t * t * t * yb);
      }
      ctx.stroke();
    };
    const onCurve = (xa: number, ya: number, xb: number, yb: number, t: number) => {
      const dx = (xb - xa) * 0.5, u = 1 - t;
      return { x: u * u * u * xa + 3 * u * u * t * (xa + dx) + 3 * u * t * t * (xb - dx) + t * t * t * xb, y: u * u * u * ya + 3 * u * u * t * ya + 3 * u * t * t * yb + t * t * t * yb };
    };
    // faixa que liga a borda de uma caixa à borda da próxima (redução de tamanho)
    const ribbon = (xa: number, ya0: number, ya1: number, xb: number, yb0: number, yb1: number, alpha: number) => {
      const mx = (xa + xb) / 2;
      ctx.globalAlpha = alpha; ctx.fillStyle = INK;
      ctx.beginPath(); ctx.moveTo(xa, ya0); ctx.bezierCurveTo(mx, ya0, mx, yb0, xb, yb0); ctx.lineTo(xb, yb1);
      ctx.bezierCurveTo(mx, yb1, mx, ya1, xa, ya1); ctx.closePath(); ctx.fill();
    };
    // um mapa de características: grade S×S, brilho = ativação do canal
    const map = (x: number, y: number, S: number, c: number, val: (i: number) => number, shown: (i: number) => number) => {
      if (!dark) { ctx.globalAlpha = 0.85; ctx.fillStyle = BG; ctx.fillRect(x - 1, y - 1, S * c + 2, S * c + 2); }
      for (let i = 0; i < S * S; i++) {
        const cx = x + (i % S) * c, cy = y + Math.floor(i / S) * c;
        ctx.fillStyle = INK; ctx.globalAlpha = dark ? 0.06 : 0.09; ctx.fillRect(cx + 0.3, cy + 0.3, c - 0.6, c - 0.6);
        const v = val(i) * shown(i);
        if (v > 0.02) { ctx.fillStyle = POS; ctx.globalAlpha = Math.min(1, v); ctx.fillRect(cx + 0.3, cy + 0.3, c - 0.6, c - 0.6); }
      }
      ctx.strokeStyle = SOFT; ctx.lineWidth = 1; ctx.globalAlpha = dark ? 0.35 : 0.55; ctx.strokeRect(x - 1, y - 1, S * c + 2, S * c + 2);
    };
    const box = (x: number, y: number, w: number, h: number, a: number) => {
      if (a <= 0) return;
      ctx.strokeStyle = POS; ctx.lineWidth = 1.4; ctx.globalAlpha = a; ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = POS; ctx.globalAlpha = a * 0.12; ctx.fillRect(x, y, w, h);
    };
    const neuron = (x: number, y: number, a: number, rad: number) => {
      if (a > 0.05) {
        const R = rad * (dark ? 4 : 2.6);
        const g = ctx.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, POS); g.addColorStop(1, 'transparent');
        ctx.globalAlpha = a * (dark ? 0.45 : 0.16); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.fillStyle = BG; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.12 + a * 0.88; ctx.fillStyle = POS; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = (dark ? 0.45 : 0.6) + a * 0.4; ctx.strokeStyle = a > 0.35 ? POS : INK; ctx.lineWidth = dark ? 1.1 : 1;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.stroke();
    };
    const text = (s: string, x: number, y: number, fill: string, alpha: number) => {
      if (alpha <= 0) return;
      ctx.strokeStyle = BG; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.globalAlpha = Math.min(0.9, alpha * 1.5);
      ctx.strokeText(s, x, y);
      ctx.fillStyle = fill; ctx.globalAlpha = alpha; ctx.fillText(s, x, y);
    };

    const draw = (t: number) => {
      const n = Math.floor(t / SAMPLE_MS), a = t - n * SAMPLE_MS;
      const si = seqAt(n), S = NET.samples[si], Pp = PASSES[si];
      const fo = 1 - ease((a - (SAMPLE_MS - FADE_MS)) / FADE_MS);            // tudo apaga no fim do dígito
      const ph = (t0: number, d: number) => Math.max(0, Math.min(1, (a - t0) / d));
      const kOn = (t0: number, d = 300) => ease((a - t0) / d) * fo;
      const boost = dark ? 1 : 1.2, thin = dark ? 1 : 0.7;
      const wrong = S.label !== S.pred;

      ctx.clearRect(0, 0, Wd, Hd);
      if (dark) {
        ctx.save(); ctx.translate(Wd / 2, Hd / 2); ctx.scale(Wd / 2, Hd / 2);
        const v = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        v.addColorStop(0, BG); v.addColorStop(0.65, BG); v.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.55; ctx.fillStyle = v; ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();
      }

      // ── faixas fixas: mostram que cada etapa fica menor (redução de dimensionalidade) ──
      const kc1 = kOn(T_C1, 200), kp1 = kOn(T_P1, 150), kc2 = kOn(T_C2, 200), kp2 = kOn(T_P2, 150), kf = kOn(T_F, 200);
      const rb = dark ? 0.035 : 0.05;
      for (let k = 0; k < C1; k++) {
        ribbon(gx + cell * 8 + 3, gy, gy + cell * 8, x1 - 2, m1y(k), m1y(k) + 8 * c1, rb + 0.05 * kc1);
        ribbon(x1 + 8 * c1 + 2, m1y(k), m1y(k) + 8 * c1, x2 - 2, p1y(k), p1y(k) + 4 * c1, rb + 0.06 * kp1);
      }
      // a 2ª convolução lê os 4 mapas ao mesmo tempo: cada mapa novo liga a todos os anteriores
      ctx.lineWidth = 0.6;
      for (let ci = 0; ci < C1; ci++) for (let f = 0; f < C2; f++) {
        let nrm = 0; for (let k = 0; k < 9; k++) nrm += Math.abs(NET.K2[k * C1 + ci][f]);
        ctx.strokeStyle = INK; ctx.globalAlpha = Math.min(0.35, (dark ? 0.03 : 0.05) + nrm * 0.02 * (0.4 + kc2));
        curve(x2 + 4 * c1 + 2, p1y(ci) + 2 * c1, x3 - 2, m2y(f) + 2 * c2);
      }
      for (let f = 0; f < C2; f++) {
        ribbon(x3 + 4 * c2 + 2, m2y(f), m2y(f) + 4 * c2, x4 - 2, p2y(f), p2y(f) + 2 * c2, rb + 0.06 * kp2);
        ribbon(x4 + 2 * c2 + 2, p2y(f), p2y(f) + 2 * c2, sx - 2, sy0 + f * 4 * sh, sy0 + (f + 1) * 4 * sh, rb + 0.06 * kf);
      }

      // ── ligações densas: flatten → oculta (retas) e oculta → saída (curvas) ──
      const kH = kOn(T_H, 380), kH2 = kOn(T_H2, 380), kO = kOn(T_O, 380), kWin = kOn(T_WIN, 380);
      const tDec = T_WIN + 250, kBackH2 = kOn(tDec, 400), kBackH = kOn(tDec + 230, 400), kBackF = kOn(tDec + 460, 450);
      const s1 = Math.max(...W1D.flat().map(Math.abs)) * 0.6;
      for (let i = 0; i < NF; i++) {
        const p = stc(i), fv = Pp.f[i] / Pp.mp2[Math.floor(i / 4)];
        for (let j = 0; j < HID; j++) {
          const w = W1D[i][j], mag = Math.min(1, Math.abs(w) / s1);
          if (mag < 0.3) continue;
          ctx.strokeStyle = w > 0 ? POS : NEG; ctx.lineWidth = (0.4 + mag * 0.6) * thin;
          ctx.globalAlpha = Math.min(1, ((dark ? 0.03 : 0.05) + mag * 0.05 + fv * mag * 0.25 * kH) * boost);
          ctx.beginPath(); ctx.moveTo(p.x, p.y);
          const g = ease((a - T_F - D_F + 100 - j * 18) / 260);
          ctx.lineTo(p.x + (lxH - p.x) * Math.max(0.0001, kf > 0 ? g : 1), p.y + (yH[j] - p.y) * Math.max(0.0001, kf > 0 ? g : 1));
          ctx.stroke();
        }
      }
      // oculta 1 → oculta 2 → saída: curvas; a parte acesa cresce quando a camada da esquerda acende
      const dense = (xa: number, ya: number[], xb: number, yb: number[], W: number[][], act: number[], kA: number, tA: number) => {
        const sc = Math.max(...W.flat().map(Math.abs)) * 0.7;
        for (let i = 0; i < ya.length; i++) for (let j = 0; j < yb.length; j++) {
          const w = W[i][j], mag = Math.min(1, Math.abs(w) / sc), on = act[i] * kA;
          if (mag < 0.2) continue;
          ctx.strokeStyle = w > 0 ? POS : NEG;
          ctx.globalAlpha = Math.min(1, ((dark ? 0.04 : 0.06) + mag * 0.07) * boost); ctx.lineWidth = (0.4 + mag * 0.6) * thin;
          curve(xa, ya[i], xb, yb[j]);
          if (on > 0.02) {
            ctx.globalAlpha = Math.min(1, on * mag * 0.4 * boost); ctx.lineWidth = (0.5 + mag * 1.4 * (0.4 + on)) * thin;
            curve(xa, ya[i], xb, yb[j], ease((a - tA - 80 - j * 16) / 300));
          }
        }
      };
      dense(lxH, yH, lxH2, yH2, NET.W2, Pp.h, kH, T_H);
      dense(lxH2, yH2, ox, yO, NET.W3, Pp.h2, kH2, T_H2);
      // caminho da decisão: as ligações positivas que levaram ao número escolhido, de trás para a frente
      if (kBackH2 > 0) {
        ctx.strokeStyle = POS;
        for (let i = 0; i < HID2; i++) {
          const r = Pp.relH2[i]; if (r < 0.25 || NET.W3[i][Pp.win] <= 0) continue;
          ctx.globalAlpha = Math.min(1, r * 0.85 * kBackH2 * boost); ctx.lineWidth = (0.8 + r * 1.8) * thin;
          curve(lxH2, yH2[i], ox, yO[Pp.win]);
        }
      }
      if (kBackH > 0) {
        ctx.strokeStyle = POS;
        for (let i = 0; i < HID; i++) for (let j = 0; j < HID2; j++) {
          const ps = Pp.relH[i] * Pp.relH2[j];
          if (ps < 0.2 || NET.W2[i][j] <= 0) continue;
          ctx.globalAlpha = Math.min(1, ps * 0.75 * kBackH * boost); ctx.lineWidth = (0.6 + ps * 1.6) * thin;
          curve(lxH, yH[i], lxH2, yH2[j]);
        }
      }
      if (kBackF > 0) {
        ctx.strokeStyle = POS;
        for (let i = 0; i < NF; i++) {
          if (Pp.relF[i] < 0.3) continue;
          const p = stc(i);
          for (let j = 0; j < HID; j++) {
            const ps = Pp.relF[i] * Pp.relH[j];
            if (ps < 0.15 || W1D[i][j] <= 0) continue;
            ctx.globalAlpha = Math.min(1, ps * 0.6 * kBackF * boost); ctx.lineWidth = (0.6 + ps * 1.4) * thin;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(lxH, yH[j]); ctx.stroke();
          }
        }
      }

      // ── entrada: a caneta escreve o dígito ──
      const path = S.path, near = NEAR[si];
      const u = smooth(a / DRAW_MS) * Math.max(1, path.length - 1);
      const kPix = (i: number) => ease((u - near[i] + 0.8) / 1.1) * fo;
      if (!dark) { ctx.globalAlpha = 0.85; ctx.fillStyle = BG; ctx.fillRect(gx - 3, gy - 3, cell * 8 + 6, cell * 8 + 6); }
      ctx.strokeStyle = SOFT; ctx.lineWidth = 1; ctx.globalAlpha = dark ? 0.35 : 0.55; ctx.strokeRect(gx - 3, gy - 3, cell * 8 + 6, cell * 8 + 6);
      for (let i = 0; i < 64; i++) {
        const p = pxc(i), v = Pp.x[i] * kPix(i);
        ctx.fillStyle = INK; ctx.globalAlpha = dark ? 0.06 : 0.1; ctx.fillRect(p.x - cell / 2 + 0.6, p.y - cell / 2 + 0.6, cell - 1.2, cell - 1.2);
        if (v > 0.02) { ctx.globalAlpha = v; ctx.fillRect(p.x - cell / 2 + 0.6, p.y - cell / 2 + 0.6, cell - 1.2, cell - 1.2); }
      }
      // ponta da caneta (Catmull-Rom entre os centros do traço) e um rastro curto
      const at = (v: number) => {
        const k = Math.max(0, Math.min(path.length - 1, Math.floor(v))), f = v - k;
        const P = (j: number) => pxc(path[Math.max(0, Math.min(path.length - 1, j))]);
        const p0 = P(k - 1), p1 = P(k), p2 = P(k + 1), p3 = P(k + 2);
        const cr = (a0: number, a1: number, a2: number, a3: number) => 0.5 * (2 * a1 + (-a0 + a2) * f + (2 * a0 - 5 * a1 + 4 * a2 - a3) * f * f + (-a0 + 3 * a1 - 3 * a2 + a3) * f * f * f);
        return { x: cr(p0.x, p1.x, p2.x, p3.x), y: cr(p0.y, p1.y, p2.y, p3.y) };
      };
      const kPen = (1 - ease((a - DRAW_MS) / 250)) * fo;
      if (kPen > 0 && a >= 0) {
        ctx.strokeStyle = POS; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, cell * 0.22);
        ctx.globalAlpha = 0.45 * kPen; ctx.beginPath();
        for (let s = 0; s <= 10; s++) { const q = at(Math.max(0, u - 1.4 + (s / 10) * 1.4)); if (s === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y); }
        ctx.stroke(); ctx.lineCap = 'butt';
        const q = at(u);
        ctx.globalAlpha = 0.25 * kPen; ctx.fillStyle = POS; ctx.beginPath(); ctx.arc(q.x, q.y, cell * 0.55, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = kPen; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(2, cell * 0.16), 0, Math.PI * 2); ctx.fill();
      }

      // ── 1ª convolução: a janela 3×3 varre a imagem; os 4 mapas se preenchem juntos ──
      const q1 = ph(T_C1, D_C1) * 64, scan1 = a >= T_C1 && a < T_C1 + D_C1;
      const shown1 = (i: number) => ease(q1 - i) * fo;
      for (let k = 0; k < C1; k++) map(x1, m1y(k), 8, c1, i => Pp.a1[i][k] / Pp.m1[k], shown1);
      if (scan1) {
        const qi = Math.min(63, Math.floor(q1)), r = Math.floor(qi / 8), c = qi % 8;
        const bx0 = gx + Math.max(0, c - 1) * cell, by0 = gy + Math.max(0, r - 1) * cell;
        const bw = (Math.min(7, c + 1) - Math.max(0, c - 1) + 1) * cell, bh = (Math.min(7, r + 1) - Math.max(0, r - 1) + 1) * cell;
        box(bx0, by0, bw, bh, 0.9 * fo);
        ctx.strokeStyle = POS; ctx.lineWidth = 0.8;
        for (let k = 0; k < C1; k++) {
          ctx.globalAlpha = 0.45 * fo; ctx.beginPath(); ctx.moveTo(bx0 + bw, by0 + bh / 2);
          ctx.lineTo(x1 + c * c1 + c1 / 2, m1y(k) + r * c1 + c1 / 2); ctx.stroke();
        }
      }
      // ── 1º pooling: cada bloco 2×2 vira um valor (o maior) ──
      const q2 = ph(T_P1, D_P1) * 16;
      for (let k = 0; k < C1; k++) map(x2, p1y(k), 4, c1, i => Pp.p1[i][k] / Pp.mp1[k], i => ease(q2 - i) * fo);
      if (a >= T_P1 && a < T_P1 + D_P1) {
        const qi = Math.min(15, Math.floor(q2)), r = Math.floor(qi / 4), c = qi % 4;
        for (let k = 0; k < C1; k++) box(x1 + 2 * c * c1, m1y(k) + 2 * r * c1, 2 * c1, 2 * c1, 0.9 * fo);
      }
      // ── 2ª convolução: a janela varre os 4 mapas juntos; saem 8 mapas 4×4 ──
      const q3 = ph(T_C2, D_C2) * 16;
      for (let f = 0; f < C2; f++) map(x3, m2y(f), 4, c2, i => Pp.a2[i][f] / Pp.m2[f], i => ease(q3 - i) * fo);
      if (a >= T_C2 && a < T_C2 + D_C2) {
        const qi = Math.min(15, Math.floor(q3)), r = Math.floor(qi / 4), c = qi % 4;
        for (let k = 0; k < C1; k++) {
          const bx0 = x2 + Math.max(0, c - 1) * c1, by0 = p1y(k) + Math.max(0, r - 1) * c1;
          box(bx0, by0, (Math.min(3, c + 1) - Math.max(0, c - 1) + 1) * c1, (Math.min(3, r + 1) - Math.max(0, r - 1) + 1) * c1, 0.85 * fo);
        }
        ctx.strokeStyle = POS; ctx.lineWidth = 0.6;
        for (let f = 0; f < C2; f++) {
          ctx.globalAlpha = 0.35 * fo; ctx.beginPath(); ctx.moveTo(x2 + 4 * c1 + 2, Hd / 2);
          ctx.lineTo(x3 + c * c2 + c2 / 2, m2y(f) + r * c2 + c2 / 2); ctx.stroke();
        }
      }
      // ── 2º pooling: 4×4 → 2×2 ──
      const q4 = ph(T_P2, D_P2) * 4;
      for (let f = 0; f < C2; f++) map(x4, p2y(f), 2, c2, i => Pp.p2[i][f] / Pp.mp2[f], i => ease(q4 - i) * fo);
      if (a >= T_P2 && a < T_P2 + D_P2) {
        const qi = Math.min(3, Math.floor(q4)), r = Math.floor(qi / 2), c = qi % 2;
        for (let f = 0; f < C2; f++) box(x3 + 2 * c * c2, m2y(f) + 2 * r * c2, 2 * c2, 2 * c2, 0.85 * fo);
      }

      // ── flatten: os 2×2×8 valores voam para a coluna de 32 entradas ──
      const pf = ph(T_F, D_F);
      const landed = (i: number) => ease((pf - (i / NF) * 0.5) / 0.5);
      if (!dark) { ctx.globalAlpha = 0.85; ctx.fillStyle = BG; ctx.fillRect(sx - 2, sy0 - 2, sw + 4, sh * NF + 4); }
      ctx.strokeStyle = SOFT; ctx.lineWidth = 1; ctx.globalAlpha = dark ? 0.35 : 0.55; ctx.strokeRect(sx - 2, sy0 - 2, sw + 4, sh * NF + 4);
      for (let i = 0; i < NF; i++) {
        const y = sy0 + i * sh, v = (Pp.f[i] / Pp.mp2[Math.floor(i / 4)]) * landed(i) * fo;
        ctx.fillStyle = INK; ctx.globalAlpha = dark ? 0.06 : 0.1; ctx.fillRect(sx, y + 0.3, sw, Math.max(0.6, sh - 0.6));
        if (v > 0.02) { ctx.fillStyle = POS; ctx.globalAlpha = Math.min(1, v); ctx.fillRect(sx, y + 0.3, sw, Math.max(0.6, sh - 0.6)); }
        const kr = Pp.relF[i] * kBackF;
        if (kr > 0.2) { ctx.strokeStyle = POS; ctx.globalAlpha = kr; ctx.lineWidth = 1.2; ctx.strokeRect(sx - 1, y, sw + 2, sh); }
        const l = landed(i);
        if (pf > 0 && l > 0 && l < 1) {
          const f = Math.floor(i / 4), pos = i % 4;
          const xa = x4 + (pos % 2) * c2 + c2 / 2, ya = p2y(f) + Math.floor(pos / 2) * c2 + c2 / 2, ya2 = y + sh / 2;
          const xx = xa + (sx + sw / 2 - xa) * l, yy = ya + (ya2 - ya) * smooth(l), sz = c2 + (sw - c2) * l;
          ctx.fillStyle = POS; ctx.globalAlpha = Math.min(1, 0.35 + v); ctx.fillRect(xx - sz / 2, yy - sz / 2, sz, Math.max(2, c2 * (1 - l) + sh * l - 0.6));
        }
      }

      // ── partículas na parte densa ──
      for (const p of Pp.sparks) {
        const tt = (a - p.t0) / p.dur;
        if (tt < 0 || tt > 1) continue;
        const q = p.l === 0 ? { x: stc(p.i).x + (lxH - stc(p.i).x) * tt, y: stc(p.i).y + (yH[p.j] - stc(p.i).y) * tt }
          : p.l === 1 ? onCurve(lxH, yH[p.i], lxH2, yH2[p.j], tt) : onCurve(lxH2, yH2[p.i], ox, yO[p.j], tt);
        ctx.fillStyle = p.pos ? POS : NEG;
        ctx.globalAlpha = 0.3 * p.s * fo; ctx.beginPath(); ctx.arc(q.x, q.y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.95 * fo; ctx.beginPath(); ctx.arc(q.x, q.y, 1.7, 0, Math.PI * 2); ctx.fill();
      }

      // ── camadas ocultas ──
      const rH = Math.max(3.2, Math.min(5.5, Hd / 80));
      for (let j = 0; j < HID; j++) {
        const av = Pp.h[j] * kH * (1 - 0.7 * kBackH) + Pp.relH[j] * kBackH;
        neuron(lxH, yH[j], Math.min(1, av), rH * (1 + 0.3 * Pp.relH[j] * kBackH));
        if (Pp.relH[j] > 0.45 && kBackH > 0) {
          ctx.globalAlpha = Pp.relH[j] * kBackH * 0.9; ctx.strokeStyle = POS; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(lxH, yH[j], rH * 1.3 + 3.5, 0, Math.PI * 2); ctx.stroke();
        }
      }
      for (let j = 0; j < HID2; j++) {
        const av = Pp.h2[j] * kH2 * (1 - 0.7 * kBackH2) + Pp.relH2[j] * kBackH2;
        neuron(lxH2, yH2[j], Math.min(1, av), rH * (1 + 0.3 * Pp.relH2[j] * kBackH2));
        if (Pp.relH2[j] > 0.45 && kBackH2 > 0) {
          ctx.globalAlpha = Pp.relH2[j] * kBackH2 * 0.9; ctx.strokeStyle = POS; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(lxH2, yH2[j], rH * 1.3 + 3.5, 0, Math.PI * 2); ctx.stroke();
        }
      }

      // ── saída: 0–9 com a probabilidade; o escolhido ganha o anel ──
      const rO = Math.max(4, Math.min(7, Hd / 62)), win = Pp.win, out = Pp.out;
      const tWin = a - T_WIN;
      const pop = kWin <= 0 ? 0 : tWin < 260 ? ease(tWin / 260) * 1.18 : 1.18 - 0.18 * ease((tWin - 260) / 220);
      const lx0 = ox + rO + 9, bx = lx0 + fs * 0.9;
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      for (let j = 0; j < 10; j++) {
        const pj = out[j], av = Math.min(1, pj * 1.4) * kO, isWin = j === win, y = yO[j];
        if (isWin && kWin > 0) {
          const rowH = fs * 1.9, xa = ox - rO - 8, xb = bx + fs * 3.6;
          if (!dark) { ctx.globalAlpha = 0.9 * kWin; ctx.fillStyle = BG; ctx.beginPath(); ctx.roundRect(xa, y - rowH / 2, xb - xa, rowH, rowH / 2); ctx.fill(); }
          ctx.globalAlpha = (dark ? 0.16 : 0.14) * kWin; ctx.fillStyle = POS;
          ctx.beginPath(); ctx.roundRect(xa, y - rowH / 2, xb - xa, rowH, rowH / 2); ctx.fill();
          ctx.globalAlpha = (dark ? 0.55 : 0.9) * kWin; ctx.strokeStyle = POS; ctx.lineWidth = dark ? 1 : 1.3; ctx.stroke();
          for (let k = 0; k < 2; k++) {
            const phs = ((tWin + k * 550) % 1100) / 1100;
            ctx.globalAlpha = (1 - phs) * 0.7 * kWin; ctx.strokeStyle = POS; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(ox, y, rO + 3 + phs * 16, 0, Math.PI * 2); ctx.stroke();
          }
        }
        neuron(ox, y, isWin ? Math.max(av, kWin) : av, isWin ? rO * (1 + 0.25 * pop) : rO);
        // erro: o número certo ganha um anel tracejado
        if (wrong && j === S.label && kWin > 0) {
          const kE = kOn(T_WIN + 500, 300);
          ctx.setLineDash([3, 3]); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.globalAlpha = kE;
          ctx.beginPath(); ctx.arc(ox, y, rO + 5, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        }
        const size = isWin ? fs * (1 + 0.55 * pop) : fs;
        ctx.globalAlpha = (dark ? 0.5 : 0.75) + (isWin ? (dark ? 0.5 : 0.25) * kWin : 0);
        ctx.fillStyle = isWin && kWin > 0.2 ? POS : INK;
        ctx.font = `${isWin && kWin > 0.2 ? 700 : 400} ${size}px ${MONO}`;
        ctx.fillText(String(j), lx0 - (size - fs) * 0.25, y + 0.5);
        if (pj >= 0.01 && kO > 0.3) {
          ctx.globalAlpha = (isWin ? 1 : 0.7) * kO; ctx.fillStyle = isWin ? POS : SOFT;
          ctx.font = `${isWin ? 700 : 400} ${isWin ? fs * (0.8 + 0.25 * kWin) : fs * 0.78}px ${MONO}`;
          ctx.fillText(`${Math.round(pj * 100)}%`, bx + 4, y + 0.5);
        }
      }

      // ── rótulos das etapas e o resultado ──
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center'; ctx.font = `400 ${fsS}px ${MONO}`;
      const la = dark ? 0.7 : 0.85;
      text('8×8', gx + cell * 4, gy - 9, SOFT, la);
      text(narrow ? 'conv' : 'conv 3×3', x1 + 4 * c1, m1y(0) - 7, SOFT, la);
      text('pool', x2 + 2 * c1, p1y(0) - 7, SOFT, la);
      text(narrow ? 'conv' : 'conv 3×3', x3 + 2 * c2, m2y(0) - 7, SOFT, la);
      if (!narrow) text('pool', x4 + c2, p2y(0) - 7, SOFT, la);
      text(narrow ? '32' : 'flatten 32', sx + sw / 2, sy0 - 7, SOFT, la);
      // rótulo do conjunto de teste e o veredito
      const kV = kOn(T_WIN + 500, 350);
      if (kV > 0) {
        ctx.textAlign = 'left'; ctx.font = `600 ${fsS + 1}px ${MONO}`;
        const msg = wrong
          ? (pt ? `rótulo ${S.label} · errou ✗` : `label ${S.label} · wrong ✗`)
          : (pt ? `rótulo ${S.label} ✓` : `label ${S.label} ✓`);
        text(msg, ox - rO, yO[9] + fs * 2.3, wrong ? INK : SOFT, kV * (wrong ? 1 : 0.85));
      }
      ctx.textAlign = 'right'; ctx.font = `400 ${fsS}px ${MONO}`;
      if (!narrow) text(pt ? `CNN · ${(NET.acc * 100).toFixed(1).replace('.', ',')}% no teste` : `CNN · ${(NET.acc * 100).toFixed(1)}% on test`, Wd * 0.92, Hd * 0.08, SOFT, la * 0.9);
      ctx.textAlign = 'left'; ctx.globalAlpha = 1;
    };

    let raf = 0, running = false, t0 = 0, paused = 0;
    const loop = (now: number) => { draw(Math.max(0, now - t0)); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !still) { running = true; t0 = performance.now() - paused; raf = requestAnimationFrame(loop); } };
    const stop = () => { if (running) paused = Math.max(0, performance.now() - t0); running = false; cancelAnimationFrame(raf); };
    // quadro parado (reduzir movimento): o primeiro dígito já reconhecido
    const paintStill = () => draw(T_WIN + 1500);

    resize();
    if (still) paintStill();
    const ro = new ResizeObserver(() => { resize(); if (still) paintStill(); });
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(host);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);
    return () => { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [dark, label]);

  return (
    <motion.div ref={wrap} className="hero-neural" role="img" aria-label={label}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}
      style={{ position: 'relative', width: '100%', height }}>
      <canvas ref={cv} aria-hidden="true" style={{ display: 'block' }} />
    </motion.div>
  );
};
