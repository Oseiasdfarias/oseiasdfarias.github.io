import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { BrandMark } from './BrandMark';
import { BRANDS } from './brands';
import { STACK_NOTES } from './stackNotes';
import { NoteHost } from './Note';

// ─── Faixa "Onde atuei" ───────────────────────────────────────────────────────
// Logo (ou nome, quando não há arquivo público) + legenda com o papel.
// `word` aparece ao lado do logo quando o arquivo é só o símbolo, sem o nome.

type TrustItem = { id?: string; word?: string; h?: number; cap: [string, string]; about: [string, string] };

const TRUST: TrustItem[] = [
  { id: 'ufabc', h: 52, cap: ['Mestrado · pesquisa', 'M.Sc. · research'], about: ['Universidade Federal do ABC, universidade pública em São Paulo, forte em engenharia e pesquisa.', 'Federal University of ABC, a public university in São Paulo, strong in engineering and research.'] },
  { id: 'afosr', h: 40, cap: ['Financiamento · EUA', 'Funding · U.S.'], about: ['Escritório de Pesquisa Científica da Força Aérea dos EUA, que financia o projeto de pesquisa.', 'U.S. Air Force Office of Scientific Research, which funds the research project.'] },
  { id: 'ufpa', h: 44, word: 'UFPA', cap: ['Mestrado · graduação', 'M.Sc. · B.Sc.'], about: ['Universidade Federal do Pará, em Belém, onde fiz a graduação e o mestrado.', 'Federal University of Pará, in Belém, where I did my B.Sc. and an M.Sc.'] },
  { id: 'verzel', h: 26, word: 'Verzel', cap: ['Backend & IA', 'Backend & AI'], about: ['Empresa de desenvolvimento de software onde atuei no back-end e em IA.', 'Software development company where I worked on back end and AI.'] },
  { word: 'Lunella', cap: ['Agentes de IA', 'AI agents'], about: ['Plataforma de agentes de IA, com agentes de voz e microsserviços na AWS.', 'AI agent platform, with voice agents and microservices on AWS.'] },
  { id: 'otensor', h: 30, word: 'Otensor', cap: ['Fundador', 'Founder'], about: ['Minha plataforma de automação IoT, com ESP32, Raspberry Pi e AWS.', 'My IoT automation platform, with ESP32, Raspberry Pi and AWS.'] },
  { id: 'piracanjuba', h: 34, cap: ['Engenharia', 'Engineering'], about: ['Indústria brasileira de laticínios.', 'Brazilian dairy company.'] },
  { id: 'dow', h: 30, cap: ['Manutenção elétrica', 'Electrical maintenance'], about: ['Multinacional química e de materiais.', 'Multinational chemicals and materials company.'] },
  { id: 'eletrobras', h: 24, cap: ['Estágio · UHE Tucuruí', 'Intern · Tucuruí plant'], about: ['Grande empresa de energia elétrica do Brasil; estágio na usina hidrelétrica de Tucuruí.', 'A major Brazilian power utility; internship at the Tucuruí hydroelectric plant.'] },
  { id: 'ibge', h: 28, cap: ['Pesquisa de campo', 'Field research'], about: ['Instituto Brasileiro de Geografia e Estatística, órgão oficial de estatística do país.', 'Brazilian Institute of Geography and Statistics, the official statistics agency.'] },
  { id: 'udemy', h: 26, word: 'Udemy', cap: ['Instrutor', 'Instructor'], about: ['Plataforma de cursos online, onde publiquei cursos.', 'Online course platform, where I publish courses.'] },
  { id: 'oracle-one', h: 34, cap: ['Formação · alumni', 'Training · alumni'], about: ['Oracle Next Education, programa de formação em tecnologia da Oracle com a Alura.', 'Oracle Next Education, Oracle’s tech training program with Alura.'] },
];

export const TrustBand: React.FC<{ lang: Language }> = ({ lang }) => {
  const pt = lang === 'pt';
  return (
    <div>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase',
        color: 'var(--fg-soft)', marginBottom: 26, display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <span>{pt ? 'Onde atuei' : "Where I've worked"}</span>
        <span aria-hidden="true" style={{ flex: 1, height: 1, background: 'var(--line)' }} />
      </div>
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
// As mesmas quatro frentes do Foco. Só ferramentas com logo; conceitos ficam nos chips.

const STACK: { k: [string, string]; ids: string[] }[] = [
  // Cada grupo vai do que mais uso e tenho mais familiaridade (pelos projetos e pela experiência) ao mais ocasional
  { k: ['ML & MLOps', 'ML & MLOps'], ids: ['python', 'pytorch', 'mlflow', 'dvc', 'scikitlearn', 'numpy', 'pandas', 'scipy', 'jupyter', 'tensorflow', 'opencv', 'keras', 'apachespark', 'streamlit', 'plotly'] },
  { k: ['IA, agentes & APIs', 'AI, agents & APIs'], ids: ['fastapi', 'pydantic', 'pytest', 'claude', 'openai', 'langchain', 'crewai', 'elevenlabs', 'vapi', 'googlegemini', 'cursor', 'react', 'flask', 'ollama', 'postman'] },
  { k: ['Cloud, back-end & DevOps', 'Cloud, back end & DevOps'], ids: ['aws', 'docker', 'linux', 'githubactions', 'git', 'bitbucket', 'postgresql', 'redis', 'nginx', 'java', 'quarkus', 'graphql', 'typescript', 'ubuntu', 'supabase'] },
  { k: ['Sistemas físicos & pesquisa', 'Physical systems & research'], ids: ['matlab', 'px4', 'espressif', 'aeropendulo', 'raspberrypi', 'mqtt', 'arduino', 'latex', 'c', 'cplusplus', 'platformio', 'eclipsemosquitto', 'sqlite', 'notebooklm', 'threedotjs'] },
];


// Tile com balão de resumo (hover e foco).
const StackTile: React.FC<{ id: string; pt: boolean }> = ({ id, pt }) => (
  <NoteHost id={`stack-${id}`} className="stack-tile brand-host" note={STACK_NOTES[id]?.[pt ? 0 : 1]}>
    <BrandMark id={id} height={id === 'aws' ? 34 : id === 'px4' ? 24 : id === 'aeropendulo' ? 34 : 28} maxWidth={64} />
    <span className="stack-name">{BRANDS[id]?.name}</span>
  </NoteHost>
);

export const StackGrid: React.FC<{ lang: Language }> = ({ lang }) => {
  const pt = lang === 'pt';
  return (
    <div style={{ marginTop: 'clamp(36px,5vw,56px)' }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase',
        color: 'var(--fg-soft)', marginBottom: 22, display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <span>{pt ? 'Stack do dia a dia' : 'Everyday stack'}</span>
        <span aria-hidden="true" style={{ flex: 1, height: 1, background: 'var(--line)' }} />
      </div>
      <div className="stack-groups">
        {STACK.map((g, gi) => (
          <motion.div key={g.k[0]}
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.55, delay: gi * 0.06 }}
          >
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--accent)', marginBottom: 12,
              display: 'flex', justifyContent: 'space-between',
            }}>
              <span>{g.k[pt ? 0 : 1]}</span>
              <span style={{ color: 'var(--fg-soft)' }}>{String(g.ids.length).padStart(2, '0')}</span>
            </div>
            <div className="stack-tiles">
              {g.ids.map(id => (
                <StackTile key={id} id={id} pt={pt} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
