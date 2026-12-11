import { FlowSpec } from './FlowGraph';

// ─── Fluxos animados dos cards de projeto (mesmo desenho da FIG.02) ─────────────
// Área de cerca de 530×152 px no desktop e 295×152 px no celular: duas faixas de nós
// (y ≈ 0,26 e 0,72) com rótulo embaixo, ou pilhas de três com rótulo à direita (side).
// `at` = ms em que o nó acende; uma partícula leva 750 ms por conexão.

export const PROJECT_FLOWS: Record<string, FlowSpec> = {
  'secure-agentic-supply-chain': {
    nodes: [
      { id: 'q',     at: 0,    name: ['PERGUNTA', 'QUESTION'], short: ['PERGUNTA', 'QUESTION'], sub: ['com CPF do cliente', 'with a customer CPF'], pos: [0.04, 0.24] },
      { id: 'doc',   at: 450,  name: ['DOCUMENTO', 'DOCUMENT'], short: ['DOC', 'DOC'], sub: ['com injeção de prompt', 'with a prompt injection'], pos: [0.04, 0.72] },
      { id: 'guard', at: 1250, name: ['GUARDRAIL', 'GUARDRAIL'], sub: ['PII → pseudônimo', 'PII → pseudonym'], pos: [0.36, 0.48], big: true },
      { id: 'llm',   at: 2150, name: ['LLM', 'LLM'], sub: ['vê só <CPF_1>', 'sees only <CPF_1>'], pos: [0.66, 0.24] },
      { id: 'block', at: 2350, name: ['BLOQUEADO', 'BLOCKED'], short: ['BARRADO', 'BLOCKED'], sub: ['antes do modelo', 'before the model'], neg: true, pos: [0.66, 0.72] },
      { id: 'out',   at: 3050, name: ['RESPOSTA', 'ANSWER'], sub: ['9 ameaças testadas', '9 threats tested'], ring: true, big: true, pos: [0.95, 0.24] },
    ],
    edges: [
      { a: 'q',     b: 'guard', at: 150,  tag: ['CPF 529.982…', 'CPF 529.982…'], tagMuted: true },
      { a: 'doc',   b: 'guard', at: 500 },
      { a: 'guard', b: 'llm',   at: 1400, tag: ['<CPF_1>', '<CPF_1>'] },
      { a: 'guard', b: 'block', at: 1600, neg: true },
      { a: 'llm',   b: 'out',   at: 2300 },
    ],
    aria: [
      'Fluxo animado: a pergunta com CPF e um documento com injeção de prompt passam pelo guardrail; o LLM recebe só o pseudônimo e a injeção é barrada antes do modelo.',
      'Animated flow: a question with a CPF and a document with a prompt injection go through the guardrail; the LLM receives only the pseudonym and the injection is blocked before the model.',
    ],
  },

  rastro: {
    nodes: [
      { id: 'comp',  at: 0,    name: ['RECLAMAÇÃO', 'COMPLAINT'], short: ['QUEIXA', 'CLAIM'], sub: ['lote voltou com defeito', 'defective batch'], pos: [0.04, 0.48] },
      { id: 'agent', at: 900,  name: ['AGENTE · LANGGRAPH', 'AGENT · LANGGRAPH'], short: ['AGENTE', 'AGENT'], sub: ['agente 33/40 · fixo 39/40', 'agent 33/40 · fixed 39/40'], big: true, above: true, pos: [0.3, 0.48] },
      { id: 'erp',   at: 1850, name: ['CRM · ERP', 'CRM · ERP'], sub: ['entrega → lote', 'delivery → batch'], pos: [0.55, 0.22] },
      { id: 'mnt',   at: 2050, name: ['MANUTENÇÃO', 'MAINTENANCE'], short: ['MANUT.', 'MAINT.'], sub: ['notas da semana', "that week's notes"], pos: [0.55, 0.72] },
      { id: 'check', at: 2950, name: ['CITAÇÕES', 'CITATIONS'], short: ['FATOS', 'FACTS'], sub: ['fato a fato', 'fact by fact'], pos: [0.72, 0.48] },
      { id: 'out',   at: 3750, name: ['HUMANO', 'HUMAN'], sub: ['aprova o laudo', 'signs off'], ring: true, big: true, pos: [0.95, 0.48] },
    ],
    edges: [
      { a: 'comp',  b: 'agent', at: 150, tag: ['lote 4471', 'batch 4471'], tagMuted: true },
      { a: 'agent', b: 'erp',   at: 1100 },
      { a: 'agent', b: 'mnt',   at: 1300 },
      { a: 'erp',   b: 'check', at: 2000 },
      { a: 'mnt',   b: 'check', at: 2200 },
      { a: 'check', b: 'out',   at: 3000 },
    ],
    aria: [
      'Fluxo animado: a reclamação chega ao agente LangGraph, que consulta CRM, ERP e as notas de manutenção; cada fato citado é conferido e uma pessoa aprova o relatório. Em 40 casos, o agente acertou 33 e um pipeline fixo, 39.',
      'Animated flow: the complaint reaches the LangGraph agent, which queries CRM, ERP and maintenance notes; every cited fact is checked and a person approves the report. On 40 cases the agent got 33 right and a fixed pipeline 39.',
    ],
  },

  'vibration-anomaly': {
    nodes: [
      { id: 'sensor', at: 0,    name: ['SENSOR 07', 'SENSOR 07'], short: ['SENSOR', 'SENSOR'], sub: ['velocidade RMS', 'RMS velocity'], pos: [0.04, 0.48] },
      { id: 'nginx',  at: 900,  name: ['NGINX', 'NGINX'], sub: ['balanceia', 'load balancer'], pos: [0.25, 0.48] },
      { id: 'r1',     at: 1850, name: ['', ''], pos: [0.45, 0.17] },
      { id: 'r2',     at: 1950, name: ['API × 3', 'API × 3'], sub: ['modelos no S3', 'models in S3'], side: true, pos: [0.45, 0.48] },
      { id: 'r3',     at: 2050, name: ['', ''], pos: [0.45, 0.79] },
      { id: 'redis',  at: 2950, name: ['REDIS', 'REDIS'], sub: ['estado do alerta', 'alert state'], pos: [0.73, 0.48] },
      { id: 'alert',  at: 3750, name: ['ALERTA', 'ALERT'], sub: ['z > 3,5 · escala', 'z > 3.5 · escalates'], ring: true, big: true, pos: [0.95, 0.48] },
    ],
    edges: [
      { a: 'sensor', b: 'nginx', at: 150, tag: ['7,8 mm/s', '7.8 mm/s'], tagMuted: true },
      { a: 'nginx',  b: 'r1',    at: 1100 },
      { a: 'nginx',  b: 'r2',    at: 1200 },
      { a: 'nginx',  b: 'r3',    at: 1300 },
      { a: 'r1',     b: 'redis', at: 2050 },
      { a: 'r2',     b: 'redis', at: 2150 },
      { a: 'r3',     b: 'redis', at: 2250 },
      { a: 'redis',  b: 'alert', at: 3000, tag: ['z = 4,1', 'z = 4.1'] },
    ],
    aria: [
      'Fluxo animado: a leitura do sensor passa pelo nginx e é distribuída entre três réplicas da API, com modelos no S3; o estado fica no Redis e o alerta dispara quando z passa de 3,5.',
      'Animated flow: the sensor reading goes through nginx and is spread across three API replicas with models in S3; state lives in Redis and the alert fires when z goes above 3.5.',
    ],
  },

  'fraud-detection': {
    nodes: [
      { id: 'tx',      at: 0,    name: ['TRANSAÇÃO', 'TRANSACTION'], short: ['COMPRA', 'TX'], sub: ['cartão', 'card'], pos: [0.04, 0.48] },
      { id: 'score',   at: 900,  name: ['SCORE', 'SCORE'], sub: ['22 ms p95', '22 ms p95'], big: true, pos: [0.3, 0.48] },
      { id: 'ok',      at: 1850, name: ['APROVAR', 'APPROVE'], side: true, pos: [0.57, 0.17] },
      { id: 'rev',     at: 2050, name: ['REVISAR', 'REVIEW'], sub: ['fila do analista', 'analyst queue'], side: true, pos: [0.57, 0.48] },
      { id: 'blk',     at: 2250, name: ['BLOQUEAR', 'BLOCK'], neg: true, side: true, pos: [0.57, 0.79] },
      { id: 'retrain', at: 3200, name: ['RETREINO', 'RETRAIN'], sub: ['gate no MLflow', 'MLflow gate'], ring: true, big: true, pos: [0.95, 0.48] },
    ],
    edges: [
      { a: 'tx',    b: 'score',   at: 150, tag: ['R$ 2.340', 'R$ 2,340'], tagMuted: true },
      { a: 'score', b: 'ok',      at: 1100 },
      { a: 'score', b: 'rev',     at: 1300 },
      { a: 'score', b: 'blk',     at: 1500, neg: true },
      { a: 'rev',   b: 'retrain', at: 2250, tag: ['rótulos', 'labels'] },
      { a: 'blk',   b: 'retrain', at: 2450, neg: true },
    ],
    aria: [
      'Fluxo animado: a transação recebe um score em 22 ms e segue para aprovar, revisar ou bloquear; os rótulos da revisão e dos bloqueios alimentam o retreino, que passa por um gate no MLflow.',
      'Animated flow: the transaction is scored in 22 ms and goes to approve, review or block; labels from review and blocks feed the retraining, which passes an MLflow gate.',
    ],
  },
};
