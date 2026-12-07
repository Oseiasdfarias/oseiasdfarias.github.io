import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ResearchData } from '../types';
import { BrandMark, brandUrl } from './BrandMark';

// Subcard do laboratório / grupo de pesquisa dentro do card de Pesquisa:
// logo grande à esquerda, nome, nome completo e a linha de pesquisa.

const mono: React.CSSProperties = { fontFamily: "'Space Grotesk', -apple-system, sans-serif", letterSpacing: '0.06em' };

export const LabCard: React.FC<{ lab: NonNullable<ResearchData['lab']>; pt: boolean }> = ({ lab, pt }) => {
  const body = (
    <>
      {lab.img && (
        <img src={brandUrl(lab.img)} alt={lab.name} loading="lazy" decoding="async" draggable={false}
          style={{
            flex: '0 0 auto', width: 64, height: 64, objectFit: 'cover',
            objectPosition: lab.imgPos ?? 'center', border: '1px solid var(--line)',
          }} />
      )}
      {!lab.img && lab.brand && (
        <div style={{
          flex: '0 0 auto', width: 64, height: 64, display: 'grid', placeItems: 'center',
          border: '1px solid var(--line)', background: 'var(--panel)',
        }}>
          <BrandMark id={lab.brand} height={46} maxWidth={52} />
        </div>
      )}
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ ...mono, fontSize: 10, textTransform: 'uppercase', color: 'var(--fg-soft)', marginBottom: 3 }}>
          {lab.label ?? (pt ? 'Laboratório de pesquisa' : 'Research lab')}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 16, fontWeight: 600, color: 'var(--fg)', lineHeight: 1.2 }}>
          {lab.name}
          {lab.link && <ArrowUpRight size={14} style={{ color: 'var(--fg-soft)' }} />}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', lineHeight: 1.4, margin: '2px 0 8px' }}>{lab.full}</div>
        {lab.line && (
          <div style={{ fontSize: 12.5, lineHeight: 1.4, color: 'var(--fg)' }}>
            <span style={{ ...mono, fontSize: 10, textTransform: 'uppercase', color: 'var(--accent)', marginRight: 6 }}>
              {pt ? 'Linha' : 'Line'}
            </span>
            {lab.line}
          </div>
        )}
        {lab.note && <div style={{ ...mono, fontSize: 10.5, color: 'var(--fg-soft)', marginTop: 6 }}>{lab.note}</div>}
      </div>
    </>
  );

  const style: React.CSSProperties = {
    display: 'flex', gap: 14, alignItems: 'center', margin: '0 0 14px', padding: '14px 14px',
    border: '1px solid var(--line)', borderLeft: '3px solid var(--accent)', background: 'var(--inset)',
    textDecoration: 'none', color: 'inherit',
  };

  return lab.link
    ? <a className="lab-card brand-host" href={lab.link} target="_blank" rel="noopener noreferrer" style={style}>{body}</a>
    : <div className="lab-card brand-host" style={style}>{body}</div>;
};
