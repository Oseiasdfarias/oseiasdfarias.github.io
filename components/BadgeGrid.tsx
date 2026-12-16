import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CredentialData, Language } from '../types';
import { BRANDS } from './brands';
import { BrandMark } from './BrandMark';
import { asset, verifierName } from './Credentials';

// ─── Badges fora do destaque ─────────────────────────────────────────────────
// Cards médios numa grade; chips filtram por emissor (campo `logo`).

const MONO = "'Space Grotesk', -apple-system, sans-serif";

const BadgeCard: React.FC<{ c: CredentialData; pt: boolean }> = ({ c, pt }) => {
  const href = c.verify ?? c.certificate;
  const hint = c.verify
    ? (pt ? `Verificar na ${verifierName(c.verify)}` : `Verify on ${verifierName(c.verify)}`)
    : (pt ? 'Certificado (PDF)' : 'Certificate (PDF)');
  const body = (
    <>
      {c.badge
        ? <img src={asset(c.badge)} alt={`${c.title} badge`} width={56} height={56} loading="lazy"
            style={{ width: 56, height: 56, objectFit: 'contain' }} />
        : <span className="brand-host" style={{ display: 'flex', justifyContent: 'center' }}><BrandMark id={c.logo} height={28} maxWidth={48} /></span>}
      <div style={{ minWidth: 0 }}>
        <div className="badge-title">{c.title}</div>
        <div style={{ fontFamily: MONO, fontSize: 11, color: 'var(--fg-soft)', marginTop: 3 }}>{c.issuer} · {c.date}</div>
        {c.level && <div style={{ fontFamily: MONO, fontSize: 11, color: 'var(--accent)', marginTop: 2 }}>{c.level}</div>}
      </div>
      {href && <ArrowUpRight size={12} style={{ color: 'var(--fg-soft)', alignSelf: 'start' }} />}
    </>
  );
  return href
    ? <a href={asset(href)} target="_blank" rel="noopener noreferrer" className="badge-card" title={hint}>{body}</a>
    : <div className="badge-card is-static">{body}</div>;
};

export const BadgeGrid: React.FC<{ items: CredentialData[]; lang: Language }> = ({ items, lang }) => {
  const pt = lang === 'pt';
  const [active, setActive] = useState<string>('all');

  // Emissores na ordem em que aparecem
  const issuers = useMemo(() => {
    const seen = new Map<string, { id: string; label: string; n: number }>();
    items.forEach(c => {
      const cur = seen.get(c.logo);
      if (cur) cur.n++;
      else seen.set(c.logo, { id: c.logo, label: BRANDS[c.logo]?.name ?? c.issuer, n: 1 });
    });
    return [...seen.values()];
  }, [items]);

  const shown = active === 'all' ? items : items.filter(c => c.logo === active);
  const chips = [{ id: 'all', label: pt ? 'Todos' : 'All', n: items.length }, ...issuers];

  return (
    <div>
      {issuers.length > 1 && (
        <div className="cert-chips" role="tablist" aria-label={pt ? 'Filtrar badges por emissor' : 'Filter badges by issuer'}>
          {chips.map(c => (
            <button key={c.id} type="button" role="tab" aria-selected={active === c.id}
              className={`cert-chip${active === c.id ? ' is-on' : ''}`} onClick={() => setActive(c.id)}>
              {c.label} <span className="cert-chip-n">{String(c.n).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
      )}
      <div className="badge-grid">
        {shown.map((c, i) => (
          <motion.div key={c.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }} transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.03 }}>
            <BadgeCard c={c} pt={pt} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
