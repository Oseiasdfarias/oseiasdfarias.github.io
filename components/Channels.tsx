import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { BrandMark } from './BrandMark';
import { Mascots } from './Mascots';
import { OtensorRing } from './OtensorRing';
import { KitIcon, KitIconName } from './KitIcon';

// Seção final "Onde estou online": a consultoria como serviço, o mesmo assunto do otensor em
// dois caminhos (vídeo e profissional) e os demais canais.

type T2 = [string, string]; // [pt, en]
type Channel = { icon: string; name: T2; handle: T2; href: string; desc: T2 };

const PATHS: { tag: T2; title: T2; lead: T2; channels: Channel[] }[] = [
  {
    tag: ['Redes de vídeo', 'Video'],
    title: ['Para entusiastas', 'For enthusiasts'],
    lead: [
      'Uma ideia por vídeo, em linguagem do dia a dia. Dá para acompanhar sem nunca ter programado.',
      'One idea per video, in everyday language. No programming background needed. In Portuguese.',
    ],
    channels: [
      { icon: 'youtube', name: ['YouTube', 'YouTube'], handle: ['@otensor', '@otensor'], href: 'https://www.youtube.com/@otensor',
        desc: ['Todos os vídeos, organizados por série. 1,7 mil inscritos.', 'Every video, organized by series. 1.7k subscribers.'] },
      { icon: 'instagram', name: ['Instagram', 'Instagram'], handle: ['@_otensor', '@_otensor'], href: 'https://www.instagram.com/_otensor/',
        desc: ['Os vídeos em Reels, com stories e conversa nos comentários.', 'The videos as Reels, plus stories and conversation in the comments.'] },
    ],
  },
  {
    tag: ['Profissional', 'Professional'],
    title: ['Para quem decide', 'For decision makers'],
    lead: [
      'Onde um agente de IA vale a pena, quanto custa por mês e que risco traz, sem jargão e sem promessa.',
      'Where an AI agent is worth it, what it costs per month and what risks it brings, with no jargon and no hype.',
    ],
    channels: [
      { icon: 'otensor', name: ['Site e blog', 'Website and blog'], handle: ['otensor.com.br', 'otensor.com.br'], href: 'https://otensor.com.br/',
        desc: ['Artigos sobre onde usar IA, quanto custa e quais são os riscos.', 'Articles on where to use AI, what it costs and what the risks are. In Portuguese.'] },
      { icon: 'linkedin', name: ['LinkedIn', 'LinkedIn'], handle: ['Oséias Farias', 'Oséias Farias'], href: 'https://www.linkedin.com/in/oseiasfarias/',
        desc: ['Minha trajetória, meus projetos e contato direto comigo.', 'My background, my projects and a direct line to me.'] },
      { icon: 'linkedin', name: ['LinkedIn', 'LinkedIn'], handle: ['otensor', 'otensor'], href: 'https://www.linkedin.com/company/otensor-ia/',
        desc: ['A página da consultoria, com publicações sobre gestão, custo e risco de IA.', 'The consultancy page, with posts on managing AI, its cost and its risks.'] },
    ],
  },
];

const PHASES: { icon: KitIconName; name: T2; desc: T2 }[] = [
  { icon: 'target', name: ['Diagnóstico', 'Assessment'],
    desc: ['Onde um agente vale a pena, quanto custa e que riscos traz.', 'Where an agent is worth it, what it costs and what risks it brings.'] },
  { icon: 'agent', name: ['Implantação', 'Implementation'],
    desc: ['O agente funcionando, testado em casos reais da empresa.', 'The agent up and running, tested on real cases from the company.'] },
  { icon: 'signal', name: ['Sustentação', 'Ongoing support'],
    desc: ['Acerto, custo e segurança revistos todo mês.', 'Accuracy, cost and security reviewed every month.'] },
];

const FRONTS: { title: T2; desc: T2 }[] = [
  {
    title: ['Agentes de IA na empresa', 'AI agents for companies'],
    desc: [
      'Para pequenas e médias empresas, em três fases. Dá para parar no fim de qualquer uma.',
      'For small and mid-sized companies, in three phases. You can stop at the end of any of them.',
    ],
  },
  {
    title: ['IA no seu dia a dia', 'AI in your daily work'],
    desc: [
      'Encontros individuais por videochamada, a partir das tarefas reais do seu trabalho.',
      'One-on-one video sessions built around the real tasks in your job.',
    ],
  },
];

const MORE: Channel[] = [
  { icon: 'medium', name: ['Medium', 'Medium'], handle: ['@oseiasfarias', '@oseiasfarias'], href: 'https://medium.com/@oseiasfarias',
    desc: ['Artigos técnicos sobre MLOps, APIs, arquitetura de sistemas e pesquisa.', 'Technical articles on MLOps, APIs, system architecture and research.'] },
  { icon: 'udemy', name: ['Udemy', 'Udemy'], handle: ['2 cursos', '2 courses'], href: 'https://www.udemy.com/course/python-iniciante-passo-a-passo/',
    desc: ['Python para iniciantes: mais de 2.100 alunos, notas 4,4 e 4,7.', 'Python for beginners: 2,100+ students, rated 4.4 and 4.7.'] },
  { icon: 'github', name: ['GitHub', 'GitHub'], handle: ['@oseiasdfarias', '@oseiasdfarias'], href: 'https://github.com/oseiasdfarias',
    desc: ['Projetos open source, experimentos de pesquisa e código dos artigos.', 'Open source projects, research experiments and code from the articles.'] },
];

// O subtítulo da seção usa esta conta, então ela acompanha a lista.
export const CHANNEL_COUNT = PATHS.reduce((n, p) => n + p.channels.length, MORE.length);

const Reveal: React.FC<{ className: string; delay?: number; children: React.ReactNode }> = ({ className, delay = 0, children }) => (
  <motion.div className={className}
    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-30px' }}
    transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
  >{children}</motion.div>
);

const ChannelLink: React.FC<{ c: Channel; i: 0 | 1 }> = ({ c, i }) => (
  <a className="ch-link brand-host" href={c.href} target="_blank" rel="noreferrer">
    <span className="ch-icon" aria-hidden="true">
      {c.icon === 'otensor' ? <OtensorRing size={24} /> : <BrandMark id={c.icon} height={22} maxWidth={26} />}
    </span>
    <span className="ch-link-body">
    <span className="ch-link-head">
      <strong>{c.name[i]}</strong>
      <span className="ch-handle">{c.handle[i]}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </span>
    <span className="ch-link-desc">{c.desc[i]}</span>
    </span>
  </a>
);

export const Channels: React.FC<{ lang: Language }> = ({ lang }) => {
  const pt = lang === 'pt';
  const i = pt ? 0 : 1;
  return (
    <div className="channels">
      <div className="ch-intro">
        <OtensorRing size={76} />
        <p>
        {pt
          ? 'O otensor é meu projeto sobre agentes de IA: como funcionam, quanto custam e onde falham. Falo do mesmo assunto de dois jeitos: em vídeo, para entusiastas de IA, e em conversa de trabalho, para quem decide numa empresa.'
          : 'otensor is my project about AI agents: how they work, what they cost and where they fail. I cover the same subject in two ways: on video, for AI enthusiasts, and in business terms, for people who make decisions at a company.'}
        </p>
      </div>

      <Reveal className="ch-box ch-service">
        <div>
          <span className="badge">{pt ? 'Serviço' : 'Service'}</span>
          <h3>{pt ? 'Consultoria em IA agêntica' : 'Agentic AI consulting'}</h3>
          <p className="ch-lead">
            {pt
              ? 'Presto consultoria para decidir onde a IA vale a pena e colocá-la para funcionar com custo e risco medidos.'
              : 'I offer consulting to work out where AI is worth using and to put it to work with measured cost and risk.'}
          </p>
          <a href="https://otensor.com.br/" target="_blank" rel="noreferrer" className="btn btn-primary">
            {pt ? 'Conhecer a consultoria' : 'See the consulting service'} <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="ch-fronts">
          {FRONTS.map(f => (
            <div key={f.title[1]}>
              <h4>{f.title[i]}</h4>
              <p>{f.desc[i]}</p>
            </div>
          ))}
        </div>
        <div className="ch-flow">
          <span className="ch-flow-label">{pt ? 'Como funciona na empresa' : 'How it works for companies'}</span>
          <ol className="ch-phases">
            {PHASES.map((f, k) => (
              <li key={f.name[1]}>
                <span className="ch-phase-icon"><KitIcon name={f.icon} size={40} /></span>
                <span className="ch-phase-name"><span>{`0${k + 1}`}</span> {f.name[i]}</span>
                <p>{f.desc[i]}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <div className="ch-paths">
        {PATHS.map((p, k) => (
          <Reveal key={p.tag[1]} className={k === 0 ? 'ch-box ch-video' : 'ch-box'} delay={k * 0.08}>
            <span className="badge">{p.tag[i]}</span>
            <h3><span>{p.title[i]}</span></h3>
            <p className="ch-lead">{p.lead[i]}</p>
            <div className="ch-links">
              {p.channels.map(c => <ChannelLink key={c.href} c={c} i={i} />)}
            </div>
            {k === 0 && <Mascots />}
          </Reveal>
        ))}
      </div>

      <div className="ch-more">
        {MORE.map((c, k) => (
          <Reveal key={c.href} className="ch-more-item" delay={k * 0.06}><ChannelLink c={c} i={i} /></Reveal>
        ))}
      </div>
    </div>
  );
};
