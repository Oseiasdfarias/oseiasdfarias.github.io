import { Kit, Pt, along, clamp, mix, seg } from './kitParts';

// ─── Cenas animadas dos cards de projeto ────────────────────────────────────────
// Cada cena é função pura do tempo t (s) numa área de W × SCENE_H, com W perto de 530
// no desktop. `small` (celular) usa rótulos curtos e esconde legendas e etiquetas.
// Os rótulos ficam legíveis o tempo todo; só as peças mudam de estado.

export const SCENE_H = 208;
type Args = { W: number; t: number; small: boolean; pt: boolean };
export type Scene = { period: number; still: number; aria: [string, string]; draw: (k: Kit, a: Args) => void };

// fim do ciclo: as mensagens somem e os estados voltam ao repouso
export const ending = (t: number, period: number) => { const a = 1 - seg(t, period - .5, period - .05); return { a, live: a > .5 }; };

const secure: Scene = {
  period: 9.5, still: 7,
  aria: [
    'Fluxo animado: a pergunta com CPF passa pela fenda do guardrail e chega ao LLM só com o pseudônimo; o documento com injeção de prompt é barrado pela chapa, antes do modelo.',
    'Animated flow: a question with a CPF goes through the slit in the guardrail and reaches the LLM with only the pseudonym; the document with a prompt injection is blocked by the plate, before the model.',
  ],
  draw(k, { W, t, small, pt }) {
    const { P } = k, Y1 = 82, Y2 = 156, X0 = small ? 25 : 33, XG = Math.round(W * (small ? .37 : .36)), PW = small ? 14 : 18;
    const S = small ? 60 : 92, XM = Math.round(W * (small ? .625 : .655)), XO = W - X0, stop = XG - PW / 2 - 17;
    const { a, live } = ending(t, this.period), hit = t >= 2 && live, slit = t > 1.35 && t < 2.1;
    const x = t < 1.8 ? mix(X0, XG, seg(t, .3, 1.5)) : mix(XG, XM, seg(t, 1.8, 2.7)), masked = t > 1.65;

    k.rail([X0 + 20, Y1], [XM - S / 2 - 5, Y1]); k.rail([XM + S / 2 + 5, Y1], [XO - 20, Y1]); k.rail([X0 + 20, Y2], [stop - 19, Y2]);
    k.packet(X0, Y1, t < .3 || !live ? 'idle' : 'slot'); k.packet(XO, Y1, 'slot');
    if (t > 4.1) k.fade(a, () => k.packet(mix(XM, XO, seg(t, 4.1, 5)), Y1, t >= 5 ? 'ok' : 'idle'));
    k.plate(XG, 37, 182, PW, [Y1], hit || slit);
    k.model(XM, Y1, S, t > 4.1 && live, t > 2.65 && t < 4.1 ? t - 2.65 : null);
    if (t >= .3 && t < 4.1) {
      k.packet(x, Y1, masked ? 'masked' : 'idle');
      if (t < 2.75 && Math.abs(x - XG) > (small ? 48 : 44) && !(small && masked)) k.text(masked ? '<CPF_1>' : 'CPF 529.982…', Math.max(x, 46), Y1 - 20, P.ink, 'center', true);
    }
    if (t >= .9) k.fade(a, () => k.packet(mix(X0, stop, seg(t, .9, 2)), Y2, t >= 2 ? 'error' : 'idle'));
    k.doc(X0, Y2, P.ink, true);

    k.label(pt ? 'PERGUNTA' : 'QUESTION', small ? null : pt ? 'com CPF' : 'with a CPF', X0 - 15, Y1 + 28);
    k.label(small ? 'DOC' : pt ? 'DOCUMENTO' : 'DOCUMENT', small ? null : pt ? 'injeção de prompt' : 'prompt injection', X0 - 15, Y2 + 32);
    k.label('GUARDRAIL', small ? null : pt ? 'PII → pseudônimo' : 'PII → pseudonym', XG, small ? 28 : 17, 'center');
    k.label('LLM', pt ? 'vê só <CPF_1>' : 'sees only <CPF_1>', XM, Y1 + S / 2 + 16, 'center');
    k.label(pt ? 'RESPOSTA' : 'ANSWER', small ? null : pt ? '9 ameaças testadas' : '9 threats tested', XO + 15, Y1 + 28, 'right');
    k.label(pt ? 'BLOQUEADO' : 'BLOCKED', pt ? 'antes do modelo' : 'before the model', XG + PW / 2 + 10, Y2 + 17, 'left', hit ? P.err : P.mid);
  },
};

const rastro: Scene = {
  period: 11, still: 9,
  aria: [
    'Fluxo animado: a reclamação chega ao agente LangGraph, que consulta CRM, ERP e as notas de manutenção; cada fato citado é conferido e uma pessoa aprova o relatório. Em 40 casos, o agente acertou 33 e um pipeline fixo, 39.',
    'Animated flow: the complaint reaches the LangGraph agent, which queries CRM, ERP and maintenance notes; every cited fact is checked and a person approves the report. On 40 cases the agent got 33 right and a fixed pipeline 39.',
  ],
  draw(k, { W, t, small, pt }) {
    const { P } = k, Y = 100, YA = 50, YB = 154, X0 = small ? 25 : 33, XA = Math.round(W * (small ? .3 : .26)), S = small ? 46 : 64;
    const XS = Math.round(W * (small ? .48 : .45)), XC = Math.round(W * .75), XH = W - X0;
    const { a, live } = ending(t, this.period);
    const up: Pt[] = [[XA, Y], [XA, YA], [XS, YA]], down: Pt[] = [[XA, Y], [XA, YB], [XS, YB]];
    // consulta vai vazia e volta com o registro
    const trip = (path: Pt[], t0: number) => {
      if (t < t0 || t > t0 + 1.5) return;
      const f = t < t0 + .6 ? seg(t, t0, t0 + .6) : 1 - seg(t, t0 + .9, t0 + 1.5), [x, y] = along(path, f);
      k.packet(x, y, t < t0 + .75 ? 'slot' : 'idle', .62);
    };
    k.rail([X0 + 20, Y], [XA - S / 2 - 5, Y]); k.rail([XA + S / 2 + 5, Y], [XH - 21, Y]);
    k.rail([XA, Y - S / 2 - 4], [XA, YA], [XS - 18, YA]); k.rail([XA, Y + S / 2 + 4], [XA, YB], [XS - 18, YB]);
    k.packet(X0, Y, t < .3 || !live ? 'idle' : 'slot');
    trip(up, 1.6); trip(down, 3.3);
    if (t > 5.2 && t < 8.1) {
      const x = t < 6.8 ? mix(XA, XC, seg(t, 5.2, 6.2)) : mix(XC, XH, seg(t, 6.8, 7.7));
      if (t < 7.6) k.packet(x, Y, t > 6.5 ? 'ok' : 'idle');
    }
    k.plate(XC, Y - 44, Y + 44, small ? 14 : 18, [Y], t > 6 && live);
    if (t > 5.2 && t >= 6.1 && t < 6.9) k.packet(XC, Y, t > 6.5 ? 'ok' : 'idle');
    const seenA = t > 2.2 && live, seenB = t > 3.9 && live;
    k.store(XS, YA, 26, 32, seenA); k.doc(XS, YB, seenB ? P.ink : P.idle);
    k.model(XA, Y, S, t > 1.2 && live, t > 1.2 && t < 5.2 ? t - 1.2 : null);
    if (t >= .3 && t < 1.7) k.packet(mix(X0, XA, seg(t, .3, 1.2)), Y, 'idle', t > .9 ? mix(1, small ? .62 : .8, seg(t, .9, 1.2)) : 1);
    k.person(XH, Y, t > 7.6 && live);
    if (t > 7.9) k.fade(a, () => k.packet(XH + 6, Y - 25, 'ok', .62));

    k.label(small ? (pt ? 'QUEIXA' : 'CLAIM') : pt ? 'RECLAMAÇÃO' : 'COMPLAINT', small ? null : pt ? 'lote 4471' : 'batch 4471', X0 - 15, Y + 28);
    k.label(small ? (pt ? 'AGENTE' : 'AGENT') : pt ? 'AGENTE · LANGGRAPH' : 'AGENT · LANGGRAPH', small ? null : pt ? 'agente 33/40 · fixo 39/40' : 'agent 33/40 · fixed 39/40', XA, small ? 28 : 17, 'center');
    k.label('CRM · ERP', small ? null : pt ? 'entrega → lote' : 'delivery → batch', XS + 21, small ? YA + 4 : YA - 2);
    k.label(small ? (pt ? 'MANUT.' : 'MAINT.') : pt ? 'MANUTENÇÃO' : 'MAINTENANCE', small ? null : pt ? 'notas da semana' : "week's notes", XS + 21, small ? YB + 14 : YB + 2);
    k.label(small ? (pt ? 'FATOS' : 'FACTS') : pt ? 'CITAÇÕES' : 'CITATIONS', small ? null : pt ? 'fato a fato' : 'fact by fact', XC, small ? Y + 57 : Y + 60, 'center');
    k.label(pt ? 'HUMANO' : 'HUMAN', small ? null : pt ? 'aprova o laudo' : 'signs off', XH + 15, Y + 34, 'right');
  },
};

const vibration: Scene = {
  period: 9.5, still: 7.5,
  aria: [
    'Fluxo animado: as leituras do sensor passam pelo nginx, que manda cada uma para uma das três réplicas da API, com modelos no S3; o estado fica no Redis e o alerta dispara quando z passa de 3,5.',
    'Animated flow: sensor readings go through nginx, which sends each one to one of three API replicas with models in S3; state lives in Redis and the alert fires when z goes above 3.5.',
  ],
  draw(k, { W, t, small, pt }) {
    const { P } = k, Y = 100, LY = [48, 100, 152], X0 = small ? 27 : 41, XN = Math.round(W * (small ? .31 : .27)), PW = small ? 14 : 18;
    const S = small ? 26 : 34, XR = Math.round(W * (small ? .48 : .47)), XB = Math.round(W * (small ? .6 : .6)), XD = Math.round(W * .735), XG = W - (small ? 22 : 32);
    const { a, live } = ending(t, this.period), T0 = [.3, 1.2, 2.1], Z = [.17, .22, .82];   // a terceira leitura é a anômala
    k.rail([X0 + (small ? 20 : 28), Y], [XN - 5, Y]);
    LY.forEach(y => { k.rail([XN + PW / 2 + 5, y], [XR - S / 2 - 5, y]); k.rail([XR + S / 2 + 5, y], [XB, y], [XB, Y]); });
    k.rail([XB, Y], [XD - 20, Y]); k.rail([XD + 19, Y], [XG - 15, Y]);
    // cada leitura: sensor → fenda livre → réplica → barramento → Redis → medidor
    let level = 0;
    const cur = T0.map((t0, i) => {
      const u = t - t0, y = LY[i];
      const pos = u < 0 ? null
        : u < 1 ? along([[X0, Y], [XN - PW / 2 - 13, Y], [XN - PW / 2 - 13, y], [XN, y]], seg(u, 0, 1))
        : u < 1.6 ? along([[XN, y], [XR, y]], seg(u, 1, 1.6))
        : u < 2.4 ? null
        : u < 3.3 ? along([[XR, y], [XB, y], [XB, Y], [XD, Y]], seg(u, 2.4, 3.3)) : null;
      level = mix(level, Z[i], seg(u, 3.5, 4.1));
      return { u, y, pos: pos as Pt | null };
    });
    const at = (i: number, a0: number, b0: number) => cur[i].u >= a0 && cur[i].u < b0;
    cur.forEach(c => { if (c.pos && c.u >= 2.4) k.packet(c.pos[0], c.pos[1], 'idle', .62); });
    k.plate(XN, 24, 176, PW, LY, cur.some(c => c.u > .7 && c.u < 1.3), 12);
    LY.forEach((y, i) => k.model(XR, y, S, cur[i].u > 1.6 && live, at(i, 1.6, 2.4) ? cur[i].u - 1.6 : null));
    cur.forEach(c => { if (c.pos && c.u < 1.45) k.packet(c.pos[0], c.pos[1], 'idle', .62); });
    k.store(XD, Y, small ? 26 : 32, small ? 34 : 40, cur[0].u > 3.2 && live);
    k.sensor(X0, Y, small ? 34 : 50, 34, (t < 1.7 ? .32 : mix(.32, 1, seg(t, 1.7, 2.1))) * mix(.32, 1, a), t);
    k.gauge(XG, Y, small ? 16 : 20, 76, level * a, .7);
    if (!small && t > 2 && t < 3.6) k.text(pt ? '7,8 mm/s' : '7.8 mm/s', X0, Y - 25, P.ink, 'center', true);
    if (level > .7) k.fade(a, () => k.text(pt ? 'z = 4,1' : 'z = 4.1', XG + (small ? 8 : 14), Y - 46, P.err, 'right', true));

    k.label(small ? 'SENSOR' : 'SENSOR 07', small ? null : pt ? 'velocidade RMS' : 'RMS velocity', small ? X0 - 17 : X0 - 25, Y + 33);
    k.label('NGINX', null, XN, 15, 'center'); if (!small) k.text(pt ? 'balanceia' : 'load balancer', XN, 192, P.mid, 'center');
    k.label('API × 3', null, XR, 15, 'center'); if (!small) k.text(pt ? 'modelos no S3' : 'models in S3', XR, 192, P.mid, 'center');
    k.label('REDIS', small ? null : pt ? 'estado do alerta' : 'alert state', XD, Y + 37, 'center');
    k.label(pt ? 'ALERTA' : 'ALERT', small ? null : pt ? 'z > 3,5 · escala' : 'z > 3.5 · escalates', small ? XG + 14 : XG + 17, Y + (small ? 54 : 66), 'right', level > .7 && live ? P.err : P.ink);
  },
};

const fraud: Scene = {
  period: 11.5, still: 9.6,
  aria: [
    'Fluxo animado: cada transação recebe um score em 22 ms e segue para aprovar, revisar ou bloquear; os rótulos da revisão e dos bloqueios alimentam o retreino, que passa por um gate no MLflow.',
    'Animated flow: each transaction is scored in 22 ms and goes to approve, review or block; labels from review and blocks feed the retraining, which passes an MLflow gate.',
  ],
  draw(k, { W, t, small, pt }) {
    const { P } = k, Y = 100, LY = [44, 100, 156], X0 = small ? 25 : 33, XM = Math.round(W * (small ? .31 : .28)), S = small ? 50 : 76;
    const XB = Math.round(W * (small ? .45 : .415)), XQ = Math.round(W * (small ? .54 : .53)), gap = small ? 20 : 27, q = small ? .56 : .72;
    const XJ = Math.round(W * (small ? .775 : .79)), XT = W - (small ? 25 : 36), TS = small ? 32 : 46;
    const { a, live } = ending(t, this.period), T0 = [.3, 1.7, 3.1], LANE = [0, 2, 1], LEARN = 5.8;
    const out = (lane: number): Pt[] => [[XM, Y], [XB, Y], [XB, LY[lane]], [XQ, LY[lane]]];
    k.rail([X0 + 20, Y], [XM - S / 2 - 5, Y]); k.rail([XM + S / 2 + 4, Y], [XQ - 16, Y]);
    k.rail([XB, Y], [XB, LY[0]], [XQ - 16, LY[0]]); k.rail([XB, Y], [XB, LY[2]], [XQ - 16, LY[2]]);
    k.rail([XQ + 2 * gap + 14, Y], [XT - TS / 2 - 5, Y]); k.rail([XQ + 16, LY[2]], [XJ, LY[2]], [XJ, Y]);
    k.packet(XQ, LY[0], 'slot', q); k.packet(XQ, LY[2], 'slot', q); [0, 1, 2].forEach(i => k.packet(XQ + i * gap, Y, 'slot', q));
    // rótulos dos casos revisados e bloqueados voltam para o treino
    ([[1, [[XQ, Y], [XT, Y]]], [2, [[XQ, LY[2]], [XJ, LY[2]], [XJ, Y], [XT, Y]]]] as [number, Pt[]][]).forEach(([lane, path], i) => {
      const u = t - LEARN - i * .5; if (u < 0 || u > 1.2) return;
      const [x, y] = along(path, seg(u, 0, 1.2)); k.packet(x, y, 'idle', small ? .5 : .62);
      if (!small && lane === 1 && u > .45 && u < 1.05) k.text(pt ? 'rótulos' : 'labels', x, y - 14, P.ink, 'center', true);
    });
    T0.forEach((t0, i) => {                                       // depois do score: pista e destino
      const u = t - t0, lane = LANE[i]; if (u < 1.4) return;
      const [x, y] = along(out(lane), seg(u, 1.4, 2.2)), there = u >= 2.2;
      k.fade(a, () => k.card(x, y, there && lane === 0 ? 'ok' : there && lane === 2 ? 'error' : 'idle', q));
    });
    const busy = T0.findIndex(t0 => t - t0 >= .8 && t - t0 < 1.4);
    k.model(XM, Y, S, t > 1.1 && live, busy >= 0 ? t - T0[busy] : null);
    T0.forEach((t0, i) => {
      const u = t - t0; if (u < 0 || u >= 1.4) return;
      const x = mix(X0, XM, seg(u, 0, .8)); k.card(x, Y, 'idle', mix(1, small ? .56 : .8, seg(u, .4, .8)));
      if (!small && i === 1 && u < .7) k.text(pt ? 'R$ 2.340' : 'R$ 2,340', Math.max(x, 45), Y - 19, P.ink, 'center', true);
    });
    k.card(X0, Y, t >= T0[0] && live ? 'slot' : 'idle');
    T0.forEach((t0, i) => { const u = t - t0; if (i > 0 && u > -.35 && u < 0) k.card(X0, Y); else if (u >= 0 && u < .35) k.card(mix(X0, XM, seg(u, 0, .8)), Y); });
    k.box(XT, Y, TS, TS, t > LEARN + 1.1 && live, t > LEARN + 1.1 && t < LEARN + 3 ? t - LEARN : null);
    if (t > LEARN + 3) k.fade(a, () => k.packet(XT + TS / 2 - 3, Y - TS / 2, 'ok', .62));

    const lx = XQ - 15 * q;
    k.label(small ? (pt ? 'COMPRA' : 'TX') : pt ? 'TRANSAÇÃO' : 'TRANSACTION', small ? null : pt ? 'cartão' : 'card', X0 - 15, Y + 28);
    k.label('SCORE', small ? null : '22 ms p95', XM, Y + S / 2 + 16, 'center');
    k.text(pt ? 'APROVAR' : 'APPROVE', lx, LY[0] - 15, P.ink, 'left', true);
    k.text(pt ? 'REVISAR' : 'REVIEW', lx, LY[1] - 15, P.ink, 'left', true);
    if (!small) k.text(pt ? 'fila do analista' : 'analyst queue', lx, LY[1] + 22);
    k.text(pt ? 'BLOQUEAR' : 'BLOCK', lx, LY[2] + 24, clamp(t - T0[1] - 2.2) > 0 && live ? P.err : P.ink, 'left', true);
    k.label(pt ? 'RETREINO' : 'RETRAIN', small ? null : pt ? 'gate no MLflow' : 'MLflow gate', XT + TS / 2, Y + TS / 2 + 16, 'right');
  },
};

export const PROJECT_SCENES: Record<string, Scene> = {
  'secure-agentic-supply-chain': secure,
  rastro,
  'vibration-anomaly': vibration,
  'fraud-detection': fraud,
};
