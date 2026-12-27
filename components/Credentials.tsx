import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { KitIcon } from './KitIcon';
import { CredentialData, Language } from '../types';
import { CERT_PLATFORMS } from '../content';
import { BrandMark } from './BrandMark';
import { BadgeGrid } from './BadgeGrid';
import { More } from './More';
import { MONO, asset, verifierName } from './credentialUtils';

const linkStyle: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: MONO, fontSize: 11,
  padding: '7px 12px', borderRadius: 6, border: '1px solid var(--line)', color: 'var(--fg)',
  textDecoration: 'none', background: 'var(--bg)',
};

/** A conquered credential: badge, details and verification. */
const Earned: React.FC<{ c: CredentialData; pt: boolean }> = ({ c, pt }) => (
  <div className="mod cred-earned" style={{ border: '1px solid var(--line)', background: 'var(--panel)' }}>
    <span className="modbar" />
    {c.badge && <img src={asset(c.badge)} alt={`${c.title} badge`} width={96} height={96}
      style={{ width: 96, height: 96, objectFit: 'contain' }} loading="lazy" />}
    <div style={{ fontFamily: MONO, fontSize: 11, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 6 }}>
      <KitIcon name="check" size={17} /> {c.level} · {c.date}
    </div>
    <h3 style={{ margin: 0, fontSize: 19, fontWeight: 500, letterSpacing: '-.02em', lineHeight: 1.25 }}>{c.title}</h3>
    <div style={{ fontFamily: MONO, fontSize: 11, color: 'var(--fg-soft)' }}>{c.issuer}</div>
    <p style={{ margin: 0, flex: 1, fontSize: 14, lineHeight: 1.55, color: 'var(--fg-muted)' }}>{c.description}</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
      {c.verify && <a href={c.verify} target="_blank" rel="noopener noreferrer" style={linkStyle}>
        {pt ? `Verificar na ${verifierName(c.verify)}` : `Verify on ${verifierName(c.verify)}`} <ArrowUpRight size={12} /></a>}
      {c.certificate && <a href={asset(c.certificate)} target="_blank" rel="noopener noreferrer" style={linkStyle}>
        PDF <ArrowUpRight size={12} /></a>}
    </div>
  </div>
);

/** A credential in preparation: one line with the current step and the official page. */
const Planned: React.FC<{ c: CredentialData }> = ({ c }) => (
  <a href={c.info} target="_blank" rel="noopener noreferrer" className="cred-line brand-host">
    <BrandMark id={c.logo} height={22} maxWidth={36} />
    <span className="cred-line-title">{c.title}</span>
    <span className="cred-line-step">{c.progress ?? c.level}</span>
    <ArrowUpRight size={14} aria-hidden="true" />
  </a>
);

export const Credentials: React.FC<{ items: CredentialData[]; lang: Language }> = ({ items, lang }) => {
  const pt = lang === 'pt';
  const earned = items.filter(c => c.status === 'earned');
  const featured = earned.filter(c => c.featured);
  const rest = earned.filter(c => !c.featured);
  const planned = items.filter(c => c.status === 'planned');
  const label: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 10, margin: '30px 0 12px', fontFamily: MONO, fontSize: 11,
    letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg-muted)' };
  return (
    <div>
      <div className="cred-grid">
      {featured.map((c, i) => (
        <motion.div key={c.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
          style={{ display: 'flex' }}>
          <Earned c={c} pt={pt} />
        </motion.div>
      ))}
      </div>
      {planned.length > 0 && (
        <>
          <div style={label}>
            <KitIcon name="target" size={22} style={{ ['--kit-bg' as string]: 'var(--bg)' }} /> {pt ? 'Em preparação' : 'In preparation'}
          </div>
          <div className="cred-planned">
            {planned.map(c => <Planned key={c.title} c={c} />)}
          </div>
        </>
      )}
      {rest.length > 0 && (
        <More label={pt ? `Ver mais ${rest.length} badges: Anthropic, Databricks e Google` : `See ${rest.length} more badges: Anthropic, Databricks and Google`}>
          <BadgeGrid items={rest} lang={lang} />
        </More>
      )}
    </div>
  );
};

/** Logos of the vendors and platforms behind the certificates, shown above the list. */
export const CertPlatforms: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="cert-platforms" aria-label={lang === 'pt' ? 'Plataformas dos certificados' : 'Certificate platforms'}>
    {CERT_PLATFORMS.map(p => (
      <div key={p.id} className="cert-platform brand-host">
        <BrandMark id={p.id} height={p.id === 'oracle-one' ? 26 : 30} maxWidth={110} />
        <span>{p.name}</span>
      </div>
    ))}
  </div>
);
