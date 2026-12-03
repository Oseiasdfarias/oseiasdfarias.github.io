import React from 'react';
import { Language } from '../types';
import { FlowGraph, FlowSpec } from './FlowGraph';

// ─── FIG.02: fluxograma animado de um agente, no estilo da rede neural do topo ──
// Mostra o fluxo real do Secure Agentic Supply Chain: a pergunta passa pelo guardrail
// (o CPF vira pseudônimo antes do modelo), o orquestrador chama uma ferramenta por MCP
// com escopo OAuth2, delega a um especialista por A2A (que põe em quarentena um trecho
// envenenado) e consulta a memória; tudo converge na resposta com fontes.
// O desenho fica no FlowGraph, que também anima os cards de projeto.

const SPEC: FlowSpec = {
  nodes: [
    { id: 'user',  at: 0,    name: ['PERGUNTA', 'QUESTION'],          sub: ['com CPF do cliente', 'with a customer CPF'], pos: [0.05, 0.5], posTall: [0.5, 0.05] },
    { id: 'guard', at: 900,  name: ['GUARDRAIL', 'GUARDRAIL'],        sub: ['dado pessoal → pseudônimo', 'personal data → pseudonym'], pos: [0.2, 0.5], posTall: [0.5, 0.19], above: true },
    { id: 'orch',  at: 1800, name: ['ORQUESTRADOR', 'ORCHESTRATOR'],  sub: ['planeja e delega', 'plans and delegates'], big: true, pos: [0.4, 0.5], posTall: [0.5, 0.36], subTall: true },
    { id: 'mcp',   at: 2800, name: ['FERRAMENTA · MCP', 'TOOL · MCP'], sub: ['escopo OAuth2 por ferramenta', 'OAuth2 scope per tool'], pos: [0.62, 0.18], posTall: [0.16, 0.56], above: true },
    { id: 'a2a',   at: 3000, name: ['ESPECIALISTA · A2A', 'SPECIALIST · A2A'], sub: ['busca k-NN nos documentos', 'k-NN search over documents'], pos: [0.62, 0.5], posTall: [0.5, 0.56] },
    { id: 'mem',   at: 3200, name: ['MEMÓRIA', 'MEMORY'],             sub: ['guarda só pseudônimos', 'stores pseudonyms only'], pos: [0.62, 0.82], posTall: [0.84, 0.56] },
    { id: 'quar',  at: 4000, name: ['QUARENTENA', 'QUARANTINE'],      sub: ['injeção de prompt barrada', 'prompt injection blocked'], neg: true, pos: [0.8, 0.82], posTall: [0.84, 0.74] },
    { id: 'out',   at: 4700, name: ['RESPOSTA', 'ANSWER'],            sub: ['com fontes e trace de segurança', 'with sources and a security trace'], big: true, ring: true, pos: [0.92, 0.5], posTall: [0.5, 0.9], subTall: true },
  ],
  edges: [
    { a: 'user',  b: 'guard', at: 150,  tag: ['CPF 123.456.789-09', 'CPF 123.456.789-09'], tagMuted: true },
    { a: 'guard', b: 'orch',  at: 1050, tag: ['PSN_7f3a', 'PSN_7f3a'] },
    { a: 'orch',  b: 'mcp',   at: 1950 },
    { a: 'orch',  b: 'a2a',   at: 2150 },
    { a: 'orch',  b: 'mem',   at: 2350 },
    { a: 'a2a',   b: 'quar',  at: 3150, neg: true },
    { a: 'mcp',   b: 'out',   at: 3850 },
    { a: 'a2a',   b: 'out',   at: 3950 },
    { a: 'mem',   b: 'out',   at: 4050 },
  ],
  aria: [
    'Fluxograma animado de um agente de IA: a pergunta com CPF passa pelo guardrail, que troca o dado pessoal por um pseudônimo; o orquestrador chama uma ferramenta por MCP com escopo OAuth2, delega a um especialista por A2A, que põe em quarentena um trecho com injeção de prompt, e consulta a memória, que guarda só pseudônimos; tudo converge na resposta com fontes e trace de segurança.',
    'Animated flowchart of an AI agent: the question with a CPF goes through the guardrail, which swaps personal data for a pseudonym; the orchestrator calls a tool over MCP with an OAuth2 scope, delegates to an A2A specialist that quarantines a chunk with a prompt injection, and checks memory, which stores only pseudonyms; everything converges into an answer with sources and a security trace.',
  ],
};

export const AgentFlow: React.FC<{ dark: boolean; lang: Language }> = ({ lang }) => (
  <FlowGraph spec={SPEC} lang={lang} variant="figure" className="agent-flow" />
);
