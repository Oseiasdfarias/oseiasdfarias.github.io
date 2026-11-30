import React from 'react';

// Rótulo único de subseção ("Onde atuei", "Stack do dia a dia", "Ritmo", "Publicações", "Certificações"):
// letras pequenas espaçadas e uma linha à direita. Espaço padrão: 56 px acima (quando segue outro
// bloco da mesma seção) e 24 px abaixo.
export const SubLabel: React.FC<{
  children: React.ReactNode;
  first?: boolean;            // primeiro bloco da faixa: sem espaço acima
  right?: React.ReactNode;    // elemento opcional à direita da linha (ex.: link)
}> = ({ children, first, right }) => (
  <div className={`sub-label${first ? ' is-first' : ''}`}>
    <span className="sub-label-text">{children}</span>
    <span aria-hidden="true" className="sub-label-rule" />
    {right}
  </div>
);
