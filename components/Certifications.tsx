import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { KitIcon, KitIconName } from './KitIcon';
import { CertificationData, CertCategory, Language } from '../types';
import { getCertCategories } from '../content';

// ─── Certificados por subcategoria ───────────────────────────────────────────
// Chips filtram; em "Todos" os certificados aparecem agrupados, cada grupo com seu título.

const ICONS: Record<CertCategory, KitIconName> = {
  ai: 'agent', data: 'bars', backend: 'servers', frontend: 'browser', cloud: 'cloud', embedded: 'chip', dev: 'terminal', career: 'route',
};

const MONTHS_EN: Record<string, string> = {
  jan: 'Jan', fev: 'Feb', mar: 'Mar', abr: 'Apr', mai: 'May', jun: 'Jun',
  jul: 'Jul', ago: 'Aug', set: 'Sep', out: 'Oct', nov: 'Nov', dez: 'Dec',
};
const MONO = "'Space Grotesk', -apple-system, sans-serif";  // labels in sans (warm editorial style)

export const Certifications: React.FC<{ certs: CertificationData[]; lang: Language }> = ({ certs, lang }) => {
  const pt = lang === 'pt';
  const cats = getCertCategories(lang);
  const [active, setActive] = useState<CertCategory | 'all'>('all');

  const groups = useMemo(
    () => cats
      .map(c => ({ ...c, items: certs.filter(x => (x.category ?? 'dev') === c.id) }))
      .filter(g => g.items.length > 0),
    [cats, certs],
  );
  const shown = active === 'all' ? groups : groups.filter(g => g.id === active);
  const date = (d: string) => (pt ? d : d.replace(/^[a-zç]{3}/i, m => MONTHS_EN[m.toLowerCase()] ?? m));

  return (
    <div>
      <div className="cert-chips" role="tablist" aria-label={pt ? 'Filtrar certificados' : 'Filter certificates'}>
        {([{ id: 'all' as const, label: pt ? 'Todos' : 'All', n: certs.length }, ...groups.map(g => ({ id: g.id, label: g.label, n: g.items.length }))]).map(c => (
          <button key={c.id} type="button" role="tab" aria-selected={active === c.id}
            className={`cert-chip${active === c.id ? ' is-on' : ''}`} onClick={() => setActive(c.id)}>
            {c.label} <span className="cert-chip-n">{String(c.n).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      {shown.map(g => {
        return (
          <div key={g.id} style={{ marginTop: 18 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10,
              fontFamily: MONO, fontSize: 12.5, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase',
              color: 'var(--fg)',
            }}>
              <KitIcon name={ICONS[g.id]} size={24} style={{ ['--kit-bg' as string]: 'var(--bg)' }} />
              <span>{g.label}</span>
              <span style={{
                fontSize: 10.5, fontWeight: 500, letterSpacing: '.04em', padding: '1px 7px',
                border: '1px solid var(--line-2)',
              }}>{String(g.items.length).padStart(2, '0')}</span>
              <span aria-hidden="true" className="kit-axis" style={{ flex: 1 }} />
            </div>
            <div className="cert-grid">
              {g.items.map((cert, i) => {
                // compacto: o ícone da categoria fica só no título do grupo; emissor e data numa linha só
                const body = (
                  <>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div className="cert-title">{cert.title}</div>
                      <div className="cert-meta">
                        <span className="cert-issuer">{cert.issuer}</span>
                        <span aria-hidden="true">·</span>
                        <span style={{ whiteSpace: 'nowrap' }}>{date(cert.date)}</span>
                      </div>
                    </div>
                    {cert.link && <ArrowUpRight size={12} className="cert-arrow" />}
                  </>
                );
                return (
                  <motion.div key={cert.title}
                    initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.03 }}>
                    {cert.link
                      ? <a href={cert.link} target="_blank" rel="noreferrer" className="cert-card" title={cert.original}>{body}</a>
                      : <div className="cert-card is-static" title={cert.original}>{body}</div>}
                  </motion.div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
