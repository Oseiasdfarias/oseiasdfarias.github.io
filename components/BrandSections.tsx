import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { BrandMark } from './BrandMark';
import { BRANDS } from './brands';
import { STACK_NOTES } from './stackNotes';
import { NoteHost } from './Note';
import { More } from './More';
import { SubLabel } from './SubLabel';
import { KitIcon, KitIconName } from './KitIcon';

// ─── Faixa "Onde atuei" ───────────────────────────────────────────────────────
// Logo (ou nome, quando não há arquivo público) + legenda com o papel.
// `word` aparece ao lado do logo quando o arquivo é só o símbolo, sem o nome.

type TrustItem = { id?: string; word?: string; h?: number; cap: [string, string]; about: [string, string] };

const TRUST: TrustItem[] = [
  { id: 'ufabc', h: 52, cap: ['Mestrado · pesquisa', 'M.Sc. · research'], about: ['Universidade Federal do ABC, universidade pública em São Paulo, forte em engenharia e pesquisa.', 'Federal University of ABC, a public university in São Paulo, strong in engineering and research.'] },
  { id: 'idra', h: 52, word: 'IDRA', cap: ['Projeto de pesquisa · Agentes LLM', 'Research project · LLM agents'], about: ['IDRA: Inteligência em Diagnóstico e Reconfiguração para Antifragilidade. Projeto de pesquisa da UFABC em que desenvolvo agentes LLM para supervisão autônoma de sistemas de controle.', 'IDRA: Intelligent Diagnosis and Reconfiguration for Antifragility. UFABC research project in which I build LLM agents for autonomous supervision of control systems.'] },
  { id: 'afosr', h: 40, cap: ['Financiamento · EUA', 'Funding · U.S.'], about: ['Escritório de Pesquisa Científica da Força Aérea dos EUA, que financia o projeto de pesquisa.', 'U.S. Air Force Office of Scientific Research, which funds the research project.'] },
  { id: 'ufpa', h: 44, word: 'UFPA', cap: ['Mestrado · graduação', 'M.Sc. · B.Sc.'], about: ['Universidade Federal do Pará, em Belém, onde fiz a graduação e faço mestrado em Computação Aplicada.', 'Federal University of Pará, in Belém, where I did my B.Sc. and am working on an M.Sc. in Applied Computing.'] },
  { id: 'lince', h: 44, word: 'LINCE', cap: ['Grupo de pesquisa · IA e Controle', 'Research group · AI and Control'], about: ['Laboratório de Inteligência, Controle e Eletrônica da UFPA, grupo de pesquisa certificado no CNPq. Faço parte da linha Inteligência Artificial e Controle.', 'Intelligence, Control and Electronics Laboratory at UFPA, a research group certified by CNPq. I am part of the Artificial Intelligence and Control research line.'] },
  { id: 'verzel', h: 26, word: 'Verzel', cap: ['Backend & IA', 'Backend & AI'], about: ['Empresa de desenvolvimento de software onde atuei no back-end e em IA.', 'Software development company where I worked on back end and AI.'] },
  { word: 'Lunella', cap: ['Agentes de IA', 'AI agents'], about: ['Plataforma de agentes de IA, com agentes de voz e microsserviços na AWS.', 'AI agent platform, with voice agents and microservices on AWS.'] },
  { id: 'otensor', h: 30, word: 'otensor', cap: ['Fundador', 'Founder'], about: ['Minha consultoria de agentes de IA para empresas e profissionais, com vídeos e blog sobre o assunto.', 'My AI agent consultancy for companies and professionals, with videos and a blog on the subject.'] },
  { id: 'piracanjuba', h: 34, cap: ['Engenharia', 'Engineering'], about: ['Indústria brasileira de laticínios.', 'Brazilian dairy company.'] },
  { id: 'dow', h: 30, cap: ['Manutenção elétrica', 'Electrical maintenance'], about: ['Multinacional química e de materiais.', 'Multinational chemicals and materials company.'] },
  { id: 'udemy', h: 26, word: 'Udemy', cap: ['Instrutor', 'Instructor'], about: ['Plataforma de cursos online, onde publiquei cursos.', 'Online course platform, where I publish courses.'] },
  { id: 'oracle-one', h: 34, cap: ['Formação · alumni', 'Training · alumni'], about: ['Oracle Next Education, programa de formação em tecnologia da Oracle com a Alura.', 'Oracle Next Education, Oracle’s tech training program with Alura.'] },
];

export const TrustBand: React.FC<{ lang: Language }> = ({ lang }) => {
  const pt = lang === 'pt';
  return (
    <div>
      <SubLabel first>{pt ? 'Onde atuei' : "Where I've worked"}</SubLabel>
      <div className="trust-band">
        {TRUST.map((t, i) => (
          <motion.div key={t.word ?? t.id} className="trust-item brand-host"
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
          >
            <NoteHost id={`trust-${t.id ?? t.word}`} className="trust-logo" note={t.about[pt ? 0 : 1]}>
              {t.id && <BrandMark id={t.id} height={t.h ?? 32} />}
              {t.word && <span className="trust-word">{t.word}</span>}
            </NoteHost>
            <span className="trust-cap">{t.cap[pt ? 0 : 1]}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ─── Stack ────────────────────────────────────────────────────────────────────
// Quatro grupos, agentes primeiro. Só ferramentas com logo; conceitos ficam nos chips.

const STACK: { k: [string, string]; icon: KitIconName; ids: string[] }[] = [
  // Agentes primeiro (foco de carreira); 15 itens por grupo (três linhas de 5 no desktop),
  // em cada grupo do que mais uso ao mais ocasional
  { k: ['IA agêntica & LLMs', 'Agentic AI & LLMs'], icon: 'agent', ids: ['claude', 'mcp', 'a2a', 'langgraph', 'strands', 'bedrock', 'langchain', 'crewai', 'langfuse', 'opensearch', 'openai', 'ollama', 'googlegemini', 'elevenlabs', 'vapi'] },
  { k: ['APIs, cloud & DevOps', 'APIs, cloud & DevOps'], icon: 'cloud', ids: ['aws', 'fastapi', 'pydantic', 'pytest', 'docker', 'postgresql', 'redis', 'keycloak', 'terraform', 'githubactions', 'nginx', 'linux', 'git', 'uv', 'java'] },
  { k: ['ML & MLOps (base)', 'ML & MLOps (foundation)'], icon: 'pipeline', ids: ['python', 'pytorch', 'mlflow', 'dvc', 'scikitlearn', 'numpy', 'pandas', 'scipy', 'jupyter', 'tensorflow', 'spacy', 'opencv', 'keras', 'apachespark', 'streamlit'] },
  { k: ['Pesquisa & IoT', 'Research & IoT'], icon: 'chip', ids: ['matlab', 'latex', 'notebooklm', 'mqtt', 'espressif', 'raspberrypi', 'arduino', 'platformio', 'c', 'cplusplus', 'eclipsemosquitto', 'sqlite', 'px4', 'threedotjs', 'aeropendulo'] },
];


// As que definem o trabalho como engenheiro e arquiteto de IA; as demais ficam em "ver todas".
const MAIN = ['claude', 'mcp', 'a2a', 'langgraph', 'strands', 'bedrock', 'langchain', 'crewai', 'langfuse', 'aws', 'python', 'fastapi', 'docker', 'postgresql', 'pytorch', 'mlflow'];
const TOTAL = STACK.reduce((n, g) => n + g.ids.length, 0);

// Tile com balão de resumo (hover e foco).
const StackTile: React.FC<{ id: string; pt: boolean }> = ({ id, pt }) => (
  <NoteHost id={`stack-${id}`} className="stack-tile brand-host" note={STACK_NOTES[id]?.[pt ? 0 : 1]}>
    <span className="stack-logo">
      <BrandMark id={id} height={id === 'aws' ? 34 : id === 'px4' ? 24 : id === 'aeropendulo' ? 34 : 28} maxWidth={64} />
    </span>
    <span className={`stack-name${(BRANDS[id]?.name.length ?? 0) > 15 ? ' is-long' : ''}`}>{BRANDS[id]?.name}</span>
  </NoteHost>
);

export const StackGrid: React.FC<{ lang: Language }> = ({ lang }) => {
  const pt = lang === 'pt';
  return (
    <div>
      <SubLabel>{pt ? 'Stack do dia a dia' : 'Everyday stack'}</SubLabel>
      <div className="stack-tiles stack-main">
        {MAIN.map(id => <StackTile key={id} id={id} pt={pt} />)}
      </div>
      <More label={pt ? `Ver as ${TOTAL} ferramentas` : `See all ${TOTAL} tools`}>
      <div className="stack-groups">
        {STACK.map((g, gi) => (
          <motion.div key={g.k[0]}
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.55, delay: gi * 0.06 }}
          >
            <div className="stack-head">
              <KitIcon name={g.icon} size={30} style={{ '--kit-bg': 'var(--bg)' } as React.CSSProperties} />
              <span>{g.k[pt ? 0 : 1]}</span>
              <span className="stack-count">{String(g.ids.length).padStart(2, '0')}</span>
            </div>
            <div className="stack-tiles">
              {g.ids.map(id => (
                <StackTile key={id} id={id} pt={pt} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      </More>
    </div>
  );
};
