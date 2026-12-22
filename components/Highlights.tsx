import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { SubLabel } from './SubLabel';
import { KitIcon, KitIconName } from './KitIcon';

// ─── Destaques em números ────────────────────────────────────────────────────
// Resultados verificáveis, cada um com a seção onde está a prova. Os números vêm do
// próprio conteúdo do site (Experiência, Pesquisa, Projetos); não inventar outros.

type Item = { n: string; icon: KitIconName; t: [string, string]; to: string };

const ITEMS: Item[] = [
  { n: 'AWS', icon: 'check', to: 'credentials',
    t: ['Agentic AI Demonstrated: microcredencial em agentes Bedrock e guardrails',
        'Agentic AI Demonstrated: microcredential on Bedrock agents and guardrails'] },
  { n: '−76%', icon: 'cut', to: 'research',
    t: ['de chamadas ao LLM com a memória de casos (RAG) da pesquisa UFABC · AFOSR',
        'LLM calls with the RAG case memory in the UFABC · AFOSR research'] },
  { n: '1º', icon: 'papers', to: 'research',
    t: ['autor de dois artigos no CBA 2026: supervisão multiagente e controle preditivo',
        'author of two CBA 2026 papers: multi-agent supervision and predictive control'] },
  { n: 'Top 5%', icon: 'top', to: 'projects',
    t: ['no processo de ML Engineering da Tractian, até a etapa final',
        "in Tractian's ML Engineering hiring process, up to the final stage"] },
]

export const Highlights: React.FC<{ lang: Language; onGo: (id: string) => void }> = ({ lang, onGo }) => {
  const pt = lang === 'pt';
  return (
    <div>
      <SubLabel first>{pt ? 'Destaques' : 'Highlights'}</SubLabel>
      <div className="hl-grid">
        {ITEMS.map((it, i) => (
          <motion.a key={i} href={`#${it.to}`} className="hl-item"
            onClick={e => { e.preventDefault(); onGo(it.to); }}
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}>
            <KitIcon name={it.icon} size={40} style={{ marginBottom: 6 }} />
            <span className="hl-n">{pt ? it.n : it.n.replace('º', 'st').replace(',', '.')}</span>
            <span className="hl-t">{it.t[pt ? 0 : 1]}</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
};
