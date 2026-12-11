import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { AGENT_TF } from './agentTf';

// ─── Hero: um transformer gerando texto dentro de um agente ──────────────────
// Transformer de verdade, só que minúsculo, treinado por scripts/agent_tf_train.py
// (d = 16, 2 blocos, 2 cabeças de atenção, MLP de 32, vocabulário inteiro na saída).
// O navegador roda o modelo a cada token (decodificação gulosa) e a tela mostra:
//  · em cima, o TEXTO: a pergunta, o que o modelo escreve e o que o código devolve;
//  · a ATENÇÃO: de cada cabeça saem arcos até os tokens do texto, com a espessura do
//    peso real (ao escrever o número do pedido, uma cabeça olha ~98% para o "A-1042");
//  · o FLUXO RESIDUAL: 16 linhas que atravessam os blocos; atenção e MLP somam nele;
//  · a quebra "× N": modelos de fronteira empilham perto de cem blocos;
//  · a SAÍDA: uma célula fixa por token do vocabulário; os 3 mais prováveis saem com a
//    probabilidade e o vencedor entra no texto.
// Quando o modelo escreve </call>, o código confere o argumento, roda a ferramenta e o
// resultado volta ao texto; o modelo continua até o fim.
// Canvas 2D; pausa fora da tela e com a aba oculta; "reduzir movimento" = quadro parado.

type Mat = number[][];
type Tf = {
  vocab: string[]; stop: string; prompt: string[]; tools: Record<string, string[]>;
  E: Mat; Pos: Mat; Wu: Mat; bu: number[];
  [k: string]: unknown;
};
const D = AGENT_TF.d, H = AGENT_TF.heads, DH = AGENT_TF.dh, NB = AGENT_TF.layers;
const TOPK = 3;
const SPECIAL = new Set(['<call>', '</call>', '<result>', '</result>', '<fim>', '<end>']);

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const mv = (x: number[], W: Mat) => W[0].map((_, j) => x.reduce((a, v, i) => a + v * W[i][j], 0));
const add = (a: number[], b: number[]) => a.map((v, i) => v + b[i]);

// ── uma passagem do modelo, guardando o que a tela mostra da última posição ──
type Step = {
  n: number;                           // tamanho do contexto (o token atual é o n-1)
  emb: number[];                       // token + posição
  blocks: { att: Mat; mid: number[]; mlp: number[]; out: number[] }[];   // att[cabeça][posição]
  p: number[];                         // probabilidade de cada token do vocabulário
  top: number[];
};
type ToolEv = { kind: 'tool'; i: number; t: number; sp: number; call: string; arg: string; result: string[]; ok: boolean };
type Ev = { kind: 'step'; i: number; t: number; sp: number } | ToolEv;
type Item = { tok: string; kind: 'prompt' | 'gen' | 'result'; at: number };

// linha do tempo de um token (ms, antes da escala de velocidade)
const T_BLOCK = [180, 900];            // início de cada bloco
const B_ATT = 300, B_WRITE = 330, B_MLP_IN = 360, B_MLP = 440, B_MLP_OUT = 500, B_END = 620;
const T_UNEMB = 1520, T_VOCAB = 1650, WIN_MS = 1720, APPEND_MS = 1870, STEP_MS = 2150;
const START_MS = 900, TOOL_MS = 2700, HOLD_MS = 2800, FADE_MS = 900;

const run = (tf: Tf) => {
  const ix = new Map(tf.vocab.map((t, i) => [t, i]));
  const W = (k: string) => tf[k] as Mat, b = (k: string) => tf[k] as number[];
  const forward = (toks: string[]): Step => {
    const T = toks.length;
    let X = toks.map((t, p) => add(tf.E[ix.get(t)!], tf.Pos[p]));
    const emb = X[T - 1];
    const blocks: Step['blocks'] = [];
    for (let l = 0; l < NB; l++) {
      const Q = X.map(x => mv(x, W(`Wq${l}`))), K = X.map(x => mv(x, W(`Wk${l}`))), V = X.map(x => mv(x, W(`Wv${l}`)));
      let attLast: Mat = [];
      const X1 = X.map((x, i) => {
        const O: number[] = [];
        const att: Mat = [];
        for (let h = 0; h < H; h++) {
          const s = Array.from({ length: i + 1 }, (_, t) => { let a = 0; for (let k = 0; k < DH; k++) a += Q[i][h * DH + k] * K[t][h * DH + k]; return a / Math.sqrt(DH); });
          const m = Math.max(...s), e = s.map(v => Math.exp(v - m)), z = e.reduce((a, v) => a + v, 0);
          const A = e.map(v => v / z);
          att.push(A);
          for (let k = 0; k < DH; k++) O.push(A.reduce((a, w, t) => a + w * V[t][h * DH + k], 0));
        }
        if (i === T - 1) attLast = att;
        return add(x, mv(O, W(`Wo${l}`)));
      });
      const Mh = X1.map(x => add(mv(x, W(`W1${l}`)), b(`b1${l}`)).map(v => Math.max(0, v)));
      X = X1.map((x, i) => add(add(x, mv(Mh[i], W(`W2${l}`))), b(`b2${l}`)));
      blocks.push({ att: attLast, mid: X1[T - 1], mlp: Mh[T - 1], out: X[T - 1] });
    }
    const z = add(mv(X[T - 1], tf.Wu), tf.bu);
    const m = Math.max(...z), e = z.map(v => Math.exp(v - m)), s = e.reduce((a, v) => a + v, 0);
    const p = e.map(v => v / s);
    const top = p.map((v, i) => [v, i]).sort((a, c) => c[0] - a[0]).slice(0, TOPK).map(([, i]) => i);
    return { n: T, emb, blocks, p, top };
  };
  const ctx: string[] = [...tf.prompt];
  const items: Item[] = tf.prompt.map((tok, k) => ({ tok, kind: 'prompt' as const, at: 120 + k * 150 }));
  const steps: Step[] = [], evs: Ev[] = [];
  let t = START_MS, afterTool = false;
  while (steps.length < 20) {
    const st = forward(ctx);
    const tok = tf.vocab[st.top[0]];
    const sp = afterTool ? 0.72 : 1;                           // depois da ferramenta o texto anda mais rápido
    steps.push(st);
    evs.push({ kind: 'step', i: steps.length - 1, t, sp });
    items.push({ tok, kind: 'gen', at: t + APPEND_MS * sp });
    ctx.push(tok);
    t += STEP_MS * sp;
    if (tok === '</call>') {
      // o código lê a chamada que o modelo escreveu, confere o argumento e roda a ferramenta
      const open = ctx.lastIndexOf('<call>');
      const [name, arg] = ctx.slice(open + 1, -1);
      const result = [...(tf.tools[`${name} ${arg}`] ?? ['erro'])];
      const ok = name !== 'get_order' || /^A-\d{4}$/.test(arg);
      evs.push({ kind: 'tool', i: steps.length - 1, t, sp: 1, call: name, arg, result, ok });
      ['<result>', ...result, '</result>'].forEach((tk, k) => items.push({ tok: tk, kind: 'result', at: t + TOOL_MS - 380 + k * 70 }));
      ctx.push('<result>', ...result, '</result>');
      t += TOOL_MS; afterTool = true;
    }
    if (tok === tf.stop) break;
  }
  const lastEv = evs[evs.length - 1];
  const end = lastEv.t + APPEND_MS * lastEv.sp + HOLD_MS;
  return { tf, steps, evs, items, end, cycle: end + FADE_MS };
};
const RUNS = { pt: run(AGENT_TF.tf.pt as unknown as Tf), en: run(AGENT_TF.tf.en as unknown as Tf) };

export const HeroTransformer: React.FC<{ dark: boolean; lang: Language; label: string; height?: string }> = ({ dark, lang, label, height = 'clamp(300px,52vh,480px)' }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const L = lang === 'pt' ? 0 : 1;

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
    const { tf: TF, steps: STEPS, evs: EVS, items: ITEMS, end: END_MS, cycle: CYCLE_MS } = RUNS[L === 0 ? 'pt' : 'en'];
    const V = TF.vocab.length;
    const Wt = (k: string) => TF[k] as Mat;
    const lastStep = STEPS.length - 1;

    // ── geometria (o contêiner esmaece 7% de cada borda: o desenho fica dentro) ──
    let Wd = 0, Hd = 0, narrow = false, fs = 10, fsS = 9, fsT = 11, padX = 0;
    let txtY = 0, maxLines = 2, lineH = 14, yAtt = 0, sy0 = 0, sy1 = 0, my0 = 0, my1 = 0, railY = 0;
    let x0 = 0, colW = 8, xV = 0, cw = 8, xLab = 0, barW = 40, xR = 0, guardX = 0, toolX = 0, breakX = 0, yLab = 0;
    let blk: { s: number; e: number; xa: number; xm: number; xmi: number; xmo: number }[] = [];
    const laneY = (k: number) => sy0 + ((k + 0.5) * (sy1 - sy0)) / D;
    const mlpY = (j: number) => my0 + (j / (AGENT_TF.ff - 1)) * (my1 - my0);
    const vocY = (v: number) => my0 + ((v + 0.5) * (my1 - my0)) / V;
    const slotY = (k: number) => (sy0 + sy1) / 2 + (k - 1) * Math.max(fs * 2.3, (sy1 - sy0) * 0.16);
    const layout = () => {
      narrow = Wd < 480;
      padX = Wd * 0.06;
      fs = Math.max(8.5, Math.min(11, Wd / 56)); fsS = Math.max(7.5, fs - 1.5);
      fsT = Math.max(9.5, Math.min(12.5, Wd / 48));
      lineH = fsT * 1.55; maxLines = narrow ? 3 : 2;
      txtY = Hd * 0.08 + lineH * 0.6;
      const tb = txtY + (maxLines - 1) * lineH + fsT * 0.4;
      yAtt = tb + Math.max(26, Hd * 0.1);
      sy0 = yAtt + Math.max(18, Hd * 0.06); sy1 = Hd * 0.7;
      my0 = sy0 - (sy1 - sy0) * 0.08; my1 = sy1 + (sy1 - sy0) * 0.08;
      railY = Hd * 0.935; yLab = my1 + fsS + 7;
      ctx.font = `600 ${fs}px ${MONO}`;
      barW = Math.max(18, Math.min(44, Wd * 0.06));
      const labW = ctx.measureText('search_policy').width + barW + fs * 2.6 + 22;
      cw = Math.max(6, Math.min(10, Wd * 0.013)); colW = cw;
      xV = Wd - padX - labW - cw;
      xLab = xV + cw + 18;
      x0 = padX + 12;
      const total = xV - x0;
      const xc1 = x0 + total * 0.4;
      breakX = x0 + total * 0.475;
      const mk = (s: number, e: number) => ({ s, e, xa: s + (e - s) * 0.24, xm: s + (e - s) * 0.6, xmi: s + (e - s) * 0.42, xmo: s + (e - s) * 0.8 });
      blk = [mk(x0 + colW, xc1), mk(x0 + total * 0.55, x0 + total * 0.9)];
      xR = Wd - padX + 4; guardX = Wd * 0.72; toolX = Wd * 0.45;
    };

    const resize = () => {
      const rc = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      Wd = rc.width; Hd = rc.height;
      canvas.width = Wd * dpr; canvas.height = Hd * dpr;
      canvas.style.width = `${Wd}px`; canvas.style.height = `${Hd}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
    };

    type P = { x: number; y: number };
    const cub = (a: P, c1: P, c2: P, b: P, t: number): P => {
      const u = 1 - t;
      return { x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x, y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y };
    };
    const hcurve = (xa: number, ya: number, xb: number, yb: number, g = 1) => {
      const dx = (xb - xa) * 0.5, a = { x: xa, y: ya }, c1 = { x: xa + dx, y: ya }, c2 = { x: xb - dx, y: yb }, b = { x: xb, y: yb };
      ctx.beginPath(); ctx.moveTo(xa, ya);
      if (g >= 1) ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, xb, yb);
      else for (let s = 1; s <= 10; s++) { const q = cub(a, c1, c2, b, (s / 10) * g); ctx.lineTo(q.x, q.y); }
      ctx.stroke();
    };
    // trilho do código: </call> → direita → por baixo → volta ao texto
    const railPts = (yW: number): P[] => [
      { x: xR - 8, y: yW }, { x: xR, y: yW }, { x: xR, y: railY }, { x: padX * 0.8, y: railY }, { x: padX * 0.8, y: txtY - fsT * 0.4 },
    ];
    const polyLen = (pts: P[]) => pts.slice(1).map((p, k) => Math.hypot(p.x - pts[k].x, p.y - pts[k].y));
    const polyAt = (pts: P[], d: number): P => {
      const seg = polyLen(pts);
      for (let k = 0; k < seg.length; k++) {
        if (d <= seg[k] || k === seg.length - 1) {
          const u = Math.max(0, Math.min(1, d / (seg[k] || 1)));
          return { x: pts[k].x + (pts[k + 1].x - pts[k].x) * u, y: pts[k].y + (pts[k + 1].y - pts[k].y) * u };
        }
        d -= seg[k];
      }
      return pts[pts.length - 1];
    };
    const polyPart = (pts: P[], d: number) => {
      const seg = polyLen(pts);
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let k = 0; k < seg.length; k++) {
        if (d >= seg[k]) { ctx.lineTo(pts[k + 1].x, pts[k + 1].y); d -= seg[k]; continue; }
        const u = d / (seg[k] || 1);
        ctx.lineTo(pts[k].x + (pts[k + 1].x - pts[k].x) * u, pts[k].y + (pts[k + 1].y - pts[k].y) * u);
        break;
      }
      ctx.stroke();
    };

    const neuron = (x: number, y: number, a: number, rad: number) => {
      if (a > 0.05) {
        const Rr = rad * (dark ? 4 : 2.6);
        const g = ctx.createRadialGradient(x, y, 0, x, y, Rr);
        g.addColorStop(0, POS); g.addColorStop(1, 'transparent');
        ctx.globalAlpha = a * (dark ? 0.45 : 0.16); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Rr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.fillStyle = BG; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.12 + a * 0.88; ctx.fillStyle = POS; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = (dark ? 0.45 : 0.6) + a * 0.4; ctx.strokeStyle = a > 0.35 ? POS : INK; ctx.lineWidth = dark ? 1.1 : 1;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.stroke();
    };
    const text = (s: string, x: number, y: number, fill: string, alpha: number) => {
      if (alpha <= 0) return;
      ctx.strokeStyle = BG; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.globalAlpha = Math.min(0.9, alpha * 1.5);
      ctx.strokeText(s, x, y);
      ctx.fillStyle = fill; ctx.globalAlpha = alpha; ctx.fillText(s, x, y);
    };
    // célula de um vetor: cor pelo sinal, intensidade pelo tamanho
    const cell = (x: number, y: number, w: number, h: number, v: number, sc: number, k: number) => {
      ctx.fillStyle = INK; ctx.globalAlpha = dark ? 0.06 : 0.09; ctx.fillRect(x, y, w, h);
      const m = Math.tanh(Math.abs(v) / sc) * k;
      if (m > 0.02) { ctx.fillStyle = v > 0 ? POS : NEG; ctx.globalAlpha = m; ctx.fillRect(x, y, w, h); }
    };

    const draw = (age: number) => {
      const cyc = 1 - ease((age - END_MS) / FADE_MS);
      let e = -1;
      for (let k = 0; k < EVS.length; k++) if (EVS[k].t <= age) e = k;
      const ev = e >= 0 ? EVS[e] : null;
      const si = ev ? ev.i : 0;
      const S = STEPS[si];
      const tev = ev?.kind === 'tool' ? ev : null;
      // tempo dentro do token (na escala sem velocidade); antes do 1º token tudo espera apagado
      const a = !ev ? -1e4 : tev ? STEP_MS : (age - ev.t) / ev.sp;
      const aTool = tev ? age - tev.t : -1;
      const nf = (tev ? 1 - 0.75 * ease(aTool / 500) : 1) * cyc;
      const k = (t0: number, dur = 200) => ease((a - t0) / dur) * nf;
      const sc = Math.max(1e-3, ...S.emb.map(Math.abs), ...S.blocks.flatMap(b => b.out.map(Math.abs))) * 0.45;
      const thin = dark ? 1 : 0.8;

      ctx.clearRect(0, 0, Wd, Hd);
      if (dark) {
        ctx.save(); ctx.translate(Wd / 2, Hd / 2); ctx.scale(Wd / 2, Hd / 2);
        const v = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        v.addColorStop(0, BG); v.addColorStop(0.65, BG); v.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.55; ctx.fillStyle = v; ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();
      }

      // ── texto: tokens visíveis, em linhas; guarda a posição de cada um para os arcos ──
      ctx.font = `500 ${fsT}px ${MONO}`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      const space = ctx.measureText(' ').width, maxX = Wd - padX;
      const lines: { idx: number; x: number; w: number }[][] = [[]];
      let cx = padX;
      ITEMS.forEach((it, idx) => {
        if (it.at > age) return;
        const w = ctx.measureText(it.tok).width;
        if (cx + w > maxX && lines[lines.length - 1].length) { lines.push([]); cx = padX; }
        lines[lines.length - 1].push({ idx, x: cx, w }); cx += w + space;
      });
      const shown = lines.slice(-maxLines);
      const where = new Map<number, P>();
      shown.forEach((ln, r) => {
        const y = txtY + r * lineH;
        for (const { idx, x, w } of ln) {
          const it = ITEMS[idx];
          where.set(idx, { x: x + w / 2, y: y + fsT * 0.35 });
          const kk = ease((age - it.at) / 220) * cyc;
          const sp = SPECIAL.has(it.tok);
          const fresh = 1 - ease((age - it.at) / 900);
          const cur = ev && !tev && idx === S.n - 1;                // o token que está entrando agora
          if ((it.kind === 'gen' && fresh > 0) || cur) {
            ctx.globalAlpha = (cur ? 0.12 : 0.16 * fresh) * cyc; ctx.fillStyle = POS;
            ctx.beginPath(); ctx.roundRect(x - 3, y - fsT * 0.95, w + 6, fsT * 1.35, 3); ctx.fill();
          }
          ctx.font = `${it.kind === 'gen' && !sp ? 700 : 500} ${fsT}px ${MONO}`;
          const col = sp ? SOFT : it.kind === 'gen' ? POS : it.kind === 'result' ? INK : SOFT;
          text(it.tok, x, y, col, kk * (sp ? 0.75 : 1));
          if (it.kind === 'gen' && !sp) { ctx.globalAlpha = 0.5 * kk; ctx.fillStyle = POS; ctx.fillRect(x, y + 3, w, 1); }
        }
      });
      ctx.font = `500 ${fsT}px ${MONO}`;
      if (lines.length > maxLines) text('…', padX - space * 1.6, txtY, SOFT, 0.7 * cyc);
      const lastLn = shown[shown.length - 1], tail = lastLn.length ? lastLn[lastLn.length - 1] : null;
      if (age < END_MS - HOLD_MS + 600 && Math.floor(age / 420) % 2 === 0) {
        ctx.globalAlpha = 0.8 * cyc; ctx.fillStyle = POS;
        ctx.fillRect(tail ? tail.x + tail.w + space * 0.5 : padX, txtY + (shown.length - 1) * lineH - fsT * 0.85, fsT * 0.55, fsT * 1.05);
      }
      ctx.font = `500 ${fsS}px ${MONO}`;
      text(L === 0 ? 'TEXTO' : 'TEXT', padX, txtY - lineH * 1.05, SOFT, dark ? 0.6 : 0.8);

      // ── fluxo residual: 16 linhas atravessando os blocos ──
      const vecs = [S.emb, ...S.blocks.flatMap(b => [b.mid, b.out])];   // em, b1.mid, b1.out, b2.mid, b2.out
      const segs: [number, number, number, number][] = [];               // [x de, x até, vetor, quando acende]
      blk.forEach((B, l) => {
        const t0 = T_BLOCK[l], inV = l === 0 ? 0 : 2;
        segs.push([l === 0 ? x0 + colW : blk[0].e + colW, B.xa, inV, l === 0 ? 0 : T_BLOCK[0] + B_END]);
        segs.push([B.xa, B.xmo, 1 + l * 2, t0 + B_WRITE]);
        segs.push([B.xmo, B.e, 2 + l * 2, t0 + B_MLP_OUT]);
      });
      ctx.lineWidth = 1;
      for (const [xa, xb, vi, t0] of segs) for (let d = 0; d < D; d++) {
        const v = vecs[vi][d], kk = k(t0, 180), y = laneY(d);
        ctx.strokeStyle = INK; ctx.globalAlpha = dark ? 0.07 : 0.1;
        ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xb, y); ctx.stroke();
        const m = Math.tanh(Math.abs(v) / sc) * kk;
        if (m > 0.03) {
          ctx.strokeStyle = v > 0 ? POS : NEG; ctx.globalAlpha = m * 0.7;
          ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xa + (xb - xa) * ease((a - t0) / 220), y); ctx.stroke();
        }
      }
      // quebra "× N" entre os blocos: aqui entrariam os outros blocos de um modelo grande
      ctx.strokeStyle = SOFT; ctx.globalAlpha = dark ? 0.6 : 0.75; ctx.lineWidth = 1.2;
      for (const dx of [-3, 3]) { ctx.beginPath(); ctx.moveTo(breakX + dx - 4, sy0 - 6); ctx.lineTo(breakX + dx + 4, sy1 + 6); ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.fillStyle = BG; ctx.fillRect(breakX - 1.5, sy0 - 4, 3, sy1 - sy0 + 8);
      const kBreak = k(T_BLOCK[0] + B_END, 150) * (1 - k(T_BLOCK[1], 200) * 0.6);
      if (kBreak > 0) { ctx.globalAlpha = 0.25 * kBreak; ctx.fillStyle = POS; ctx.fillRect(breakX - 8, sy0 - 6, 16, sy1 - sy0 + 12); }

      // ── colunas do vetor: entrada (token + posição), saída do bloco 1 e do último ──
      const cols: [number, number[], number][] = [[x0, S.emb, 0], [blk[0].e, S.blocks[0].out, T_BLOCK[0] + B_END], [blk[1].e, S.blocks[1].out, T_BLOCK[1] + B_END]];
      const chh = (sy1 - sy0) / D;
      for (const [x, v, t0] of cols) {
        if (!dark) { ctx.globalAlpha = 0.85; ctx.fillStyle = BG; ctx.fillRect(x - 1, sy0 - 1, colW + 2, sy1 - sy0 + 2); }
        ctx.strokeStyle = SOFT; ctx.lineWidth = 1; ctx.globalAlpha = dark ? 0.35 : 0.55; ctx.strokeRect(x - 1.5, sy0 - 1.5, colW + 3, sy1 - sy0 + 3);
        for (let d = 0; d < D; d++) cell(x, sy0 + d * chh + 0.4, colW, chh - 0.8, v[d], sc, k(t0, 160));
      }

      // ── blocos: atenção (arcos até o texto) e MLP (32 neurônios) ──
      blk.forEach((B, l) => {
        const t0 = T_BLOCK[l], bl = S.blocks[l];
        const kA = k(t0, B_ATT), kW = k(t0 + B_WRITE, 120);
        // cabeças de atenção
        for (let h = 0; h < H; h++) {
          const hx = B.xa + (h - 0.5) * Math.max(10, (B.e - B.s) * 0.12);
          // arcos: de cada token do contexto até a cabeça, espessura = peso
          bl.att[h].forEach((w, pIdx) => {
            const q = where.get(pIdx);
            if (!q || w < 0.03 || kA <= 0) return;
            const a0 = { x: q.x, y: q.y + 2 }, b0 = { x: hx, y: yAtt }, c1 = { x: q.x, y: q.y + (yAtt - q.y) * 0.6 }, c2 = { x: hx, y: yAtt - (yAtt - q.y) * 0.5 };
            ctx.strokeStyle = POS; ctx.globalAlpha = Math.min(0.9, 0.12 + w * 0.85) * kA * (1 - 0.5 * kW);
            ctx.lineWidth = (0.6 + w * 3.2) * thin;
            ctx.beginPath(); ctx.moveTo(a0.x, a0.y);
            const g = ease((a - t0) / (B_ATT * 0.8));
            if (g >= 1) ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, b0.x, b0.y);
            else for (let s = 1; s <= 12; s++) { const p = cub(a0, c1, c2, b0, (s / 12) * g); ctx.lineTo(p.x, p.y); }
            ctx.stroke();
            // partícula descendo pelos arcos mais fortes
            const tp = (a - t0 - 60) / (B_ATT * 0.9);
            if (w > 0.2 && tp > 0 && tp < 1) {
              const p = cub(a0, c1, c2, b0, tp);
              ctx.fillStyle = POS; ctx.globalAlpha = 0.3 * nf; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
              ctx.globalAlpha = 0.95 * nf; ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, Math.PI * 2); ctx.fill();
            }
          });
          // a cabeça escreve no fluxo
          ctx.strokeStyle = POS; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.15 + 0.6 * kW;
          ctx.beginPath(); ctx.moveTo(hx, yAtt); ctx.lineTo(B.xa, sy0 - 2); ctx.stroke();
          neuron(hx, yAtt, Math.max(...bl.att[h]) * kA, Math.max(3.5, Math.min(5.5, Hd / 85)));
        }
        ctx.strokeStyle = POS; ctx.globalAlpha = 0.25 + 0.5 * kW; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(B.xa, sy0 - 2); ctx.lineTo(B.xa, sy1 + 2); ctx.stroke();
        // MLP: lê o fluxo, 32 neurônios, escreve de volta
        const W1 = Wt(`W1${l}`), W2 = Wt(`W2${l}`);
        const s1 = Math.max(...W1.flat().map(Math.abs)) * 0.6, s2 = Math.max(...W2.flat().map(Math.abs)) * 0.6;
        const mmax = Math.max(1e-3, ...bl.mlp);
        const kIn = k(t0 + B_MLP_IN, 120), kN = k(t0 + B_MLP, 100), kOut = k(t0 + B_MLP_OUT, 120);
        for (let d = 0; d < D; d++) for (let j = 0; j < AGENT_TF.ff; j++) {
          const w = W1[d][j], mag = Math.min(1, Math.abs(w) / s1);
          if (mag < 0.4) continue;
          ctx.strokeStyle = w > 0 ? POS : NEG; ctx.lineWidth = (0.4 + mag * 0.5) * thin;
          ctx.globalAlpha = (dark ? 0.04 : 0.06) + mag * 0.12 * kIn * (0.2 + bl.mlp[j] / mmax);
          hcurve(B.xmi, laneY(d), B.xm, mlpY(j));
        }
        for (let j = 0; j < AGENT_TF.ff; j++) {
          if (bl.mlp[j] <= 0) continue;
          for (let d = 0; d < D; d++) {
            const w = W2[j][d], mag = Math.min(1, Math.abs(w) / s2);
            if (mag < 0.4) continue;
            ctx.strokeStyle = w > 0 ? POS : NEG; ctx.lineWidth = (0.4 + mag * 0.9) * thin;
            ctx.globalAlpha = mag * 0.4 * kOut * (bl.mlp[j] / mmax);
            hcurve(B.xm, mlpY(j), B.xmo, laneY(d), ease((a - t0 - B_MLP_OUT) / 160));
          }
        }
        ctx.strokeStyle = POS; ctx.globalAlpha = 0.2 + 0.5 * kOut; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(B.xmo, sy0 - 2); ctx.lineTo(B.xmo, sy1 + 2); ctx.stroke();
        const rM = Math.max(1.8, Math.min(3.2, (my1 - my0) / AGENT_TF.ff / 2.6));
        for (let j = 0; j < AGENT_TF.ff; j++) neuron(B.xm, mlpY(j), (bl.mlp[j] / mmax) * kN, rM);
        // rótulos do bloco
        ctx.font = `600 ${fsS}px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        text(`${L === 0 ? 'BLOCO' : 'BLOCK'} ${l === 0 ? 1 : 'N'}`, (B.s + B.e) / 2, yLab, INK, (dark ? 0.55 : 0.75) + 0.3 * k(t0, 200));
        if (!narrow) {
          ctx.font = `400 ${fsS}px ${MONO}`;
          text(L === 0 ? 'atenção' : 'attention', B.xa, yAtt - 10, SOFT, 0.75);
          text('MLP', B.xm, my0 - 6, SOFT, 0.75);
        }
      });
      ctx.font = `600 ${fsS}px ${MONO}`; ctx.textAlign = 'center';
      text('× N', breakX, yLab, INK, dark ? 0.7 : 0.85);
      if (!narrow) {
        ctx.font = `400 ${fsS}px ${MONO}`;
        text(L === 0 ? `aqui ${NB} · fronteira ~100` : `here ${NB} · frontier ~100`, breakX, yLab + fsS + 4, SOFT, 0.75);
        ctx.textAlign = 'left';
        text(L === 0 ? 'token + posição' : 'token + position', x0 - 4, yLab + fsS + 4, SOFT, 0.75);
        ctx.textAlign = 'center';
        text(`d = ${D}`, x0 + colW / 2, sy0 - 7, SOFT, 0.75);
      }

      // ── saída: uma célula fixa por token do vocabulário ──
      const kU = k(T_UNEMB, 140), kV = k(T_VOCAB, 120), kWin = k(WIN_MS, 220);
      const xc2 = blk[1].e + colW;
      for (let r = 0; r < TOPK; r++) {
        const v = S.top[r];
        for (let d = 0; d < D; d++) {
          const w = TF.Wu[d][v], c = S.blocks[1].out[d] * w;
          if (Math.abs(c) < sc * 0.25) continue;
          ctx.strokeStyle = c > 0 ? POS : NEG; ctx.lineWidth = (0.5 + Math.min(1.6, Math.abs(c) / sc)) * thin;
          ctx.globalAlpha = Math.min(0.6, Math.abs(c) / sc * 0.3) * kU * (r === 0 ? 1 : 0.5);
          hcurve(xc2, laneY(d), xV, vocY(v), ease((a - T_UNEMB) / 160));
        }
      }
      if (!dark) { ctx.globalAlpha = 0.85; ctx.fillStyle = BG; ctx.fillRect(xV - 1, my0 - 1, cw + 2, my1 - my0 + 2); }
      ctx.strokeStyle = SOFT; ctx.lineWidth = 1; ctx.globalAlpha = dark ? 0.35 : 0.55; ctx.strokeRect(xV - 1.5, my0 - 1.5, cw + 3, my1 - my0 + 3);
      const vh = (my1 - my0) / V;
      for (let v = 0; v < V; v++) {
        ctx.fillStyle = INK; ctx.globalAlpha = dark ? 0.06 : 0.09; ctx.fillRect(xV, my0 + v * vh + 0.3, cw, Math.max(0.6, vh - 0.6));
        const pv = Math.sqrt(S.p[v]) * kV;
        if (pv > 0.03) { ctx.fillStyle = v === S.top[0] ? POS : INK; ctx.globalAlpha = pv; ctx.fillRect(xV, my0 + v * vh + 0.3, cw, Math.max(0.6, vh - 0.6)); }
      }
      // os 3 mais prováveis saem da coluna, com a probabilidade
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      const rO = Math.max(4, Math.min(6.5, Hd / 66));
      const bx = xLab + rO + 8 + (ctx.font = `600 ${fs}px ${MONO}`, ctx.measureText('search_policy').width) + 8;
      const tWin = a - WIN_MS;
      for (let r = 0; r < TOPK; r++) {
        const v = S.top[r], y = slotY(r), pr = S.p[v], isWin = r === 0;
        ctx.strokeStyle = isWin ? POS : SOFT; ctx.lineWidth = 1; ctx.globalAlpha = (isWin ? 0.7 : 0.4) * kV;
        hcurve(xV + cw + 1, vocY(v), xLab - rO - 2, y, ease((a - T_VOCAB) / 160));
        if (isWin && kWin > 0) {
          const rowHh = fs * 2, xa = xLab - rO - 7, xb = Math.min(xR + 2, bx + barW + fs * 2.6);
          if (!dark) { ctx.globalAlpha = 0.9 * kWin; ctx.fillStyle = BG; ctx.beginPath(); ctx.roundRect(xa, y - rowHh / 2, xb - xa, rowHh, rowHh / 2); ctx.fill(); }
          ctx.globalAlpha = (dark ? 0.16 : 0.14) * kWin; ctx.fillStyle = POS;
          ctx.beginPath(); ctx.roundRect(xa, y - rowHh / 2, xb - xa, rowHh, rowHh / 2); ctx.fill();
          ctx.globalAlpha = (dark ? 0.55 : 0.9) * kWin; ctx.strokeStyle = POS; ctx.lineWidth = dark ? 1 : 1.3; ctx.stroke();
          for (let q = 0; q < 2; q++) {
            const ph = ((tWin + q * 550) % 1100) / 1100;
            ctx.globalAlpha = (1 - ph) * 0.7 * kWin; ctx.strokeStyle = POS; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(xLab, y, rO + 3 + ph * 14, 0, Math.PI * 2); ctx.stroke();
          }
        }
        neuron(xLab, y, isWin ? Math.max(pr * kV, kWin) : pr * kV, rO);
        const on = isWin && kWin > 0.2;
        ctx.font = `${on ? 700 : 400} ${fs}px ${MONO}`;
        ctx.globalAlpha = (on ? 0.5 + 0.5 * kWin : (dark ? 0.6 : 0.8)) * Math.max(0.2, kV);
        ctx.fillStyle = on ? POS : INK; ctx.fillText(TF.vocab[v], xLab + rO + 8, y + 0.5);
        const bh = isWin ? 3 + 2.5 * kWin : 3;
        ctx.globalAlpha = 0.12 * Math.max(0.3, kV); ctx.fillStyle = INK; ctx.fillRect(bx, y - 1.5, barW, 3);
        ctx.globalAlpha = 0.9; ctx.fillStyle = isWin ? POS : SOFT; ctx.fillRect(bx, y - bh / 2, barW * pr * kV, bh);
        if (pr >= 0.02 && kV > 0.3) {
          ctx.globalAlpha = (isWin ? 1 : 0.7) * kV; ctx.fillStyle = isWin ? POS : SOFT;
          ctx.font = `${isWin ? 700 : 400} ${fs * (isWin ? 0.85 : 0.78)}px ${MONO}`;
          ctx.fillText(`${Math.round(pr * 100)}%`, bx + barW + 5, y + 0.5);
        }
      }
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.font = `500 ${fsS}px ${MONO}`;
      const done = si === lastStep && !tev ? k(WIN_MS + 400, 400) : 0;
      text(L === 0 ? 'próximo token' : 'next token', xLab - rO, slotY(TOPK - 1) + fs * 2.3, SOFT, (dark ? 0.6 : 0.8) * (1 - done));
      if (done > 0) text(L === 0 ? 'fim da geração' : 'generation done', xLab - rO, slotY(TOPK - 1) + fs * 2.3, POS, done);
      ctx.textAlign = 'center';
      text(narrow ? `${V}` : (L === 0 ? `vocabulário ${V}` : `vocabulary ${V}`), xV + cw / 2, yLab, SOFT, 0.75);
      if (!narrow) text(L === 0 ? 'fronteira ~200 mil' : 'frontier ~200k', xV + cw / 2, yLab + fsS + 4, SOFT, 0.6);
      ctx.textAlign = 'left';

      // ── trilho do código: trava → ferramenta → resultado volta ao texto ──
      const yW = slotY(0);
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.lineJoin = 'round';
      ctx.globalAlpha = dark ? 0.12 : 0.16; ctx.setLineDash([4, 4]);
      polyPart(railPts(yW).slice(1), 1e9);
      ctx.setLineDash([]);
      const pts = railPts(yW), segL = polyLen(pts), total = segL.reduce((x, y) => x + y, 0);
      const dGuard = segL[0] + segL[1] + (xR - guardX), dTool = segL[0] + segL[1] + (xR - toolX);
      const travel = tev ? (aTool - 150) / (TOOL_MS - 600) : -1;
      const dd = Math.max(0, Math.min(1, travel)) * total;
      const kRail = travel > 0 ? cyc * (1 - ease((aTool - TOOL_MS + 250) / 250)) : 0;
      if (kRail > 0) { ctx.strokeStyle = POS; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.8 * kRail; polyPart(pts, dd); }
      const passG = kRail > 0 && dd >= dGuard ? kRail : 0, passT = kRail > 0 && dd >= dTool ? kRail : 0;
      ctx.save(); ctx.translate(guardX, railY); ctx.rotate(Math.PI / 4);
      const gs = Math.max(4, rO * 0.9);
      ctx.globalAlpha = 1; ctx.fillStyle = BG; ctx.fillRect(-gs, -gs, gs * 2, gs * 2);
      if (passG > 0) { ctx.globalAlpha = 0.85 * passG; ctx.fillStyle = INK; ctx.fillRect(-gs, -gs, gs * 2, gs * 2); }
      ctx.globalAlpha = dark ? 0.7 : 0.85; ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.setLineDash([2, 2]);
      ctx.strokeRect(-gs, -gs, gs * 2, gs * 2); ctx.setLineDash([]);
      ctx.restore();
      neuron(toolX, railY, passT, rO);
      ctx.font = `500 ${fsS}px ${MONO}`; ctx.textAlign = 'center';
      text((L === 0 ? 'trava' : 'guard') + (passG > 0.5 && tev?.ok ? ` ✓ ${tev.arg}` : ''), guardX, railY - rO - 6, INK, 0.5 + 0.5 * passG);
      text(tev && kRail > 0 ? `${tev.call}()` : (L === 0 ? 'ferramenta' : 'tool'), toolX, railY - rO - 6, tev && kRail > 0 ? POS : SOFT, 0.5 + 0.5 * Math.max(kRail, passT));
      ctx.textAlign = 'left';
      text(L === 0 ? 'código' : 'your code', padX * 0.8 + 8, railY - 6, SOFT, dark ? 0.55 : 0.75);
      if (tev && kRail > 0 && travel < 1) {
        const q = polyAt(pts, dd);
        for (let r = 0; r < 3; r++) {
          const qk = polyAt(pts, Math.max(0, dd - r * 14)), s = r === 0 ? 1 : 0.45 / r;
          ctx.fillStyle = POS;
          ctx.globalAlpha = 0.3 * s * kRail; ctx.beginPath(); ctx.arc(qk.x, qk.y, 5, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.95 * s * kRail; ctx.beginPath(); ctx.arc(qk.x, qk.y, 1.9, 0, Math.PI * 2); ctx.fill();
        }
        const lab = dd >= dTool ? tev.result.join(' ') : `${tev.call}("${tev.arg}")`;
        ctx.font = `500 ${fsS}px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const tw = ctx.measureText(lab).width + 12, th = fsS + 8;
        const cxp = Math.max(padX + tw / 2, Math.min(xR - tw / 2, q.x));
        const cyp = Math.abs(q.y - railY) < 1 ? railY + 0.5 : q.y;
        const col = dd >= dTool ? POS : SOFT;
        ctx.globalAlpha = kRail; ctx.fillStyle = BG;
        ctx.beginPath(); ctx.roundRect(cxp - tw / 2, cyp - th / 2, tw, th, th / 2); ctx.fill();
        ctx.globalAlpha = kRail * 0.8; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.stroke();
        ctx.globalAlpha = kRail; ctx.fillStyle = col; ctx.fillText(lab, cxp, cyp + 0.5);
        ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0, running = false, t0 = 0, paused = 0;
    const loop = (now: number) => { draw(Math.max(0, now - t0) % CYCLE_MS); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !still) { running = true; t0 = performance.now() - paused; raf = requestAnimationFrame(loop); } };
    const stop = () => { if (running) paused = Math.max(0, performance.now() - t0) % CYCLE_MS; running = false; cancelAnimationFrame(raf); };
    // quadro parado: o modelo escrevendo o número do pedido (a atenção copia o A-1042)
    const argEv = EVS.find(v => v.kind === 'step' && STEPS[v.i].top.length && TF.vocab[STEPS[v.i].top[0]].startsWith('A-'));
    const paintStill = () => draw(argEv ? argEv.t + (WIN_MS + 200) * argEv.sp : END_MS - 400);

    resize();
    if (still) paintStill();
    const ro = new ResizeObserver(() => { resize(); if (still) paintStill(); });
    ro.observe(host);
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop()));
    io.observe(host);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);
    return () => { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [dark, L]);

  return (
    <motion.div ref={wrap} className="hero-neural" role="img" aria-label={label}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}
      style={{ position: 'relative', width: '100%', height }}>
      <canvas ref={cv} aria-hidden="true" style={{ display: 'block' }} />
    </motion.div>
  );
};
