import React, { useState, useEffect, useRef, CSSProperties } from 'react';
import { Credentials, CertPlatforms } from './components/Credentials';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sun, Moon, Menu, ArrowUpRight, ArrowRight, ArrowUp, ChevronLeft, ChevronRight, Download, ChevronDown } from 'lucide-react';
import {
  translations, getProjects, getExperience,
  getEducation, getCertifications, getCredentials, getResearch, getPublications,
} from './content';
import { Language, ProjectData } from './types';
// Monta o filho só quando ele chega perto da tela (o 3D baixa o three.js, ~130 KB)
const WhenVisible: React.FC<{ children: React.ReactNode; minHeight?: number }> = ({ children, minHeight = 220 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  return <div ref={ref} style={{ width: '100%', height: '100%', minHeight }}>{on ? children : null}</div>;
};
const Aeropendulo3D = React.lazy(() => import('./components/Aeropendulo3D').then(m => ({ default: m.Aeropendulo3D })));
import { ProjectDiagram } from './components/ProjectDiagram';
import { Certifications } from './components/Certifications';
import { HeroNeural } from './components/HeroNeural';
import { HeroTransformer } from './components/HeroTransformer';
import { GithubActivity } from './components/GithubActivity';
import { MediumPosts } from './components/MediumPosts';
import { TrustBand, StackGrid } from './components/BrandSections';
import { LogoPlate } from './components/BrandMark';
import { LogoMark } from './components/LogoMark';
import { KitIcon, KitIconName } from './components/KitIcon';

// peça do kit que resume cada módulo do Foco e cada pilar do Sobre (mesma ordem de content.ts)
const FOCUS_ICONS: KitIconName[] = ['agent', 'guard', 'pipeline', 'gauge'];
const ABOUT_ICONS: KitIconName[] = ['guard', 'signal', 'servers', 'layers', 'terminal'];
import { AnimatedHeadline, NameWordmark, StrokeText } from './components/HeroType';
import { NoteHost } from './components/Note';
import { SubLabel } from './components/SubLabel';
import { Highlights } from './components/Highlights';
import { TAG_NOTES } from './components/tagNotes';
import { ProjectVisual, hasProjectVisual } from './components/ProjectVisual';
import { LabCard } from './components/LabCard';

// ─── Theme tokens: black & white editorial ──────────────────────────────────
// Light (default): off-white paper and ink. Dark: true black and white. No accent colour:
// emphasis comes from weight, size and contrast, not hue.

const DARK: CSSProperties = {
  '--bg':           '#0b0b0b',
  '--bg2':          '#141413',
  '--panel':        '#141413',
  '--line':         'rgba(255,255,255,.10)',
  '--line-2':       'rgba(255,255,255,.22)',
  '--grid':         'rgba(255,255,255,.025)',
  '--fg':           '#f5f4ef',
  '--fg-muted':     '#b9b8b2',
  '--fg-soft':      '#8b8a85',
  '--accent':       '#f5f4ef',
  '--accent-2':     '#d6d5cf',
  '--glow':         'rgba(255,255,255,.10)',
  '--c-teal':       '#d6d5cf',
  '--c-sky':        '#8b8a85',
  '--c-red':        '#b9b8b2',
  '--c-amber':      '#d6d5cf',
  '--c-violet':     '#b9b8b2',
  '--hud-bg':       'rgba(20,20,19,.94)',
  '--stage-bg':     'rgba(255,255,255,.03)',
  '--mtn-opacity':  '0',
  '--hero-panel':   '#141413',
  '--inset':        '#1a1a19',
  '--series':       '#f5f4ef',
  '--node':         '#1a1a19',
  '--menu':         'rgba(11,11,11,.92)',
} as CSSProperties;

const LIGHT: CSSProperties = {
  '--bg':           '#faf9f5',
  '--bg2':          '#f0eee6',
  '--panel':        '#ffffff',
  '--line':         'rgba(20,20,19,.10)',
  '--line-2':       'rgba(20,20,19,.22)',
  '--grid':         'rgba(20,20,19,.035)',
  '--fg':           '#141413',
  '--fg-muted':     '#5e5d59',
  '--fg-soft':      '#87867f',
  '--accent':       '#141413',
  '--accent-2':     '#3d3d3a',
  '--glow':         'rgba(20,20,19,.07)',
  '--c-teal':       '#3d3d3a',
  '--c-sky':        '#87867f',
  '--c-red':        '#5e5d59',
  '--c-amber':      '#3d3d3a',
  '--c-violet':     '#5e5d59',
  '--hud-bg':       'rgba(255,255,255,.94)',
  '--stage-bg':     '#f0eee6',
  '--mtn-opacity':  '0',
  '--hero-panel':   '#ffffff',
  '--inset':        '#f0eee6',
  '--series':       '#141413',
  '--node':         '#ffffff',
  '--menu':         'rgba(250,249,245,.92)',
} as CSSProperties;

// Rótulo em caixa alta com tracking largo (estilo "CLAUDE CODE TIP")
const caps = (size = 10.5, extra?: CSSProperties): CSSProperties => ({
  fontFamily: "'Space Grotesk', -apple-system, sans-serif",
  fontSize: size + 1.5, fontWeight: 500,
  textTransform: 'uppercase', letterSpacing: '.08em',
  color: 'var(--fg-soft)',
  ...extra,
});

// ─── Typography helpers ───────────────────────────────────────────────────────

const mono = (size: number | string = 12, extra?: CSSProperties): CSSProperties => ({
  fontFamily: "'Space Grotesk', -apple-system, sans-serif",
  fontVariantNumeric: 'tabular-nums',
  fontSize: (typeof size === 'number' ? size + 1 : size) as number,
  ...extra,
});

const serif = (size: number | string = 16, weight = 500, extra?: CSSProperties): CSSProperties => ({
  fontFamily: "'Space Grotesk', sans-serif",
  fontSize: size as number,
  fontWeight: weight,
  letterSpacing: '-0.02em',
  ...extra,
});

// ─── FadeIn wrapper ───────────────────────────────────────────────────────────

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; x?: number }> = ({
  children, delay = 0, x = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: x ? 0 : 16, x: x || 0 }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.65, delay, ease: [0.2, 0.7, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

// ─── Live dot ─────────────────────────────────────────────────────────────────

const LiveDot: React.FC<{ color?: string }> = ({ color = 'var(--accent)' }) => (
  <span style={{
    width: 7, height: 7,
    background: color, display: 'inline-block',
    animation: 'livedot 2s ease-out infinite',
  }} />
);

// ─── Section header ───────────────────────────────────────────────────────────

const SectionHeader: React.FC<{
  num: string; title: string; subtitle?: string;
}> = ({ num, title, subtitle }) => (
  <FadeIn>
    <div style={{
      display: 'flex', alignItems: 'flex-end',
      justifyContent: subtitle ? 'space-between' : 'flex-start',
      gap: 16, marginBottom: 30,
    }}>
      <div>
        <div style={caps(10, { marginBottom: 18, display: 'flex', alignItems: 'center', gap: 14 })}>
          <span style={{ color: 'var(--accent)' }}>{num.replace('§', '')}</span>
          {subtitle && (
            <>
              <span aria-hidden="true" className="kit-axis" style={{ width: 'clamp(24px,6vw,64px)' }} />
              <span>{subtitle.replace(/[[\]]/g, '').trim()}</span>
            </>
          )}
        </div>
        <h2 className="display" style={serif('clamp(34px,4.6vw,64px)' as unknown as number, 300, {
          margin: 0, letterSpacing: '-.045em', lineHeight: 1,
        })}>
          <StrokeText key={title} text={title} stroke={6.5} inView pace={0.07} delay={0.1} track={4} />
        </h2>
      </div>
    </div>
  </FadeIn>
);

// ─── Media Modal ──────────────────────────────────────────────────────────────

interface ModalState { src: string; caption: string; index: number; total: number }

// ── Projeto em detalhe: o card mostra só a ideia; o resto mora aqui ───────────
const ProjectModal: React.FC<{
  proj: ProjectData; pt: boolean; status: string; visual: React.ReactNode;
  pos: string; onClose: () => void; onPrev: () => void; onNext: () => void;
}> = ({ proj, pt, status, visual, pos, onClose, onPrev, onNext }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', fn);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';            // a página não rola por trás
    closeRef.current?.focus();
    return () => { window.removeEventListener('keydown', fn); document.body.style.overflow = overflow; };
  }, [onClose, onPrev, onNext]);

  const section = (label: string, text: string, strong = false) => (
    <div className="pm-block">
      <div style={caps(9.5, { color: 'var(--accent)', marginBottom: 8 })}>{label}</div>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: strong ? 'var(--fg)' : 'var(--fg-muted)' }}>{text}</p>
    </div>
  );

  return (
    <motion.div className="pm-overlay" role="dialog" aria-modal="true" aria-labelledby="pm-title"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
      onClick={onClose}>
      <motion.div className="pm-panel" onClick={e => e.stopPropagation()}
        initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}>
        <div className="pm-head">
          <span style={mono(11, { color: 'var(--fg-soft)' })}>{pos} · {proj.category} · {proj.year}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button type="button" className="pm-icon" onClick={onPrev} aria-label={pt ? 'Projeto anterior' : 'Previous project'}><ChevronLeft size={16} /></button>
            <button type="button" className="pm-icon" onClick={onNext} aria-label={pt ? 'Próximo projeto' : 'Next project'}><ChevronRight size={16} /></button>
            <button type="button" ref={closeRef} className="pm-icon pm-close" onClick={onClose} aria-label={pt ? 'Fechar' : 'Close'}>
              <X size={15} /><span style={mono(10)}>ESC</span>
            </button>
          </div>
        </div>

        <div className="pm-body">
          <div style={mono(11, { color: 'var(--accent)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 })}>
            <span style={{ width: 7, height: 7, background: 'currentColor' }} />{status}
          </div>
          <h3 id="pm-title" style={serif('clamp(26px,3.4vw,38px)' as unknown as number, 500, { margin: '0 0 12px', letterSpacing: '-.025em', lineHeight: 1.08 })}>
            {proj.title}
          </h3>
          {proj.summary && <p style={{ margin: '0 0 22px', fontSize: 16.5, lineHeight: 1.6, color: 'var(--fg)', maxWidth: 680 }}>{proj.summary}</p>}

          <div className="visual-panel pm-visual">{visual}</div>

          {proj.metrics && proj.metrics.length > 0 && (
            <div className="pm-metrics">
              {proj.metrics.map(m => (
                <div key={m.label}>
                  <div style={mono(20, { color: 'var(--fg)', fontWeight: 500 })}>{m.value}</div>
                  <div style={caps(8.5, { letterSpacing: '.14em', marginTop: 4 })}>{m.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="pm-grid">
            {section(pt ? 'Problema' : 'Problem', proj.problem)}
            {section(pt ? 'Solução' : 'Solution', proj.solution)}
          </div>
          {section(pt ? 'Impacto' : 'Impact', proj.impact, true)}

          {proj.diagram && (
            <figure style={{ margin: '26px 0 0' }}>
              <div style={caps(9.5, { marginBottom: 10 })}>{pt ? 'Arquitetura' : 'Architecture'}</div>
              <a href={proj.diagram.src} target="_blank" rel="noreferrer">
                <img src={proj.diagram.src} alt={proj.diagram.caption} loading="lazy"
                  style={{ width: '100%', height: 'auto', maxHeight: 560, objectFit: 'contain', display: 'block', borderRadius: 8, background: '#fff', border: '1px solid var(--line, rgba(0,0,0,.1))' }} />
              </a>
              <figcaption style={{ marginTop: 8, fontSize: 13, lineHeight: 1.5, color: 'var(--fg-soft)' }}>{proj.diagram.caption}</figcaption>
            </figure>
          )}

          <div style={{ marginTop: 26 }}>
            <div style={caps(9.5, { marginBottom: 10 })}>Stack</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {proj.tags.map(tag => (
                <NoteHost key={tag} id={tag} className="tech-tag" note={TAG_NOTES[tag]?.[pt ? 0 : 1]}>{tag}</NoteHost>
              ))}
            </div>
          </div>

          {(proj.link || proj.github) && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 28 }}>
              {proj.link && (
                <a className="btn" href={proj.link} target="_blank" rel="noreferrer">
                  {proj.link.includes('github.com') ? (pt ? 'Abrir repositório' : 'Open repository') : (pt ? 'Abrir documentação' : 'Open documentation')}
                  <ArrowUpRight size={14} />
                </a>
              )}
              {proj.github && proj.github !== proj.link && (
                <a className="btn" href={proj.github} target="_blank" rel="noreferrer">
                  {pt ? 'Código fonte' : 'Source code'} <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const MediaModal: React.FC<{
  modal: ModalState; onClose: () => void; onPrev: () => void; onNext: () => void;
}> = ({ modal, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
        cursor: 'pointer',
      }}
      onClick={onClose}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.92)', backdropFilter: 'blur(10px)' }} />
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }} transition={{ duration: 0.2 }}
        style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 900, width: '100%' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, padding: '0 4px' }}>
          <span style={caps(10, { color: 'var(--accent)' })}>{String(modal.index + 1).padStart(2, '0')} / {String(modal.total).padStart(2, '0')}</span>
          <button onClick={onClose}
            style={{ display: 'flex', alignItems: 'center', gap: 6, ...mono(11, { color: '#999', background: 'none', border: 'none', cursor: 'pointer' }) }}>
            <X size={13} /> ESC
          </button>
        </div>
        <div style={{ width: '100%', border: '1px solid rgba(255,255,255,.18)', overflow: 'hidden', background: '#050505' }}>
          <img src={modal.src} alt={modal.caption}
            style={{ width: '100%', height: 'auto', maxHeight: '72vh', objectFit: 'contain', display: 'block' }} />
        </div>
        <p style={{ ...mono(11, { color: '#888', lineHeight: 1.6, maxWidth: 480, margin: '12px auto 0', textAlign: 'center' }) }}>{modal.caption}</p>
        {modal.total > 1 && (
          <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
            <button onClick={onPrev}
              style={{ ...mono(12, { color: '#999', background: 'none', border: '1px solid rgba(255,255,255,.15)', padding: '6px 12px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }) }}>
              <ChevronLeft size={13} /> prev
            </button>
            <button onClick={onNext}
              style={{ ...mono(12, { color: '#999', background: 'none', border: '1px solid rgba(255,255,255,.15)', padding: '6px 12px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }) }}>
              next <ChevronRight size={13} />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

// ─── Status helpers ───────────────────────────────────────────────────────────

const STATUS_LABELS_PT = ['em construção', 'em produção', 'open source', 'concluído', 'concluído', 'open source'];
const STATUS_LABELS_EN = ['building', 'in production', 'open source', 'shipped', 'shipped', 'open source'];
const STATUS_COLORS    = ['var(--accent-2)', 'var(--accent)', 'var(--fg-muted)', 'var(--fg-soft)', 'var(--fg-soft)', 'var(--fg-muted)'];

// ─── App ──────────────────────────────────────────────────────────────────────

const App: React.FC = () => {
  const [lang,           setLang]           = useState<Language>('en');
  const [darkMode,       setDarkMode]       = useState(false);
  const [activeSection,  setActiveSection]  = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cvMenuOpen,     setCvMenuOpen]     = useState(false);
  const cvMenuRef = useRef<HTMLDivElement>(null);
  const [formStatus,     setFormStatus]     = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [modal,          setModal]          = useState<ModalState | null>(null);
  const [modalMedia,     setModalMedia]     = useState<{ src: string; caption: string }[]>([]);
  const [activeProj,     setActiveProj]     = useState<number | null>(null);
  const [showTopBtn,     setShowTopBtn]     = useState(false);
  const [scrolled,       setScrolled]       = useState(false);
  const [copyStatus,     setCopyStatus]     = useState(false);

  const progressRef = useRef<HTMLDivElement>(null);
  const mountainRef = useRef<HTMLDivElement>(null);

  const openModal  = (media: { src: string; caption: string }[], i: number) => {
    setModalMedia(media);
    setModal({ ...media[i], index: i, total: media.length });
  };
  const closeModal = () => setModal(null);
  const prevMedia  = (media: { src: string; caption: string }[]) =>
    setModal(m => m ? { ...media[(m.index - 1 + m.total) % m.total], index: (m.index - 1 + m.total) % m.total, total: m.total } : null);
  const nextMedia  = (media: { src: string; caption: string }[]) =>
    setModal(m => m ? { ...media[(m.index + 1) % m.total], index: (m.index + 1) % m.total, total: m.total } : null);

  const content    = translations[lang];
  const projects   = getProjects(lang);
  // A animação do topo ilustra o Secure Agentic Supply Chain: o clique abre o projeto
  const openAgenticProject = () => {
    const i = projects.findIndex(p => p.id === 'secure-agentic-supply-chain');
    if (i >= 0) setActiveProj(i);
  };
  const experience = getExperience(lang);
  const education  = getEducation(lang);
  const research   = getResearch(lang);
  const certs      = getCertifications(lang);
  const credentials = getCredentials(lang);
  const pubs       = getPublications(lang);

  const socials = [
    { label: 'GitHub',   href: 'https://github.com/oseiasdfarias/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oseiasfarias/' },
    { label: 'YouTube',  href: 'https://www.youtube.com/@otensor' },
    { label: 'Medium',   href: 'https://medium.com/@oseiasfarias' },
  ];
  // Versões públicas (sem telefone), geradas em /mnt/vms/workspace/cv/cv_ml_mlops_engineer
  const CV_FILES = [
    { lang: 'en' as Language, label: 'English',   href: '/Oseias_Farias_CV_EN.pdf' },
    { lang: 'pt' as Language, label: 'Português', href: '/Oseias_Farias_CV_PT.pdf' },
  ];

  useEffect(() => {
    if (!cvMenuOpen) return;
    const close = (e: MouseEvent) => {
      if (cvMenuRef.current && !cvMenuRef.current.contains(e.target as Node)) setCvMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setCvMenuOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', onKey); };
  }, [cvMenuOpen]);

  // Descrição da FIG.02 (transformer dentro de um agente) para leitores de tela
  const agentFigLabel = lang === 'pt'
    ? 'Animação de um transformer pequeno, treinado de verdade, gerando texto token a token dentro de um agente. A cada token, as cabeças de atenção olham para os tokens anteriores, a atenção e o MLP somam no fluxo residual de cada bloco, e a saída dá a probabilidade de cada token do vocabulário. O modelo escreve uma chamada de ferramenta, get_order A-1042, copiando o número do pedido da pergunta pela atenção; o código confere o argumento, roda a ferramenta e o resultado volta ao texto; o modelo então escreve a resposta, Vou trocar seu pedido. Modelos de fronteira têm perto de cem blocos e vocabulários de centenas de milhares de tokens.'
    : 'Animation of a small, really trained transformer generating text token by token inside an agent. For each token, the attention heads look at the previous tokens, attention and MLP add into the residual stream of each block, and the output gives the probability of every vocabulary token. The model writes a tool call, get_order A-1042, copying the order number from the question through attention; the code checks the argument, runs the tool and the result goes back into the text; the model then writes the answer, I will replace your order. Frontier models have around a hundred blocks and vocabularies of hundreds of thousands of tokens.';
  // Ilustração do projeto (a mesma no card e no modal)
  const projectVisual = (proj: ProjectData) =>
    proj.id === 'lab-virtual' ? (
      <WhenVisible><React.Suspense fallback={null}><Aeropendulo3D /></React.Suspense></WhenVisible>
    ) : hasProjectVisual(proj.id) ? (
      <ProjectVisual id={proj.id!} lang={lang} />
    ) : proj.image ? (
      <img src={proj.image} alt={proj.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    ) : proj.id ? (
      <ProjectDiagram type={proj.id} lang={lang} />
    ) : null;
  const projectStatus = (proj: ProjectData, i: number) =>
    proj.status || ((pt ? STATUS_LABELS_PT : STATUS_LABELS_EN)[i] ?? (pt ? 'concluído' : 'done'));
  const closeProject = React.useCallback(() => {
    setActiveProj(cur => {
      if (cur !== null) {   // o foco volta para o card de onde o modal abriu
        const key = projects[cur]?.id ?? String(cur);
        requestAnimationFrame(() => (document.querySelector(`[data-proj-key="${key}"]`) as HTMLElement | null)?.focus());
      }
      return null;
    });
  }, [projects]);
  const stepProject = React.useCallback((d: number) =>
    setActiveProj(cur => (cur === null ? cur : (cur + d + projects.length) % projects.length)), [projects.length]);

  // Ordem idêntica à das seções na página
  const NAV_ITEMS: { id: string; label: string; drawerOnly?: boolean }[] = [
    { id: 'experience',   label: content.nav.experience },
    { id: 'projects',     label: content.nav.projects },
    { id: 'capabilities', label: content.nav.focus },
    { id: 'research',     label: content.nav.research },
    { id: 'credentials',  label: content.nav.credentials },
    { id: 'education',    label: content.nav.education },
    { id: 'about',        label: content.nav.about },
    { id: 'writing',      label: content.nav.writing },
    { id: 'community',    label: content.nav.community, drawerOnly: true },
    { id: 'contact',      label: content.nav.contact },
  ];

  useEffect(() => {
    const saved     = localStorage.getItem('of_theme3');
    const savedLang = localStorage.getItem('of_lang') as Language | null;
    setDarkMode(saved ? saved === 'dark' : false);
    // Sem escolha salva: português para quem usa o navegador em português, inglês para o resto
    if (savedLang) setLang(savedLang);
    else setLang((navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('of_theme3', next ? 'dark' : 'light');
  };

  const toggleLang = () => {
    const next = lang === 'pt' ? 'en' : 'pt';
    setLang(next);
    localStorage.setItem('of_lang', next);
  };

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 500);
      setScrolled(window.scrollY > 24);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
      }
      // Wallpaper de montanha: forte no hero, esmaece ao rolar para não competir com o texto
      if (mountainRef.current) {
        const t = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
        mountainRef.current.style.opacity = String(1 - t * 0.42);
        mountainRef.current.style.transform = `translateY(${t * 40}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: '-20% 0px -70% 0px' },
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    const form = e.currentTarget;
    try {
      await fetch('https://formsubmit.co/ajax/c110a49cc1ab534d2724eca67e130885', {
        method: 'POST', body: new FormData(form),
      });
      setFormStatus('success');
      form.reset();
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const scrollTo = (id: string) => {
    const go = () => {
      const el = document.getElementById(id);
      if (!el) return;
      // desconta o cabeçalho fixo (o menu do celular já fechou quando isto roda)
      const head = (document.querySelector('.site-header') as HTMLElement | null)?.offsetHeight ?? 64;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - head, behavior: 'smooth' });
    };
    if (mobileMenuOpen) {
      // fecha o menu primeiro: se a página rolar enquanto ele encolhe, a rolagem é cancelada
      setMobileMenuOpen(false);
      window.setTimeout(go, 220);
    } else go();
  };

  const theme = darkMode ? DARK : LIGHT;
  const pt    = lang === 'pt';

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div data-theme-root className={darkMode ? 'theme-dark' : 'theme-light'} style={{
      ...theme,
      background: 'var(--bg)',
      color: 'var(--fg)',
      minHeight: '100vh',
      fontFamily: "'Space Grotesk', -apple-system, sans-serif",
      WebkitFontSmoothing: 'antialiased',
      position: 'relative', isolation: 'isolate',
    }}>

      {/* Progress bar */}
      <div ref={progressRef} id="progress-bar" />


      {/* ── ÍNDICE LATERAL: seções, só em telas largas ───────── */}
      <nav aria-label={pt ? 'Índice' : 'Index'} className="side-index">
        {NAV_ITEMS.filter(it => !it.drawerOnly).map((it, i) => (
          <a key={it.id} href={`#${it.id}`}
            onClick={e => { e.preventDefault(); scrollTo(it.id); }}
            aria-current={activeSection === it.id ? 'true' : undefined}
            className={`side-index-item${activeSection === it.id ? ' is-active' : ''}`}>
            <span className="side-index-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="side-index-label">{it.label}</span>
          </a>
        ))}
      </nav>

      <a href="#top" className="skip-link">{pt ? 'Pular para o conteúdo' : 'Skip to content'}</a>

      {/* ── HEADER ──────────────────────────────────────────── */}
      <header className="site-header" style={{
        position: 'sticky', top: 0, zIndex: 70,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
        background: 'color-mix(in srgb, var(--bg) 94%, transparent)',
        backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
      }}>
        <div style={{
          width: '100%', maxWidth: 1240, minWidth: 0, height: 64,
          padding: '0 clamp(20px,4vw,40px)', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 24,
        }}>
          {/* Logo */}
          <a href="#top"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, color: 'var(--fg)', whiteSpace: 'nowrap', flexShrink: 0 }}>
            <LogoMark className="logo-mark" draw />
            <span className="logo-name" style={serif(18, 600, { letterSpacing: '-.025em' })}>Oséias Farias</span>
          </a>

          {/* Navegação: itens na ordem em que as seções aparecem na página */}
          <nav className="nav-links site-nav" aria-label={pt ? 'Seções' : 'Sections'}>
            {NAV_ITEMS.filter(it => !it.drawerOnly).map(it => {
              const active = activeSection === it.id;
              return (
                <a key={it.id} href={`#${it.id}`} aria-current={active ? 'true' : undefined}
                  onClick={e => { e.preventDefault(); scrollTo(it.id); }}
                  className={`nav-item${active ? ' is-active' : ''}`}>
                  {it.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
            <button onClick={toggleLang} className="hdr-ghost"
              aria-label={pt ? 'Mudar o idioma para inglês' : 'Switch language to Portuguese'} lang={pt ? 'en' : 'pt-BR'}>
              {pt ? 'EN' : 'PT'}
            </button>
            <button onClick={toggleTheme} className="hdr-ghost"
              aria-label={darkMode ? (pt ? 'Usar tema claro' : 'Use light theme') : (pt ? 'Usar tema escuro' : 'Use dark theme')}>
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <div ref={cvMenuRef} style={{ position: 'relative' }}>
              <button className="hdr-btn" aria-haspopup="menu" aria-expanded={cvMenuOpen}
                onClick={() => setCvMenuOpen(o => !o)}>
                <span className="li-full">{content.hero.ctaSecondary}</span><span className="li-short">CV</span> <ChevronDown size={14} />
              </button>
              {cvMenuOpen && (
                <div role="menu" style={{
                  position: 'absolute', right: 0, top: 'calc(100% + 6px)', minWidth: 190, zIndex: 60,
                  background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 12, padding: 6,
                  WebkitBackdropFilter: 'blur(12px)', backdropFilter: 'blur(12px)',
                  boxShadow: '0 12px 28px -10px rgba(0,0,0,.45)',
                }}>
                  {[...CV_FILES].sort((a, b) => (a.lang === lang ? -1 : b.lang === lang ? 1 : 0)).map(f => (
                    <a key={f.lang} role="menuitem" href={f.href} download
                      onClick={() => setCvMenuOpen(false)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                        padding: '9px 10px', borderRadius: 8, textDecoration: 'none',
                        color: 'var(--fg)', fontSize: 13,
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--inset)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                      <span>{f.label} <span style={{ color: 'var(--fg-soft)', fontSize: 11.5 }}>PDF</span></span>
                      <Download size={14} />
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a className="hdr-btn hdr-solid" href="https://www.linkedin.com/in/oseiasfarias/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <span className="li-full">LinkedIn</span><span className="li-short">in</span> <ArrowUpRight size={14} className="li-full" />
            </a>
            {/* Hamburger */}
            <button className="mobile-menu-btn hdr-ghost"
              aria-label={mobileMenuOpen ? (pt ? 'Fechar menu' : 'Close menu') : (pt ? 'Abrir menu' : 'Open menu')}
              aria-expanded={mobileMenuOpen} aria-controls="mobile-nav"
              onClick={() => setMobileMenuOpen(o => !o)}
              style={{ display: 'none' }}>
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile nav drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav" className="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              style={{ borderTop: '1px solid var(--line)', overflow: 'hidden' }}
            >
              <div style={{ padding: '8px clamp(20px,4vw,40px) 16px', display: 'grid', gap: 2 }}>
                {NAV_ITEMS.map((it, i) => {
                  const active = activeSection === it.id;
                  return (
                    <a key={it.id} href={`#${it.id}`}
                      onClick={e => { e.preventDefault(); scrollTo(it.id); }}
                      className={`drawer-item${active ? ' is-active' : ''}`}>
                      <span style={mono(10, { color: 'var(--accent)', minWidth: 22 })}>{String(i).padStart(2, '0')}</span>
                      <span>{it.label}</span>
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* ── MAIN CONTAINER ──────────────────────────────────── */}
      <main id="top" tabIndex={-1} style={{ outline: 'none',
        position: 'relative', zIndex: 1,
        maxWidth: 1240, margin: '0 auto',
        padding: '0 clamp(20px,4vw,40px)',
        backgroundImage: 'linear-gradient(90deg,var(--grid) 1px,transparent 1px), linear-gradient(90deg,transparent calc(50% - 1px),var(--grid) 50%,transparent calc(50% + 1px))',
        backgroundSize: '25% 100%, 100% 100%',
      }}>

        {/* ── HERO ────────────────────────────────────────────── */}
        <section style={{
          position: 'relative',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          minHeight: 'calc(100svh - 60px)',
          padding: 'clamp(14px,4vh,56px) 0 clamp(12px,3vh,40px)',
          borderBottom: '1px solid var(--line)',
        }}>
          <div aria-hidden="true" className="hero-atmosphere">
            <div className={`hero-vignette${darkMode ? '' : ' is-light'}`} />
          </div>
          <div aria-hidden="true" className="hero-coordinate">
            <span className="status-dot" />
            <span>{content.hero.location}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="hero-title"
            style={serif('clamp(34px,min(5.4vw,8vh),76px)' as unknown as number, 600, {
              lineHeight: 1.0, letterSpacing: '-.035em', margin: '0 0 clamp(22px,4.5vh,48px)',
            })}>
            <AnimatedHeadline key={lang} text={content.hero.headline} />
            <span className="hero-focus" style={{
              display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0 .55em',
              marginTop: 'clamp(10px,1.8vh,18px)',
              fontSize: 'clamp(17px,min(2.1vw,3.2vh),30px)', fontWeight: 400,
              letterSpacing: '-.01em', lineHeight: 1.25, color: 'var(--fg-soft)',
            }}>
              {content.hero.focus.map((f, i) => (
                <React.Fragment key={f}>
                  {i > 0 && <span aria-hidden="true" style={{ color: 'var(--accent)' }}>·</span>}
                  <span style={{ whiteSpace: 'nowrap' }}>{f}</span>
                </React.Fragment>
              ))}
            </span>
          </motion.h1>

        <div className="hero-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)',
          gap: 'clamp(20px,3vw,48px)',
          alignItems: 'center',
        }}>

          {/* Left — text */}
          <div>
            {/* Perfil: foto grande + nome, status e ficha técnica */}
            <motion.div
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              className="hero-profile"
              style={{ display: 'flex', alignItems: 'center', gap: 'clamp(18px,2.2vw,28px)', marginBottom: 'clamp(20px,3.5vh,36px)' }}>
              <div className="hero-photo" style={{
                position: 'relative', flexShrink: 0,
                width: 'clamp(116px,min(13vw,19vh),172px)', aspectRatio: '1',
                padding: 5, borderRadius: 0,
                background: 'var(--panel)', border: '1px solid var(--line-2)',
                backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
              }}>
                <div style={{ width: '100%', height: '100%', borderRadius: 0, overflow: 'hidden' }}>
                  <img
                    src="https://github.com/oseiasdfarias.png?size=460"
                    alt="Oséias Farias"
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                    }}
                  />
                </div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={caps(10, { letterSpacing: '.22em', color: 'var(--accent)', marginBottom: 8 })}>
                  {content.hero.kicker}
                </div>
                <div style={serif('clamp(22px,2.2vw,28px)' as unknown as number, 600, { letterSpacing: '-.025em', lineHeight: 1.1, marginBottom: 12 })}>
                  <NameWordmark delay={0.9} />
                </div>
                <div style={{ display: 'grid', gap: 3, ...mono(11.5, { color: 'var(--fg-soft)' }) }}>
                  <div><span>ROLE&nbsp;/ </span><span style={{ color: 'var(--fg-muted)' }}>{pt ? 'AGENTIC AI · ARQUITETURA DE IA · ML' : 'AGENTIC AI · AI ARCHITECTURE · ML'}</span></div>
                  <div><span>STACK/ </span><span style={{ color: 'var(--fg-muted)' }}>PYTHON · BEDROCK · MCP · LANGGRAPH</span></div>
                  <div><span>LOC&nbsp;&nbsp;/ </span><span style={{ color: 'var(--fg-muted)' }}>{content.hero.location}</span></div>
                </div>
              </div>
            </motion.div>


            <motion.p
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
              style={{
                fontSize: 'clamp(14px,min(1.7vw,1.9vh),18px)', lineHeight: 1.55,
                color: 'var(--fg-muted)', maxWidth: 500, margin: '0 0 clamp(12px,2.5vh,26px)',
              }}>
              {content.hero.lede}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.27, ease: [0.2, 0.7, 0.2, 1] }}
              style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="#projects"
                onClick={e => { e.preventDefault(); scrollTo('projects'); }}
                className="btn btn-primary" style={{ height: 42, padding: '0 20px', fontSize: 14 }}>
                {content.hero.ctaPrimary} <ArrowRight size={15} />
              </a>
              <a href={(CV_FILES.find(f => f.lang === lang) ?? CV_FILES[0]).href} download
                className="btn" style={{ height: 42, padding: '0 20px', fontSize: 14 }}>
                {pt ? 'Baixar CV' : 'Download CV'} <Download size={15} />
              </a>
              <a href="#contact"
                onClick={e => { e.preventDefault(); scrollTo('contact'); }}
                className="btn" style={{ height: 42, padding: '0 20px', fontSize: 14 }}>
                {content.nav.contact}
              </a>
            </motion.div>
          </div>

          {/* Right — rede neural viva, solta sobre o fundo */}
          <HeroNeural dark={darkMode} label={pt ? 'Rede neural reconhecendo dígitos escritos à mão: a imagem de um número entra, os neurônios acendem e a saída indica qual número é' : 'Neural network recognizing handwritten digits: the image of a number goes in, neurons light up and the output shows which number it is'} />
        </div>
        </section>

        {/* ── DAG mobile-only (acima das métricas) ───────────── */}
        <div className="mobile-dag" style={{
          padding: 'clamp(24px,5vw,40px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <HeroNeural dark={darkMode} height="clamp(220px,62vw,300px)" label={pt ? 'Rede neural reconhecendo dígitos escritos à mão: a imagem de um número entra, os neurônios acendem e a saída indica qual número é' : 'Neural network recognizing handwritten digits: the image of a number goes in, neurons light up and the output shows which number it is'} />
        </div>

        {/* ── ONDE ATUEI ──────────────────────────────────────── */}
        <section style={{ padding: 'clamp(28px,4vw,44px) 0', borderBottom: '1px solid var(--line)' }}>
          <TrustBand lang={lang} />
        </section>

        {/* ── DESTAQUES EM NÚMEROS ────────────────────────────── */}
        <section style={{ padding: 'clamp(28px,4vw,44px) 0', borderBottom: '1px solid var(--line)' }}>
          <Highlights lang={lang} onGo={scrollTo} />
        </section>

        {/* ── EXPERIENCE §01 ─────────────────────────────────── */}
        <section id="experience" data-section="experience" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader num="§01" title={content.experience.title}
            subtitle={pt ? 'TRAJETÓRIA' : 'TRACK RECORD'} />

          <div style={{ maxWidth: 900 }}>
            {experience.map((exp, i) => (
              <motion.div key={i}
                className="experience-row"
                initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.65, delay: i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
                style={{
                  display: 'grid', gridTemplateColumns: '200px 1fr',
                  gap: 24, padding: '22px 0', borderTop: '1px solid var(--line)',
                }}>
                <div className="experience-period"
                  style={mono(12, { color: 'var(--fg-soft)', paddingTop: 4 })}>
                  {exp.period}
                  {exp.brand && <LogoPlate id={exp.brand} />}
                </div>
                <div>
                  <div style={{
                    display: 'flex', alignItems: 'baseline', gap: 11,
                    flexWrap: 'wrap', marginBottom: 4,
                  }}>
                    <h3 style={serif(19, 500, { margin: 0 })}>{exp.title}</h3>
                    <span className="badge">
                      {exp.type === 'industry'
                        ? (pt ? 'Mercado' : 'Industry')
                        : exp.type === 'volunteer'
                          ? (pt ? 'Voluntário' : 'Volunteer')
                          : (pt ? 'Pesquisa' : 'Research')}
                    </span>
                    {exp.current && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <LiveDot />
                        <span style={mono(10, { color: 'var(--accent)' })}>{pt ? 'atual' : 'current'}</span>
                      </span>
                    )}
                  </div>
                  <p style={{ margin: '0 0 10px', ...mono(12, { color: 'var(--fg-muted)' }) }}>{exp.company}</p>
                  <p style={{ margin: '0 0 12px', fontSize: 14.5, lineHeight: 1.62, color: 'var(--fg-muted)' }}>
                    {exp.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    {exp.tags.map(tag => (
                      <NoteHost key={tag} id={tag} className="chip" note={TAG_NOTES[tag]?.[pt ? 0 : 1]}>{tag}</NoteHost>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── PROJECTS §02 ───────────────────────────────────── */}
        <section id="projects" data-section="projects" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader num="§02" title={content.projects.title} subtitle={content.projects.subtitle} />

          {/* Fluxograma animado do projeto principal, no estilo da rede neural do topo */}
          <FadeIn>
            <figure className="agent-flow-fig" style={{ margin: '0 0 clamp(28px,4vw,44px)' }}>
              <HeroTransformer dark={darkMode} lang={lang} height="var(--fig02-h)" label={agentFigLabel} />
              <figcaption style={{
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                borderTop: '1px solid var(--line)', paddingTop: 12, marginTop: 8,
              }}>
                <span style={mono(11.5, { color: 'var(--fg-soft)', letterSpacing: '.04em' })}>
                  {pt ? 'FIG.02 — UM AGENTE POR DENTRO · O MODELO ESCREVE A CHAMADA, O CÓDIGO CONFERE E EXECUTA'
                      : 'FIG.02 — AN AGENT FROM THE INSIDE · THE MODEL WRITES THE CALL, THE CODE CHECKS AND RUNS IT'}
                </span>
                <button type="button" className="btn" onClick={openAgenticProject}>
                  Secure Agentic Supply Chain <ArrowRight size={14} />
                </button>
              </figcaption>
            </figure>
          </FadeIn>

          <div className="projects-grid">
            {projects.map((proj, i) => (
              <motion.article key={i} data-proj-key={proj.id ?? String(i)} className="mod card-interactive proj-card"
                role="button" tabIndex={0} aria-haspopup="dialog"
                aria-label={`${proj.title} — ${pt ? 'ver detalhes' : 'view details'}`}
                onClick={() => setActiveProj(i)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveProj(i); } }}
                initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
                <span className="modbar" />
                <div className="visual-panel proj-visual">{projectVisual(proj)}</div>
                <div style={mono(11, { color: 'var(--fg-soft)', margin: '18px 0 8px' })}>
                  {proj.category} · {proj.year}
                </div>
                <h3 style={serif(22, 500, { margin: '0 0 10px', letterSpacing: '-.015em', lineHeight: 1.15 })}>
                  {proj.title}
                </h3>
                {proj.summary && <p className="proj-summary">{proj.summary}</p>}
                <span className="proj-more">
                  {pt ? 'Ver projeto' : 'View project'} <ArrowRight size={14} />
                </span>
              </motion.article>
            ))}
          </div>

          {/* Destaque: Roadmap AI Engineer, conteúdo aberto que mantenho (card largo abaixo dos projetos) */}
          <FadeIn>
            <article className="mod roadmap-feature">
              <span className="modbar" />
              <div className="visual-panel roadmap-feature-visual">
                <ProjectVisual id="roadmap-ai-engineer" lang={lang} />
              </div>
              <div className="roadmap-feature-body">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span className="badge">{pt ? 'CONTEÚDO ABERTO' : 'OPEN CONTENT'}</span>
                  <span style={mono(11, { color: 'var(--fg-soft)', display: 'inline-flex', alignItems: 'center', gap: 6 })}>
                    <span className="status-dot" /> {pt ? 'no ar · oseiasdfarias.github.io/roadmap-ai-engineer' : 'live · oseiasdfarias.github.io/roadmap-ai-engineer'}
                  </span>
                </div>
                <h3 style={serif('clamp(26px,3vw,36px)' as unknown as number, 500, { margin: '0 0 12px', letterSpacing: '-.025em', lineHeight: 1.08 })}>
                  Roadmap AI Engineer
                </h3>
                <p style={{ margin: '0 0 20px', fontSize: 15.5, lineHeight: 1.6, color: 'var(--fg-muted)', maxWidth: 560 }}>
                  {pt
                    ? 'Roadmap aberto, em português, para quem quer chegar a AI Engineer: estudo e carreira lado a lado, com linha do tempo em meses, 5 projetos de portfólio em camadas e dicas de estágio, currículo, LinkedIn e entrevistas. Cada tópico tem resumo completo e fontes verificadas; o progresso fica salvo no navegador.'
                    : 'An open roadmap, in Portuguese, for anyone aiming at AI Engineer: study and career side by side, with a timeline in months, 5 layered portfolio projects and tips on internships, résumé, LinkedIn and interviews. Every topic has a full summary and verified sources; progress is saved in the browser.'}
                </p>
                <div className="pm-metrics roadmap-feature-metrics" style={{ marginBottom: 20, borderBottom: 'none' }}>
                  {[
                    { v: '4',  l: pt ? 'níveis' : 'levels' },
                    { v: '5',  l: pt ? 'fases de carreira' : 'career phases' },
                    { v: '55', l: pt ? 'tópicos e dicas' : 'topics and tips' },
                    { v: '69', l: pt ? 'textos revisados' : 'reviewed texts' },
                  ].map(m => (
                    <div key={m.l}>
                      <div style={mono(24, { color: 'var(--fg)', fontWeight: 500 })}>{m.v}</div>
                      <div style={caps(8.5, { letterSpacing: '.14em', marginTop: 4 })}>{m.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a href="https://oseiasdfarias.github.io/roadmap-ai-engineer/" target="_blank" rel="noreferrer"
                    className="btn btn-primary" style={{ height: 42, padding: '0 20px', fontSize: 14 }}>
                    {pt ? 'Abrir o roadmap' : 'Open the roadmap'} <ArrowUpRight size={15} />
                  </a>
                  <a href="https://github.com/Oseiasdfarias/roadmap-ai-engineer" target="_blank" rel="noreferrer"
                    className="btn" style={{ height: 42, padding: '0 20px', fontSize: 14 }}>
                    GitHub <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          </FadeIn>

          <FadeIn>
            <div style={{ marginTop: 24 }}>
              <a href="https://github.com/oseiasdfarias" target="_blank" rel="noreferrer"
                className="btn">
                {content.projects.viewAll} <ArrowRight size={14} />
              </a>
            </div>
          </FadeIn>
        </section>

        {/* ── CAPABILITIES §03 ───────────────────────────────── */}
        <section id="capabilities" data-section="capabilities" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader
            num="§03" title={content.focus.title}
            subtitle={`[ 04 ${pt ? 'MÓDULOS' : 'MODULES'} ]`}
          />
          <div className="capabilities-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(252px,1fr))', gap: 20, alignItems: 'stretch' }}>
            {content.focus.pillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <div className="mod" style={{
                  border: '1px solid var(--line)', borderRadius: 0,
                  background: 'var(--panel)', padding: '24px 22px',
                  display: 'flex', flexDirection: 'column', flex: 1,
                }}>
                  <span className="modbar" />
                  <div style={{
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', marginBottom: 18, ...mono(11),
                  }}>
                    <span style={{ color: 'var(--accent)' }}>[{p.k}]</span>
                    <span style={{ color: 'var(--fg-soft)' }}>M.0{i + 1}</span>
                  </div>
                  <KitIcon name={FOCUS_ICONS[i]} size={56} style={{ marginBottom: 18 }} />
                  <h3 style={serif(22, 500, { margin: '0 0 9px', letterSpacing: '-.01em' })}>{p.t}</h3>
                  <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.6, color: 'var(--fg-muted)' }}>{p.d}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    {p.tags.map(tag => (
                      <NoteHost key={tag} id={tag} className="chip" note={TAG_NOTES[tag]?.[pt ? 0 : 1]}>{tag}</NoteHost>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <StackGrid lang={lang} />
        </section>

        {/* ── METRICS ─────────────────────────────────────────── */}
        <section className="github-strip" style={{
          padding: 'clamp(28px,4vw,44px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <GithubActivity lang={lang} />
        </section>

        {/* ── RESEARCH §04 ───────────────────────────────────── */}
        <section id="research" data-section="research" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader num="§04" title={content.research.title} subtitle={content.research.subtitle} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 20, alignItems: 'stretch' }}>
            {research.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
                // subgrid: as 7 faixas (data, diagrama, título, instituição, texto, laboratório, tags)
                // são compartilhadas entre os cards, então cada parte começa na mesma altura
                style={{ display: 'grid', gridRow: 'span 7', gridTemplateRows: 'subgrid', rowGap: 0 }}
              >
                <div className="mod" style={{
                  border: '1px solid var(--line)', borderRadius: 0,
                  background: 'var(--panel)', padding: '24px 22px',
                  display: 'grid', gridRow: 'span 7', gridTemplateRows: 'subgrid', rowGap: 0,
                }}>
                  <span className="modbar" />
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    marginBottom: 12, ...mono(11, { color: 'var(--fg-soft)' }),
                  }}>
                    <span>{r.period}</span>
                    {r.ongoing && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}>
                        <LiveDot />
                        {content.status.ongoing}
                      </span>
                    )}
                  </div>

                  {/* Diagrama técnico da pesquisa */}
                  {r.id && (r.id === 'ufabc' || r.id === 'ufpa') && (
                    <div className="visual-panel" style={{
                      marginBottom: 16,
                      border: '1px solid var(--line)',
                      borderRadius: 0,
                      overflow: 'hidden',
                      background: 'var(--inset)',
                      height: 258,
                      position: 'relative',
                    }}>
                      <ProjectVisual id={`research:${r.id}`} lang={lang} />
                    </div>
                  )}

                  <h3 style={serif(19, 500, { margin: '0 0 6px', lineHeight: 1.2 })}>{r.title}</h3>
                  <p style={mono(11.5, { color: 'var(--accent)', margin: '0 0 12px' })}>{r.institution}</p>
                  <p style={{ margin: '0 0 14px', fontSize: 14, lineHeight: 1.6, color: 'var(--fg-muted)' }}>
                    {r.description}
                  </p>
                  {r.lab ? <LabCard lab={r.lab} pt={pt} /> : <div />}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignContent: 'start' }}>
                    {r.tags.map(tag => (
                      <NoteHost key={tag} id={tag} className="chip" note={TAG_NOTES[tag]?.[pt ? 0 : 1]}>{tag}</NoteHost>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Publications */}
          <FadeIn>
            <SubLabel>{content.research.publications}</SubLabel>
          </FadeIn>
          {/* mesmo cartão das Certificações, com colunas mais largas e título em até 3 linhas */}
          <div className="cert-grid pub-grid">
            {pubs.map((pub, i) => {
              const body = (
                <>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="cert-title pub-title">{pub.title}</div>
                    <div className="cert-meta">
                      <span className="cert-issuer">{pub.venue}</span>
                      <span aria-hidden="true">·</span>
                      <span style={{ whiteSpace: 'nowrap' }}>{pub.date}</span>
                    </div>
                  </div>
                  {pub.link && <ArrowUpRight size={12} className="cert-arrow" />}
                </>
              );
              return (
                <motion.div key={pub.title}
                  initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}>
                  {pub.link
                    ? <a href={pub.link} target="_blank" rel="noreferrer" className="cert-card" title={pub.title}>{body}</a>
                    : <div className="cert-card is-static" title={pub.title}>{body}</div>}
                </motion.div>
              );
            })}
          </div>

          <FadeIn>
            <div style={{ marginTop: 24 }}>
              <a href="https://oseiasdfarias.github.io/research/" target="_blank" rel="noreferrer"
                className="btn">
                {pt ? 'Site de pesquisa: todas as publicações, Lattes e ORCID' : 'Research site: all publications, Lattes and ORCID'} <ArrowRight size={14} />
              </a>
            </div>
          </FadeIn>
        </section>

        {/* ── CERTIFICATIONS §05 ──────────────────────────────── */}
        <section id="credentials" data-section="credentials" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader num="§05" title={content.nav.credentials}
            subtitle={pt ? 'AWS · DATABRICKS · ANTHROPIC · GOOGLE' : 'AWS · DATABRICKS · ANTHROPIC · GOOGLE'} />
          <Credentials items={credentials} lang={lang} />
        </section>

        {/* ── EDUCATION §06 ──────────────────────────────────── */}
        <section id="education" data-section="education" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader num="§06" title={content.education.title}
            subtitle={pt ? 'FORMAÇÃO' : 'DEGREES'} />

          {/* Degree cards */}
          <div className="edu-grid">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <div className="mod" style={{
                  border: '1px solid var(--line)', borderRadius: 0,
                  background: 'var(--panel)', padding: '24px 22px',
                  display: 'flex', flexDirection: 'column', flex: 1,
                  alignItems: 'flex-start', textAlign: 'left',
                }}>
                  <span className="modbar" />
                  {/* Mesma placa de logo da Experiência */}
                  <div style={{ marginBottom: 18 }}>
                    <LogoPlate id={edu.id === 'oracle' ? 'oracle-one' : edu.id} />
                  </div>
                  <div style={mono(11, { color: 'var(--accent)', marginBottom: 6 })}>
                    {edu.period} · {edu.institution}
                  </div>
                  <h3 style={serif(19, 500, { margin: '0 0 8px', lineHeight: 1.25 })}>{edu.title}</h3>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--fg-muted)', flex: 1 }}>
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <FadeIn>
            <SubLabel>{content.education.certifications}</SubLabel>
          </FadeIn>
          <CertPlatforms lang={lang} />
          <Certifications certs={certs} lang={lang} />
        </section>

        {/* ── ABOUT §07 ──────────────────────────────────────── */}
        <section id="about" data-section="about" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader
            num="§07"
            title={content.about.title}
            subtitle={`[ 04 ${pt ? 'PILARES' : 'PILLARS'} ]`}
          />
          <FadeIn>
            <div className="about-lede">
              <figure className="mark-feature">
                <LogoMark size={132} draw title="Oséias Farias" />
                <figcaption>
                  <span className="mf-k">O</span> {pt ? 'nó' : 'node'}
                  <span className="mf-wire kit-axis" aria-hidden="true" />
                  <span className="mf-k">F</span> {pt ? 'sinal' : 'signal'}
                </figcaption>
              </figure>
              <p style={serif('clamp(20px,2.5vw,28px)' as unknown as number, 400, {
                lineHeight: 1.4, letterSpacing: '-.015em', margin: 0, maxWidth: 900,
                color: 'var(--fg)', borderLeft: '2px solid var(--accent)', paddingLeft: 22,
              })}>
                {content.about.lede}
              </p>
            </div>
          </FadeIn>
          <div className="about-paras-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 20,
          }}>
            {content.about.paras.map((para, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="mod" style={{
                  border: '1px solid var(--line)',
                  borderRadius: 0,
                  background: 'var(--panel)',
                  padding: '24px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}>
                  <span className="modbar" />
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                    <KitIcon name={ABOUT_ICONS[i] ?? 'layers'} size={48} />
                    <span style={mono(11, { color: 'var(--fg-soft)' })}>0{i + 1}</span>
                  </div>
                  <p style={{
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: 'var(--fg-muted)',
                    margin: 0,
                  }}
                    dangerouslySetInnerHTML={{ __html: para }} />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── WRITING §08 ────────────────────────────────────── */}
        <section id="writing" data-section="writing" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader num="§08" title={pt ? 'Artigos' : 'Writing'} subtitle={pt ? 'AWS BUILDER CENTER · MEDIUM' : 'AWS BUILDER CENTER · MEDIUM'} />
          <FadeIn>
            <a href="https://builder.aws.com/content/3Nf4dnA3LmZBFqO9sYoSsJE7mmD/architecting-agentic-systems-on-aws-the-system-around-the-agent"
              target="_blank" rel="noreferrer" className="cert-card" style={{ marginBottom: 28 }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="cert-title pub-title">Architecting agentic systems on AWS: the system around the agent</div>
                <div className="cert-meta">
                  <span className="cert-issuer">AWS Builder Center</span>
                  <span aria-hidden="true">·</span>
                  <span style={{ whiteSpace: 'nowrap' }}>{pt ? 'dez 2026' : 'Dec 2026'}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--fg-muted)', margin: '10px 0 0' }}>
                  {pt
                    ? 'Meu primeiro artigo na comunidade de builders da AWS: o sistema em volta de um agente em produção, com AgentCore, Bedrock Guardrails, execução durável com SQS e Step Functions, aprovação humana e fronteiras de confiança. Três leitores acharam um bug e um limite que eu não tinha previsto, e as correções entraram no artigo.'
                    : 'My first article in the AWS builder community: the system around an agent in production, with AgentCore, Bedrock Guardrails, durable execution with SQS and Step Functions, human approval and trust boundaries. Three readers found a bug and a limit I had missed, and the fixes went into the article.'}
                </p>
              </div>
              <ArrowUpRight size={12} className="cert-arrow" />
            </a>
          </FadeIn>
          <MediumPosts lang={lang} />
        </section>

        {/* ── COMMUNITY §09 ─────────────────────────────────── */}
        <section id="community" data-section="community" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0',
          borderBottom: '1px solid var(--line)',
        }}>
          <SectionHeader
            num="§09"
            title={pt ? 'Onde estou online' : 'Find me online'}
            subtitle={pt ? '[ 04 CANAIS ]' : '[ 04 CHANNELS ]'}
          />
          <div className="community-grid">
            {([
              {
                platform: 'YouTube',
                handle:   '@otensor',
                href:     'https://www.youtube.com/@otensor',
                tag:      'VIDEO',
                desc: pt
                  ? 'Vídeos sobre machine learning, controle inteligente e engenharia de software, do conceito ao código. 1,7 mil inscritos.'
                  : 'Videos on machine learning, intelligent control and software engineering, from concept to code. 1.7k subscribers.',
                cta: pt ? 'Assistir' : 'Watch',
              },
              {
                platform: 'Medium',
                handle:   '@oseiasfarias',
                href:     'https://medium.com/@oseiasfarias',
                tag:      'BLOG',
                desc: pt
                  ? 'Artigos técnicos sobre MLOps, APIs, arquitetura de sistemas e experiências de pesquisa acadêmica.'
                  : 'Technical articles on MLOps, APIs, system architecture and academic research experiences.',
                cta: pt ? 'Ler artigos' : 'Read articles',
              },
              {
                platform: 'Udemy',
                handle:   pt ? '2 cursos' : '2 courses',
                href:     'https://www.udemy.com/course/python-iniciante-passo-a-passo/',
                tag:      'COURSES',
                desc: pt
                  ? 'Cursos de Python para iniciantes, com mais de 2.100 alunos e notas 4,4 e 4,7.'
                  : 'Python courses for beginners, with 2,100+ students and ratings of 4.4 and 4.7.',
                cta: pt ? 'Ver curso' : 'See course',
              },
              {
                platform: 'GitHub',
                handle:   '@oseiasdfarias',
                href:     'https://github.com/oseiasdfarias',
                tag:      'CODE',
                desc: pt
                  ? 'Repositórios de projetos open source, experimentos de pesquisa e código dos vídeos e artigos.'
                  : 'Open source project repos, research experiments and code from videos and articles.',
                cta: pt ? 'Ver projetos' : 'View projects',
              },
            ]).map(({ platform, handle, href, tag, desc, cta }, i) => (
              <motion.div
                key={platform}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <div className="mod" style={{
                  border: '1px solid var(--line)', borderRadius: 0,
                  background: 'var(--panel)', padding: '24px 22px',
                  display: 'flex', flexDirection: 'column', flex: 1,
                }}>
                  <span className="modbar" />
                  <div style={{
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', marginBottom: 20,
                  }}>
                    <span className="badge">{tag}</span>
                    <span style={mono(11, { color: 'var(--fg-soft)' })}>{handle}</span>
                  </div>
                  <h3 style={serif(32, 500, { margin: '0 0 12px', letterSpacing: '-.02em', lineHeight: 1 })}>
                    {platform}
                  </h3>
                  <p style={{ margin: '0 0 24px', fontSize: 14, lineHeight: 1.65, color: 'var(--fg-muted)', flex: 1 }}>
                    {desc}
                  </p>
                  <a
                    href={href} target="_blank" rel="noreferrer"
                    className="btn" style={{ alignSelf: 'flex-start' }}
                  >
                    {cta} <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CONTACT §10 ────────────────────────────────────── */}
        <section id="contact" data-section="contact" style={{
          scrollMarginTop: 70,
          padding: 'clamp(40px,6vw,72px) 0 clamp(48px,7vw,80px)',
        }}>
          <div className="contact-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
            gap: 'clamp(24px,5vw,56px)', alignItems: 'start',
          }}>
            {/* Left — info + socials */}
            <FadeIn>
              <div>
                <div style={caps(10, { marginBottom: 18, display: 'flex', alignItems: 'center', gap: 14 })}>
                  <span style={{ color: 'var(--accent)' }}>10</span>
                  <span aria-hidden="true" className="kit-axis" style={{ width: 'clamp(24px,6vw,64px)' }} />
                  <span>{pt ? 'CONTATO' : 'CONTACT'}</span>
                </div>
                <h2 className="display" style={serif('clamp(34px,4.6vw,64px)' as unknown as number, 300, {
                  margin: '0 0 24px', letterSpacing: '-.045em', lineHeight: 1,
                })}>
                  <StrokeText key={content.contact.title} text={content.contact.title} stroke={6.5} inView pace={0.07} delay={0.1} track={4} />
                </h2>
                <p style={{ margin: '0 0 26px', fontSize: 16.5, lineHeight: 1.6, color: 'var(--fg-muted)', maxWidth: 420 }}>
                  {content.contact.subtitle}
                </p>

                {/* Ação rápida de cópia de e-mail */}
                <div style={{ marginBottom: 24 }}>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText('oseias.dfarias@gmail.com');
                      setCopyStatus(true);
                      setTimeout(() => setCopyStatus(false), 2500);
                    }}
                    className="btn"
                    style={{ gap: 10, fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5 }}
                  >
                    <span>oseias.dfarias@gmail.com</span>
                    <span style={{ color: 'var(--accent)', fontSize: 11 }}>
                      {copyStatus ? (pt ? '✓ Copiado!' : '✓ Copied!') : (pt ? '[Copiar]' : '[Copy]')}
                    </span>
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 16px', fontSize: 14 }}>
                  {socials.map(s => (
                    <React.Fragment key={s.label}>
                      <span style={mono(11, { color: 'var(--fg-soft)', paddingTop: 2 })}>{s.label.slice(0, 2).toUpperCase()}</span>
                      <a className="reglink" href={s.href} target="_blank" rel="noreferrer"
                        style={{ justifySelf: 'start' }}>
                        {s.label} <ArrowUpRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />
                      </a>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Right — form */}
            <FadeIn delay={0.1}>
              <form onSubmit={handleSubmit} className={`glass form-editorial${darkMode ? "" : " paper"}`} style={{
                display: 'flex', flexDirection: 'column', gap: 0, overflow: 'hidden',
              }}>
                <input type="text" name="name" required placeholder={content.contact.name}
                  className="field" />
                <input type="email" name="email" required placeholder={content.contact.email}
                  className="field" />
                <textarea name="message" rows={4} required placeholder={content.contact.message}
                  className="field" style={{ resize: 'vertical' }} />
                <button type="submit" disabled={formStatus === 'sending'} className="btn btn-primary"
                  style={{ margin: 14, height: 44, fontSize: 14 }}>
                  {formStatus === 'sending' ? content.contact.sending : content.contact.send} <ArrowRight size={15} />
                </button>
                {formStatus === 'success' && (
                  <p style={{ margin: 0, padding: '12px 16px', ...mono(12, { color: 'var(--accent)' }) }}>
                    {content.contact.success}
                  </p>
                )}
                {formStatus === 'error' && (
                  <p style={{ margin: 0, padding: '12px 16px', ...mono(12, { color: 'var(--accent)' }) }}>
                    {content.contact.error}
                  </p>
                )}
              </form>
            </FadeIn>
          </div>

        </section>

      </main>{/* end main container */}

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="site-footer">
        <div className="sf-inner">
          <div className="sf-top">
            <div className="sf-brand">
              <LogoMark size={56} draw />
              <p className="sf-name">Oséias Farias</p>
              <p className="sf-role">{content.footer.built}</p>
              <p className="sf-tag">
                {pt
                  ? 'Agentes de IA seguros, com ferramentas, conhecimento e memória, sobre engenharia de ML sólida.'
                  : 'Secure AI agents with tools, knowledge and memory, built on solid ML engineering.'}
              </p>
              <span className="sf-status"><span className="sf-dot" aria-hidden="true" />{pt ? 'Aberto a vagas remotas' : 'Open to remote roles'}</span>
            </div>

            <nav className="sf-col" aria-label={pt ? 'Seções do rodapé' : 'Footer sections'}>
              <p className="sf-h">{pt ? 'Navegar' : 'Navigate'}</p>
              {NAV_ITEMS.filter(it => !it.drawerOnly).map(it => (
                <a key={it.id} href={`#${it.id}`} onClick={e => { e.preventDefault(); scrollTo(it.id); }}>{it.label}</a>
              ))}
            </nav>

            <div className="sf-col">
              <p className="sf-h">{pt ? 'Redes' : 'Elsewhere'}</p>
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="sf-col">
              <p className="sf-h">{pt ? 'Contato' : 'Contact'}</p>
              <a href="mailto:oseias.dfarias@gmail.com">oseias.dfarias@gmail.com</a>
              {CV_FILES.map(f => (
                <a key={f.lang} href={f.href} download>CV · {f.label} <Download size={12} aria-hidden="true" /></a>
              ))}
              <span className="sf-muted">{pt ? 'Brasil · Remoto' : 'Brazil · Remote'}</span>
            </div>
          </div>

          <div className="sf-bottom">
            <span>{content.footer.rights}</span>
            <span>{pt ? 'Feito com React, Vite e Space Grotesk' : 'Built with React, Vite and Space Grotesk'}</span>
          </div>
        </div>
      </footer>

      {/* ── Project modal ─────────────────────────────────────── */}
      <AnimatePresence>
        {activeProj !== null && projects[activeProj] && (
          <ProjectModal
            key="project-modal"
            proj={projects[activeProj]}
            pt={pt}
            status={projectStatus(projects[activeProj], activeProj)}
            visual={projectVisual(projects[activeProj])}
            pos={`${String(activeProj + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`}
            onClose={closeProject}
            onPrev={() => stepProject(-1)}
            onNext={() => stepProject(1)}
          />
        )}
      </AnimatePresence>

      {/* ── Media modal ──────────────────────────────────────── */}
      <AnimatePresence>
        {modal && (
          <MediaModal
            modal={modal}
            onClose={closeModal}
            onPrev={() => prevMedia(modalMedia)}
            onNext={() => nextMedia(modalMedia)}
          />
        )}
      </AnimatePresence>

      {/* ── Back to top ──────────────────────────────────────── */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn btn-icon btn-round"
            style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 50, width: 42, height: 42 }}
            aria-label={pt ? 'Voltar ao topo' : 'Back to top'}
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;
