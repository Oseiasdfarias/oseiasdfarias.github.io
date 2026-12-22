import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { KitIcon } from './KitIcon';
import { CredentialData, Language } from '../types';
import { CERT_PLATFORMS } from '../content';
import { BrandMark } from './BrandMark';
import { BadgeGrid } from './BadgeGrid';
import { MONO, asset, verifierName } from './credentialUtils';

const linkStyle: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: MONO, fontSize: 11,
  padding: '7px 12px', borderRadius: 6, border: '1px solid var(--line)', color: 'var(--fg)',
  textDecoration: 'none', background: 'var(--bg)',
};

/** A conquered credential: badge, details, verification and the certificate itself. */
const Earned: React.FC<{ c: CredentialData; pt: boolean }> = ({ c, pt }) => (
  <div className="mod cred-earned" style={{
    border: '1px solid var(--line)', borderRadius: 8, background: 'var(--panel)', padding: 22,
    display: 'grid', gap: 22, alignItems: 'center',
  }}>
    <span className="modbar" />
    {c.badge && <img src={asset(c.badge)} alt={`${c.title} badge`} width={150} height={150}
      style={{ width: 150, height: 150, objectFit: 'contain', justifySelf: 'center' }} loading="lazy" />}
    <div className="cred-body">
      <div className="cred-meta" style={{ fontFamily: MONO, fontSize: 11, color: 'var(--accent)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
        <KitIcon name="check" size={17} /> {pt ? 'Conquistada' : 'Earned'} · {c.date} · {c.level}
      </div>
      <h3 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 500, letterSpacing: '-.02em', lineHeight: 1.2 }}>{c.title}</h3>
      <div style={{ fontFamily: MONO, fontSize: 11, color: 'var(--fg-soft)', marginBottom: 12 }}>{c.issuer}</div>
      <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.55, color: 'var(--fg-muted)', maxWidth: 560 }}>{c.description}</p>
      <div className="cred-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {c.verify && <a href={c.verify} target="_blank" rel="noopener noreferrer" style={linkStyle}>
          <KitIcon name="check" size={16} /> {pt ? `Verificar na ${verifierName(c.verify)}` : `Verify on ${verifierName(c.verify)}`} <ArrowUpRight size={12} /></a>}
        {c.certificate && <a href={asset(c.certificate)} target="_blank" rel="noopener noreferrer" style={linkStyle}>
          <KitIcon name="papers" size={16} /> {pt ? 'Certificado (PDF)' : 'Certificate (PDF)'} <ArrowUpRight size={12} /></a>}
      </div>
    </div>
    {c.certificateImage && (
      <a href={asset(c.certificate ?? c.certificateImage)} target="_blank" rel="noopener noreferrer" className="cred-cert"
        style={{ display: 'block', border: '1px solid var(--line)', borderRadius: 6, overflow: 'hidden', background: '#fff' }}>
        <img src={asset(c.certificateImage)} alt={pt ? `Certificado ${c.title}` : `${c.title} certificate`}
          style={{ display: 'block', width: '100%' }} loading="lazy" />
      </a>
    )}
  </div>
);

/** A credential in preparation: a compact row with the exam code and the official page. */
const Planned: React.FC<{ c: CredentialData; pt: boolean }> = ({ c }) => (
  <a href={c.info} target="_blank" rel="noopener noreferrer" className="mod card-interactive brand-host" style={{
    display: 'grid', gridTemplateColumns: '48px minmax(0,1fr) auto', gridTemplateRows: '1fr auto', columnGap: 14, rowGap: 12,
    alignItems: 'start', padding: '14px 16px',
    border: '1px solid var(--line)', borderRadius: 8, background: 'var(--panel)', color: 'var(--fg)', textDecoration: 'none',
  }}>
    <span className="brand-host" style={{ marginTop: 2 }}><BrandMark id={c.logo} height={34} maxWidth={48} /></span>
    <div>
      <div style={{ fontSize: 14.5, fontWeight: 500, lineHeight: 1.3 }}>{c.title} <span style={{ color: 'var(--fg-soft)' }}>· {c.level}</span></div>
      <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--fg-muted)', marginTop: 4 }}>{c.description}</div>
    </div>
    <span style={{ fontFamily: MONO, fontSize: 10.5, color: 'var(--fg-soft)', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {c.code} <ArrowUpRight size={12} />
    </span>
    {/* Status até o exame: largura toda do cartão, sempre na base, mesma altura nos cartões */}
    {c.progress && (
      <div className="kit-strip" style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px 8px 20px', borderRadius: 6,
        minHeight: 64, boxSizing: 'border-box', fontFamily: MONO, fontSize: 11.5, lineHeight: 1.4, color: 'var(--accent)',
        border: '1px solid var(--line-2)', background: 'var(--inset)', ['--kit-bg' as string]: 'var(--inset)' }}>
        <KitIcon name="ticket" size={24} /> {c.progress}
      </div>
    )}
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
      {featured.map((c, i) => (
        <motion.div key={c.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
          style={{ marginBottom: 14 }}>
          <Earned c={c} pt={pt} />
        </motion.div>
      ))}
      {rest.length > 0 && (
        <>
          <div style={label}><KitIcon name="layers" size={22} style={{ ['--kit-bg' as string]: 'var(--bg)' }} /> Badges</div>
          <BadgeGrid items={rest} lang={lang} />
        </>
      )}
      {planned.length > 0 && (
        <>
          <div style={label}>
            <KitIcon name="target" size={22} style={{ ['--kit-bg' as string]: 'var(--bg)' }} /> {pt ? 'Em preparação' : 'In preparation'}
          </div>
          <div className="cred-planned">
            {planned.map(c => <Planned key={c.title} c={c} pt={pt} />)}
          </div>
        </>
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
