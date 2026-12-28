import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types';

// ─── Artigos no AWS Builder Center ───────────────────────────────────────────
// Lista única, do mais novo para o mais antigo. O primeiro com `url` vira o destaque;
// os outros vão para a grade e os que ainda não têm `url` aparecem como "em preparação".
// Para publicar um artigo: preencher `url` e `date`. A capa é desenhada pelo código.

const PROFILE = 'https://builder.aws.com/community/@oseiasdfaroas';

type Bi = [pt: string, en: string];
type Article = {
  part: number; title: Bi; excerpt: Bi; topics: string[];
  url?: string; date?: Bi;
};

const ARTICLES: Article[] = [
  {
    part: 3,
    title: ['Como saber se o agente funciona?', 'How do you know the agent works?'],
    excerpt: [
      'Avaliações que conferem o caminho do agente, não só a resposta, e um guardrail medido antes da escolha.',
      'Evals that check the path the agent took, not only the answer, and a guardrail measured before choosing.',
    ],
    topics: ['Evals', 'Guardrails'],
  },
  {
    part: 2, date: ['dez 2026', 'Dec 2026'],
    url: 'https://builder.aws.com/content/3Nf5vAyVR5pFbNtqqdHWQxqaVRj/approvals-as-records-tasks-with-owners-part-2-of-agentic-systems-on-aws',
    title: ['Approvals as Records, Tasks with Owners', 'Approvals as Records, Tasks with Owners'],
    excerpt: [
      'Leitores da parte 1 perguntaram onde fica guardada a aprovação humana. A resposta: decisão e ação gravadas numa só transação, e cada tarefa com um único dono, testado sob falha.',
      'Readers of part 1 asked where a human approval is stored. The answer: decision and action written in a single transaction, and one owner per task, tested under failure.',
    ],
    topics: ['DynamoDB', 'AgentCore', 'Step Functions'],
  },
  {
    part: 1, date: ['dez 2026', 'Dec 2026'],
    url: 'https://builder.aws.com/content/3Nf4dnA3LmZBFqO9sYoSsJE7mmD/architecting-agentic-systems-on-aws-the-system-around-the-agent',
    title: ['The System Around the Agent', 'The System Around the Agent'],
    excerpt: [
      'O que precisa existir em volta de um agente em produção: guardrails, execução durável, aprovação humana e fronteiras de confiança.',
      'What has to exist around an agent in production: guardrails, durable execution, human approval and trust boundaries.',
    ],
    topics: ['AgentCore', 'Bedrock Guardrails', 'SQS'],
  },
];

const asset = (f: string) => `${import.meta.env.BASE_URL}assets/artigos/${f}`;

// Artes do próprio Builder Center (cabeçalho, blocos e selos do perfil).
const art = (f: string) => `${import.meta.env.BASE_URL}assets/aws-builder/${f}`;
// Selos conquistados no perfil, com o nome que aparece lá.
const BADGES = [
  ['selo-first-article.svg', 'First Article'],
  ['selo-idea-influencer.svg', 'Idea Influencer'],
  ['selo-avid-reader.svg', 'Avid Reader'],
];

// ── Banner no padrão de compartilhamento do Builder Center ──
// Fundo preto, trilho com o logo, mosaico no canto e blocos coloridos numa grade de 126 (1200×630).
type Tile = [shape: string, color: string, col: number, row: number, turn?: number]; // col conta da direita
const PINK = '#FF4D8B', BLUE = '#0578FF', GREEN = '#6EE750', PURPLE = '#B052FF', ORANGE = '#FF6200';
const PATTERNS: Tile[][] = [
  [['arco', PURPLE, 0, 0, 180], ['dado', ORANGE, 2, 1], ['curvas', BLUE, 1, 1], ['halteres', GREEN, 3, 2, 90], ['ponto', PINK, 0, 2], ['flor', PURPLE, 2, 3]],
  [['ponto', PINK, 1, 0], ['curvas', BLUE, 0, 0], ['halteres', BLUE, 2, 1], ['arco', GREEN, 0, 1], ['flor', PURPLE, 3, 2], ['dado', ORANGE, 1, 2], ['arco', PINK, 0, 3, 90]],
  [['flor', GREEN, 0, 0], ['arco', ORANGE, 1, 1, 270], ['ponto', PURPLE, 3, 1], ['halteres', PINK, 2, 2], ['curvas', BLUE, 0, 2, 90], ['dado', GREEN, 1, 3]],
];
const mark = (id: string) => art(`marcas.svg#${id}`);
const Tiles: React.FC<{ tiles: Tile[]; right: number; u: number }> = ({ tiles, right, u }) => (
  <>
    {tiles.map(([shape, color, col, row, turn = 0]) => (
      <g key={`${col}-${row}`} transform={`translate(${right - (col + 1) * u} ${row * u})`}>
        <rect width={u} height={u} fill={color} />
        <use href={mark(shape)} width={u} height={u} color="#000" transform={`rotate(${turn} ${u / 2} ${u / 2})`} />
      </g>
    ))}
  </>
);
const Banner: React.FC<{ lines: string[]; foot: string; tiles: Tile[] }> = ({ lines, foot, tiles }) => (
  <svg className="bc-banner" viewBox="0 0 1200 630" aria-hidden="true" focusable="false">
    <rect width="1200" height="630" fill="#000" />
    <Tiles tiles={tiles} right={1200} u={126} />
    <path d="M126 0V630M0 504H1200" stroke="#3a3a3a" strokeWidth="2" />
    <use href={mark('aws')} width={126} height={126} />
    <use href={mark('mosaico')} y={504} width={126} height={126} />
    {lines.map((t, n) => <text key={t} x={176} y={206 + n * 86} fontSize={70}>{t}</text>)}
    <text x={176} y={581} fontSize={38}>{foot}</text>
  </svg>
);

const ArticleCard: React.FC<{ a: Article; i: 0 | 1; featured?: boolean; delay?: number }> = ({ a, i, featured, delay = 0 }) => {
  const pt = i === 0;
  const state = !a.url ? (pt ? 'em preparação' : 'in progress')
    : featured ? (pt ? 'mais recente' : 'latest') : a.date?.[i];
  const body = (
    <>
      <div className="bc-cover">
        <Banner lines={['Agentic', 'Systems', 'on AWS']} foot={`${pt ? 'Parte' : 'Part'} ${a.part}`} tiles={PATTERNS[a.part % PATTERNS.length]} />
      </div>
      <div className="bc-body">
        <div className="bc-meta"><span className="bc-sr">{pt ? 'Parte' : 'Part'} {a.part}</span>{state && <span>{state}</span>}</div>
        <h3 className="bc-title" lang={a.url ? 'en' : undefined}>{a.title[i]}</h3>
        <p className="bc-excerpt">{a.excerpt[i]}</p>
        <div className="bc-foot">
          <span>{a.topics.join(' · ')}</span>
          {a.url && <ArrowUpRight size={16} className="bc-arrow" aria-hidden="true" />}
        </div>
      </div>
    </>
  );
  const cls = `mod bc-card${featured ? ' is-featured' : ''}`;
  return (
    <motion.div className="bc-cell"
      initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {a.url
        ? <a className={cls} href={a.url} target="_blank" rel="noreferrer">{body}</a>
        : <div className={cls}>{body}</div>}
    </motion.div>
  );
};

export const BuilderCenter: React.FC<{ lang: Language }> = ({ lang }) => {
  const pt = lang === 'pt', i = pt ? 0 : 1;
  const [latest, ...older] = ARTICLES.filter(a => a.url);
  const rest = [...older, ...ARTICLES.filter(a => !a.url)];
  return (
    <div className="bc">
      <p className="bc-lead">
        <b lang="en">Agentic Systems on AWS</b>
        {pt
          ? 'Uma série em inglês sobre como levar um agente de IA à produção na AWS.'
          : 'A series on taking an AI agent to production on AWS.'}
      </p>
      <ArticleCard a={latest} i={i} featured />
      <div className="bc-grid">
        {rest.map((a, n) => <ArticleCard key={a.part} a={a} i={i} delay={n * 0.08} />)}
      </div>
      <a className="bc-author" href={PROFILE} target="_blank" rel="noreferrer">
        <span className="bc-top">
          <svg className="bc-rail" viewBox="0 0 64 64" aria-hidden="true"><use href={mark('aws')} width={64} height={64} /></svg>
          <span className="bc-brand"><span>AWS</span> <span>Builder</span> <span>Center</span></span>
          <svg className="bc-tiles" viewBox="0 0 256 192" aria-hidden="true"><Tiles tiles={PATTERNS[1].slice(0, 6)} right={256} u={64} /></svg>
        </span>
        <span className="bc-who">
          <svg className="bc-rail" viewBox="0 0 64 64" aria-hidden="true"><use href={mark('mosaico')} width={64} height={64} /></svg>
          <img src={asset('autor.webp')} alt="" width={96} height={96} loading="lazy" />
          <span className="bc-author-name">
            <b>Oséias D. Farias</b>
            <span>{pt ? 'Autor no AWS Builder Center' : 'Author on AWS Builder Center'}</span>
          </span>
          <span className="bc-author-go">{pt ? 'Ver perfil' : 'View profile'} <ArrowUpRight size={16} className="bc-arrow" aria-hidden="true" /></span>
        </span>
        <span className="bc-badges">
          {BADGES.map(([file, name]) => (
            <span key={file}><img src={art(file)} alt="" width={44} height={44} loading="lazy" /><span lang="en">{name}</span></span>
          ))}
        </span>
      </a>
    </div>
  );
};
