import React from 'react';
import { createPortal } from 'react-dom';

// Balão de resumo que aparece no hover ou no foco do teclado. É desenhado na raiz do tema
// (portal, posição fixa), então nenhum card com overflow o corta. Fica dentro da tela
// e abre para baixo quando não cabe acima.
export const NoteHost: React.FC<{
  note?: string; className: string; id: string; children: React.ReactNode;
}> = ({ note, className, id, children }) => {
  const [open, setOpen] = React.useState(false);
  const host = React.useRef<HTMLSpanElement>(null);
  const pop = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    const h = host.current, el = pop.current;
    if (!open || !h || !el) return;
    const hr = h.getBoundingClientRect();
    const pr = el.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const left = Math.min(Math.max(8, hr.left + hr.width / 2 - pr.width / 2), vw - 8 - pr.width);
    const above = hr.top - 8 - pr.height;
    const top = above < 72 ? hr.bottom + 8 : above;   // 72: cabeçalho fixo
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    el.style.visibility = 'visible';
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, { passive: true });
    window.addEventListener('resize', close);
    return () => { window.removeEventListener('scroll', close); window.removeEventListener('resize', close); };
  }, [open]);

  if (!note) return <span className={className}>{children}</span>;
  const nid = `note-${id.replace(/[^a-zA-Z0-9]+/g, '-')}`;
  return (
    <span ref={host} className={`${className} note-host`} tabIndex={0} aria-describedby={open ? nid : undefined}
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {children}
      {open && createPortal(
        <span ref={pop} id={nid} role="tooltip" className="note-pop" style={{ visibility: 'hidden' }}>{note}</span>,
        document.querySelector('[data-theme-root]') ?? document.body,
      )}
    </span>
  );
};
