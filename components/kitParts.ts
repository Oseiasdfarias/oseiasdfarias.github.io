// ─── Peças do kit "corte técnico" (hachura) usadas nas cenas dos projetos ───────
// Versão para o site da pele B do kit dos posts: mesmas formas, traços recalibrados
// para cerca de 530 px de largura e cores do tema (claro e escuro).
// A textura diz o papel da peça; a cor (laranja) aparece só no que foi barrado ou é ameaça.

export type Pal = { bg: string; ink: string; mid: string; idle: string; faint: string; err: string; onErr: string };
export type Pt = [number, number];
export type PacketState = 'idle' | 'masked' | 'slot' | 'ok' | 'error';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progresso suave de 0 a 1 entre os instantes a e b (segundos). */
export const seg = (t: number, a: number, b: number) => { const v = clamp((t - a) / (b - a)); return v * v * (3 - 2 * v); };
/** Ponto na fração f do comprimento de uma polilinha. */
export const along = (pts: Pt[], f: number): Pt => {
  const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = len.reduce((a, b) => a + b, 0) * clamp(f);
  for (let i = 0; i < len.length; i++) {
    if (d <= len[i] && len[i] > 0) return [mix(pts[i][0], pts[i + 1][0], d / len[i]), mix(pts[i][1], pts[i + 1][1], d / len[i])];
    d -= len[i];
  }
  return pts[pts.length - 1];
};

export const makeKit = (ctx: CanvasRenderingContext2D, P: Pal) => {
  const rect = (x: number, y: number, w: number, h: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  const frame = (x: number, y: number, w: number, h: number, s: number, c: string) => {
    ctx.lineWidth = s; ctx.strokeStyle = c; ctx.strokeRect(x + s / 2, y + s / 2, w - s, h - s);
  };
  const line = (pts: Pt[], s: number, c: string) => {
    ctx.lineWidth = s; ctx.strokeStyle = c; ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  };
  const hatch = (x: number, y: number, w: number, h: number, step: number, s: number, dir: 1 | -1, c: string, off = 0) => {
    if (w <= 0 || h <= 0) return;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.lineWidth = s; ctx.strokeStyle = c; ctx.beginPath();
    for (let k = -h - step + (off % step); k < w + step; k += step) {
      if (dir > 0) { ctx.moveTo(x + k, y + h); ctx.lineTo(x + k + h, y); } else { ctx.moveTo(x + k, y); ctx.lineTo(x + k + h, y + h); }
    }
    ctx.stroke(); ctx.restore();
  };
  const text = (s: string, x: number, y: number, c = P.mid, align: CanvasTextAlign = 'left', strong = false) => {
    ctx.font = strong ? "600 10.5px 'JetBrains Mono', monospace" : "400 10px 'JetBrains Mono', monospace";
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = align; ctx.fillStyle = c; ctx.fillText(s, x, y);
  };
  /** Nome forte e, abaixo, a legenda. */
  const label = (name: string, sub: string | null, x: number, y: number, align: CanvasTextAlign = 'left', c = P.ink) => {
    text(name, x, y, c, align, true); if (sub) text(sub, x, y + 13, P.mid, align);
  };
  const fade = (a: number, draw: () => void) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; draw(); ctx.restore(); };
  const rail = (...pts: Pt[]) => { ctx.save(); ctx.setLineDash([11, 4, 2, 4]); line(pts, 1.25, P.idle); ctx.restore(); };
  const sign = (x: number, y: number, ok: boolean, k = 1) => {
    const c = ok ? P.bg : P.onErr;
    if (ok) line([[x - 7 * k, y], [x - 2 * k, y + 5 * k], [x + 7 * k, y - 6 * k]], 2.5 * k, c);
    else { line([[x - 5 * k, y - 5 * k], [x + 5 * k, y + 5 * k]], 2.5 * k, c); line([[x + 5 * k, y - 5 * k], [x - 5 * k, y + 5 * k]], 2.5 * k, c); }
  };

  /** Mensagem. `masked` = dado pessoal coberto por tarja; `slot` = vaga vazia. */
  const packet = (cx: number, cy: number, st: PacketState = 'idle', k = 1) => {
    const w = Math.round(30 * k), h = Math.round(24 * k), x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
    rect(x - 3, y - 3, w + 6, h + 6, P.bg);
    if (st === 'ok' || st === 'error') { rect(x, y, w, h, st === 'ok' ? P.ink : P.err); sign(cx, cy, st === 'ok', k); return; }
    frame(x, y, w, h, 1.75, st === 'slot' ? P.faint : P.ink);
    if (st === 'slot') return;
    rect(x + 6 * k, y + 6 * k, 15 * k, 1.75, P.ink);
    if (st === 'masked') rect(x + 6 * k, y + 10 * k, 18 * k, 5 * k, P.ink); else rect(x + 6 * k, y + 11 * k, 18 * k, 1.75, P.ink);
    rect(x + 6 * k, y + 17 * k, 11 * k, 1.75, P.ink);
  };
  const doc = (cx: number, cy: number, c = P.ink, threat = false) => {
    const w = 24, h = 30, f = 8, x = cx - w / 2, y = cy - h / 2;
    rect(x - 3, y - 3, w + 6, h + 6, P.bg);
    line([[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h], [x, y - .8]], 1.75, c);
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x + w - f, y); ctx.lineTo(x + w - f, y + f); ctx.lineTo(x + w, y + f); ctx.fill();
    rect(x + 5, y + 12, 14, 1.75, c); rect(x + 5, y + 22, 9, 1.75, c);
    if (threat) hatch(x + 5, y + 15.5, 14, 5, 3, 1.4, 1, P.err); else rect(x + 5, y + 17, 14, 1.75, c);
  };
  /** Chapa com fendas: guardrail, conferência, balanceador. */
  const plate = (cx: number, top: number, bottom: number, w: number, slits: number[], on: boolean, gap = 19) => {
    const c = on ? P.ink : P.idle; let y = top;
    [...slits, null].forEach(s => {
      const end = s === null ? bottom : s - gap;
      if (end > y) { rect(cx - w / 2, y, w, end - y, P.bg); hatch(cx - w / 2, y, w, end - y, 5, on ? 2 : 1.1, 1, c); frame(cx - w / 2, y, w, end - y, 1.75, c); }
      if (s !== null) y = s + gap;
    });
  };
  /** Modelo: casca, núcleo e a câmara onde a mensagem entra. `run` = segundos processando. */
  const model = (cx: number, cy: number, S: number, on: boolean, run: number | null) => {
    const x = cx - S / 2, y = cy - S / 2, k = Math.round(S * .13), r = S * .25, busy = run !== null;
    const c = on || busy ? P.ink : P.idle, g = S < 50 ? 4 : 6, ex = cx - Math.sqrt(r * r - g * g) + 1.5;
    rect(x, y, S, S, P.bg); hatch(x, y, S, S, 7, 1, -1, busy ? P.idle : P.faint);
    rect(x + k, y + k, S - 2 * k, S - 2 * k, P.bg);
    hatch(x + k, y + k, S - 2 * k, S - 2 * k, 5, busy ? 2 : 1, 1, busy ? P.ink : P.faint, (run ?? 0) * 14);
    frame(x + k, y + k, S - 2 * k, S - 2 * k, 1.5, c); frame(x, y, S, S, busy ? 2.5 : 1.75, c);
    ctx.fillStyle = P.bg; ctx.strokeStyle = c; ctx.lineWidth = 1.75; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rect(x - 2, cy - g, ex - x + 3, 2 * g, P.bg); rect(x - 2, cy - g - 1, ex - x + 2, 1.75, c); rect(x - 2, cy + g - .75, ex - x + 2, 1.75, c);
  };
  /** Serviço simples: caixa com hachura rala. */
  const box = (cx: number, cy: number, w: number, h: number, on: boolean, run: number | null = null) => {
    const x = cx - w / 2, y = cy - h / 2, busy = run !== null;
    rect(x, y, w, h, P.bg); hatch(x, y, w, h, busy ? 5 : 8, busy ? 2 : 1, 1, busy ? P.ink : P.faint, (run ?? 0) * 14);
    frame(x, y, w, h, busy ? 2.5 : 1.75, on || busy ? P.ink : P.idle);
  };
  /** Banco de dados: cilindro em corte. */
  const store = (cx: number, cy: number, w: number, h: number, on: boolean) => {
    const c = on ? P.ink : P.idle, x = cx - w / 2, y = cy - h / 2, e = w * .16;
    const body = () => { ctx.beginPath(); ctx.moveTo(x, y + e); ctx.lineTo(x, y + h - e); ctx.ellipse(cx, y + h - e, w / 2, e, 0, Math.PI, 0, true); ctx.lineTo(x + w, y + e); };
    ctx.save(); body(); ctx.closePath(); ctx.fillStyle = P.bg; ctx.fill(); ctx.clip(); hatch(x, y, w, h, 5, on ? 2 : 1.1, 1, c); ctx.restore();
    ctx.lineWidth = 1.75; ctx.strokeStyle = c; body(); ctx.stroke();
    ctx.fillStyle = P.bg; ctx.beginPath(); ctx.ellipse(cx, y + e, w / 2, e, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  };
  /** Sensor: o sinal medido; `amp` de 0 a 1. */
  const sensor = (cx: number, cy: number, w: number, h: number, amp: number, t: number) => {
    const x = cx - w / 2, y = cy - h / 2;
    rect(x, y, w, h, P.bg); frame(x, y, w, h, 1.75, P.ink);
    const pts: Pt[] = []; for (let i = 4; i <= w - 4; i++) pts.push([x + i, cy + Math.sin(i * .62 - t * 9) * Math.sin(i * .21 + 1) * (h / 2 - 5) * amp]);
    line(pts, 1.5, P.ink);
  };
  /** Medidor com limite; passa do limite, fica laranja. */
  const gauge = (cx: number, cy: number, w: number, h: number, v: number, limit: number) => {
    const x = cx - w / 2, y = cy - h / 2, over = v > limit, fh = Math.round((h - 6) * clamp(v)), ly = y + h - 3 - (h - 6) * limit;
    rect(x, y, w, h, P.bg); hatch(x + 3, y + h - 3 - fh, w - 6, fh, 5, over ? 3 : 1.6, 1, over ? P.err : P.ink);
    frame(x, y, w, h, 1.75, over ? P.err : P.idle); rect(x - 6, ly - .9, w + 12, 1.75, P.ink);
  };
  /** Pessoa: impressão digital. */
  const person = (cx: number, cy: number, on: boolean) => {
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, 15, 19, 0, 0, Math.PI * 2); ctx.fillStyle = P.bg; ctx.fill(); ctx.clip();
    ctx.lineWidth = 1.6; ctx.strokeStyle = on ? P.ink : P.idle; ctx.lineCap = 'round';
    ([[1.8, 5, 9], [4.8, 12, 3], [7.8, 4, 16], [10.8, 18, 8], [13.6, 9, 18]] as const).forEach(([r, a, b]) => {
      ctx.beginPath(); ctx.moveTo(cx - r, cy - 3 + a); ctx.lineTo(cx - r, cy - 3); ctx.arc(cx, cy - 3, r, Math.PI, 0); ctx.lineTo(cx + r, cy - 3 + b); ctx.stroke();
    });
    ([[-10.8, 21], [-4.8, 16], [4.8, 9], [7.8, 21], [-7.8, 9], [1.8, 15]] as const).forEach(([d, y0]) => {
      ctx.beginPath(); ctx.moveTo(cx + d, cy - 3 + y0); ctx.lineTo(cx + d, cy + 21); ctx.stroke();
    });
    ctx.restore();
  };
  /** Cartão de compra. */
  const card = (cx: number, cy: number, st: PacketState = 'idle', k = 1) => {
    if (st !== 'idle') return packet(cx, cy, st, k);
    const w = 30 * k, h = 22 * k, x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
    rect(x - 3, y - 3, w + 6, h + 6, P.bg); frame(x, y, w, h, 1.75, P.ink); rect(x, y + 5 * k, w, 4 * k, P.ink); rect(x + 5 * k, y + 14 * k, 9 * k, 1.75, P.ink);
  };
  return { P, rect, frame, line, hatch, text, label, fade, rail, packet, doc, plate, model, box, store, sensor, gauge, person, card };
};
export type Kit = ReturnType<typeof makeKit>;
