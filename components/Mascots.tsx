import React, { useEffect, useRef } from 'react';

// Mascotes do otensor (identidade das redes de vídeo) vivendo dentro da caixa: o título e os ícones
// são objetos do mundo deles. O otensor cai no título, desce para o piso e bate a cabeça nos ícones;
// o programador trabalha no canto; os outros entram em rodízio. Decorativo, por cima do conteúdo e
// sem receber cliques. Só roda na tela; com "reduzir movimento", ficam parados.
// As folhas vêm do projeto do canal, juntas em public/assets/otensor/mascotes.webp.

type Sheet = number[]; // y na imagem, colunas, quadros, largura, altura, âncora x, âncora y (pés)
const CAST: Record<string, Record<string, Sheet>> = {
  otensor: { walk: [0, 8, 8, 46, 36, 27, 30], land: [36, 8, 8, 57, 34, 35, 28], idle: [70, 20, 20, 45, 33, 26, 28], cheer: [103, 16, 16, 51, 46, 28, 40] },
  programador: { idle: [149, 20, 20, 51, 39, 26, 30], cheer: [188, 16, 16, 58, 52, 28, 40], act: [240, 8, 8, 50, 39, 25, 30] },
  guarda: { walk: [279, 8, 8, 50, 43, 27, 36], idle: [322, 20, 20, 50, 40, 26, 33], cheer: [362, 16, 16, 52, 53, 28, 46], act: [415, 7, 26, 146, 45, 64, 37] },
  construtora: { walk: [595, 8, 8, 54, 44, 33, 38], idle: [639, 20, 20, 50, 41, 26, 35], cheer: [680, 16, 16, 57, 55, 28, 49], act: [735, 11, 24, 87, 52, 37, 44] },
  contador: { walk: [891, 8, 8, 49, 38, 27, 30], idle: [929, 20, 20, 45, 35, 26, 28], cheer: [964, 16, 16, 53, 48, 30, 40], act: [1012, 10, 10, 51, 39, 26, 32] },
  tradutor: { walk: [1051, 8, 8, 46, 36, 27, 30], idle: [1087, 20, 20, 45, 34, 26, 28], cheer: [1121, 16, 16, 51, 45, 28, 39], act: [1166, 14, 14, 48, 36, 22, 29] },
};
const VISITORS = ['guarda', 'construtora', 'contador', 'tradutor'];

// quanto vale na tela cada pixel do desenho: acompanha a largura da caixa (1,2 no celular, 1,5 no desktop)
const scaleFor = (width: number) => Math.min(1.7, Math.max(1.15, 0.78 + width * 0.00127));
const SHARP = 3;            // o canvas é desenhado maior e reduzido pelo navegador, para o pixel sair uniforme
const FPS = 12, STEP = 3.5; // o passo acompanha o chão: 3,5 pixels por quadro
const HEAD = 29;            // altura do otensor, para a cabeça tocar o ícone no salto
const HAMMER = 10;          // quadro em que o martelo da construtora bate

type Actor = { who: string; sheet: string; frame: number; x: number; y: number; flip: boolean; on: boolean };
type Play = Generator<void, void, void>;
const newActor = (who: string): Actor => ({ who, sheet: 'idle', frame: 0, x: 0, y: 0, flip: false, on: false });

export const Mascots: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, box = cv?.closest<HTMLElement>('.ch-video'), ctx = cv?.getContext('2d');
    if (!cv || !box || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const img = new Image();
    const title = box.querySelector<HTMLElement>('h3')!;
    const icons = () => [...box.querySelectorAll<HTMLElement>('.ch-icon')];

    let px = 1.5, W = 0, H = 0; // escala e tamanho da caixa em pixels do desenho

    // ── medidas dos elementos da página, em pixels do desenho ──
    const rect = (el: Element) => {
      const b = box.getBoundingClientRect(), r = el.getClientRects()[0];
      return { l: (r.left - b.left) / px, r: (r.right - b.left) / px, t: (r.top - b.top) / px, b: (r.bottom - b.top) / px };
    };
    const floor = () => H - 6;
    const band = () => rect(title.firstElementChild!);

    // ── reações dos elementos ──
    const nudge = (el: HTMLElement, dy: number, delay = 0) => el.animate(
      [{ transform: 'none' }, { transform: `translateY(${dy}px)` }, { transform: `translateY(${-dy / 4}px)` }, { transform: 'none' }],
      { duration: 380, delay, easing: 'ease-out' });
    let hearts: { x: number; y: number; age: number }[] = [];
    const heart = (el: Element) => { const r = rect(el); hearts.push({ x: (r.l + r.r) / 2, y: r.t - 2, age: 0 }); };

    // ── ações: cada passo do gerador é um quadro ──
    function* play(a: Actor, sheet: string, times = 1, each?: (f: number) => void): Play {
      const n = CAST[a.who][sheet][2];
      for (let f = 0; f < n * times; f++) { a.sheet = sheet; a.frame = f; each?.(f % n); yield; }
    }
    function* wait(a: Actor, ticks: number): Play { for (let f = 0; f < ticks; f++) { a.sheet = 'idle'; a.frame = f; yield; } }
    function* walk(a: Actor, to: number): Play {
      a.flip = to < a.x; a.sheet = 'walk';
      while (Math.abs(to - a.x) > STEP) { a.x += a.flip ? -STEP : STEP; a.frame++; yield; }
      a.x = to;
    }
    function* fall(a: Actor, to: number, dx = 0): Play {
      a.sheet = 'land'; a.frame = 0;
      for (let v = 2; a.y < to; v += 2.4) { a.y = Math.min(to, a.y + v); a.x += dx; yield; }
    }
    function* headbutt(a: Actor, target: HTMLElement, chain: HTMLElement[]): Play {
      const up = Math.max(6, floor() - rect(target).b - HEAD), n = 4;
      a.sheet = 'land';
      for (let k = 1; k <= n; k++) { a.frame = 1; a.y = floor() - up * Math.sin((k / n) * Math.PI / 2); yield; }
      nudge(target, -9); heart(target);
      chain.forEach((el, i) => nudge(el, -6, 140 * (i + 1)));
      if (chain[0]) heart(chain[0]);
      for (let k = n - 1; k >= 0; k--) { a.frame = 2; a.y = floor() - up * Math.sin((k / n) * Math.PI / 2); yield; }
      yield* play(a, 'land');
    }

    // ── a história ──
    const hero = newActor('otensor'), coder = newActor('programador'), guest = newActor('guarda');
    const actors = [coder, guest, hero];
    function* heroAct(): Play {
      const b = band();
      Object.assign(hero, { on: true, flip: false, x: b.l + (b.r - b.l) * 0.82, y: -4 });
      yield* fall(hero, band().t - 3);
      nudge(title, 5);
      yield* play(hero, 'land');
      yield* wait(hero, 14);
      yield* walk(hero, band().r + 6);
      yield* fall(hero, floor(), 1);
      yield* play(hero, 'land');
      const tiles = icons().reverse(), low = rect(tiles[0]);
      yield* walk(hero, (low.l + low.r) / 2);
      hero.flip = false;
      yield* wait(hero, 6);
      yield* headbutt(hero, tiles[0], tiles.slice(1));
      yield* headbutt(hero, tiles[0], tiles.slice(1));
      yield* play(hero, 'cheer');
      yield* walk(hero, W + 40);
      hero.on = false;
    }
    function* guestAct(who: string): Play {
      Object.assign(guest, { who, on: true, flip: false, x: -40, y: floor() });
      yield* walk(guest, Math.max(62, W * 0.4));
      yield* wait(guest, 5);
      yield* play(guest, 'act', who === 'guarda' ? 1 : 2, f => {
        if (who === 'construtora' && f === HAMMER) icons().forEach((el, i) => nudge(el, i ? -5 : -3, i ? 0 : 70));
      });
      yield* play(guest, 'cheer');
      yield* walk(guest, W + 40);
      guest.on = false;
    }
    function* story(): Play {
      for (let k = 0; ; k++) {
        yield* heroAct();
        yield* guestAct(VISITORS[k % VISITORS.length]);
        for (let i = 0; i < 6; i++) yield;
      }
    }
    // o programador fica no canto direito; comemora quando alguém passa o mouse num canal
    let party = 0;
    function* coderAct(): Play {
      for (;;) {
        if (party) { party = 0; yield* play(coder, 'cheer'); }
        for (let r = 0; r < 5 && !party; r++) yield* play(coder, 'act');
        for (let i = 0; i < 20 && !party; i++) { coder.sheet = 'idle'; coder.frame = i; yield; }
      }
    }
    const scripts = [story(), coderAct()];

    // ── desenho ──
    const HEART = ['0110110', '1221221', '1222221', '0122210', '0012100', '0001000'];
    const draw = () => {
      if (!img.complete || !img.naturalWidth) return;
      ctx.setTransform(SHARP, 0, 0, SHARP, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, W, H);
      for (const a of actors) {
        if (!a.on) continue;
        const [y, cols, n, w, h, ax, ay] = CAST[a.who][a.sheet], f = a.frame % n;
        ctx.save();
        ctx.translate(Math.round(a.x), Math.round(a.y));
        if (a.flip) ctx.scale(-1, 1);
        ctx.drawImage(img, (f % cols) * w, y + Math.floor(f / cols) * h, w, h, -ax, -ay, w, h);
        ctx.restore();
      }
      for (const { x, y, age } of hearts) HEART.forEach((row, j) => [...row].forEach((c, i) => {
        if (c === '0') return;
        ctx.fillStyle = c === '1' ? '#15171a' : '#ffe03a';
        ctx.fillRect(Math.round(x - 3 + i), Math.round(y - 6 - age * 1.2 + j), 1, 1);
      }));
    };
    const place = () => { coder.on = true; coder.x = W - 28; coder.y = floor(); };
    const pose = () => { // sem movimento: três parados
      const b = band();
      Object.assign(hero, { on: true, sheet: 'idle', frame: 0, flip: false, x: b.l + (b.r - b.l) * 0.82, y: b.t - 3 });
      Object.assign(guest, { on: true, sheet: 'idle', frame: 0, flip: false, x: W * 0.4, y: floor() });
      Object.assign(coder, { sheet: 'idle', frame: 0 });
    };

    let last = 0, raf = 0, visible = false;
    const tick = (now: number) => {
      if (now - last >= 1000 / FPS) {
        last = now;
        scripts.forEach(s => s.next());
        hearts = hearts.map(h => ({ ...h, age: h.age + 1 })).filter(h => h.age < 11);
        draw();
      }
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (still.matches) { pose(); draw(); } else if (visible && img.naturalWidth) raf = requestAnimationFrame(tick);
    };
    const fit = new ResizeObserver(() => {
      const old = floor(), oldW = W;
      px = scaleFor(box.clientWidth);
      W = Math.ceil(box.clientWidth / px); H = box.clientHeight / px;
      cv.width = W * SHARP; cv.height = Math.round(H * SHARP);
      cv.style.width = `${W * px}px`; cv.style.height = `${box.clientHeight}px`;
      if (oldW) for (const a of [hero, guest]) a.x *= W / oldW;
      place();
      if (guest.on) guest.y = floor();
      if (hero.on && hero.y === old) hero.y = floor();
      if (still.matches) pose();
      draw();
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !img.src) img.src = `${import.meta.env.BASE_URL}assets/otensor/mascotes.webp`;
      sync();
    });
    const hover = (e: PointerEvent) => {
      const link = (e.target as Element).closest('.ch-link');
      if (!link || link.contains(e.relatedTarget as Node | null) || still.matches) return;
      party = 1; heart(link.querySelector('.ch-icon')!);
    };
    img.onload = sync;
    fit.observe(box); io.observe(box); still.addEventListener('change', sync); box.addEventListener('pointerover', hover);
    return () => {
      cancelAnimationFrame(raf); fit.disconnect(); io.disconnect();
      still.removeEventListener('change', sync); box.removeEventListener('pointerover', hover);
    };
  }, []);
  return <><span className="ch-ground" aria-hidden="true" /><canvas ref={ref} className="ch-mascots" aria-hidden="true" /></>;
};
