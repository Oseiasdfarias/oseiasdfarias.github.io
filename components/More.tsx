import React from 'react';
import { ChevronDown } from 'lucide-react';

/** Bloco recolhido: o resumo fica na página e a lista completa abre no clique. */
export const More: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <details className="more">
    <summary><span>{label}</span><ChevronDown size={15} aria-hidden="true" /></summary>
    <div className="more-body">{children}</div>
  </details>
);
