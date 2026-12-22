import React, { useEffect, useRef } from 'react';
import { Language } from '../types';
import { makeKit, Pal } from './kitParts';
import { Scene, SCENE_H } from './projectScenes';

// Toca uma cena de projectScenes num canvas: acompanha tamanho e tema, pausa fora da
// tela e com a aba oculta, e com "reduzir movimento" mostra um quadro parado.
const PALETTES: Record<'light' | 'dark', Omit<Pal, 'bg' | 'ink'>> = {
  light: { mid: '#6b6a64', idle: '#8b8a83', faint: '#c9c6bb', err: '#c2410c', onErr: '#faf9f5' },
  dark:  { mid: '#a9a8a2', idle: '#85847e', faint: '#3d3d3a', err: '#ff6a1a', onErr: '#111110' },
};

export const KitScene: React.FC<{ scene: Scene; lang: Language; style?: React.CSSProperties }> = ({ scene, lang, style }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const pt = lang === 'pt';

  useEffect(() => {
    const host = wrap.current!, canvas = cv.current!, ctx = canvas.getContext('2d')!;
    const root = (host.closest('[data-theme-root]') as HTMLElement) ?? document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1, t = still ? scene.still : 0, last = 0, raf = 0, visible = false;
    let kit = makeKit(ctx, { ...PALETTES.light, bg: '#fff', ink: '#000' });

    const readTheme = () => {
      const dark = root.classList.contains('theme-dark'), cs = getComputedStyle(root);
      kit = makeKit(ctx, {
        ...PALETTES[dark ? 'dark' : 'light'],
        bg: cs.getPropertyValue('--inset').trim() || (dark ? '#1a1a19' : '#f0eee6'),
        ink: cs.getPropertyValue('--fg').trim() || (dark ? '#f5f4ef' : '#141413'),
      });
    };
    const paint = () => {
      if (!W || !H) return;
      const s = Math.min(1.5, Math.max(.75, H / SCENE_H)), w = W / s;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.setTransform(dpr * s, 0, 0, dpr * s, 0, dpr * (H - SCENE_H * s) / 2);
      scene.draw(kit, { W: w, t, small: w < 480, pt });
    };
    const resize = () => {
      W = host.clientWidth; H = host.clientHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`; paint();
    };
    const loop = (now: number) => { t = (t + Math.min(.05, (now - last) / 1000)) % scene.period; last = now; paint(); raf = requestAnimationFrame(loop); };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden && !still) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };

    readTheme(); resize();
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) paint(); });
    const ro = new ResizeObserver(resize); ro.observe(host);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }); io.observe(host);
    const mo = new MutationObserver(() => { readTheme(); paint(); });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', sync);
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, [scene, pt]);

  return (
    <div ref={wrap} role="img" aria-label={scene.aria[pt ? 0 : 1]} style={{ position: 'relative', width: '100%', overflow: 'hidden', ...style }}>
      <canvas ref={cv} aria-hidden="true" style={{ display: 'block', position: 'absolute', inset: 0 }} />
    </div>
  );
};
