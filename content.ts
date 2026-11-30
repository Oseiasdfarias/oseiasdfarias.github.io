import { Content, CertCategory, ProjectData, ExperienceData, EducationData, CertificationData, CredentialData, Language, ResearchData, PublicationData } from './types';

export const translations: Record<Language, Content> = {
  pt: {
    nav: {
      about:      "Sobre",
      focus:      "Foco",
      experience: "Experiência",
      projects:   "Projetos",
      opensource: "Open Source",
      research:   "Pesquisa",
      writing:    "Artigos",
      education:  "Formação",
      community:  "Comunidade",
      credentials: "Certificações",
      contact:    "Contato",
    },
    hero: {
      kicker:       "Aberto a vagas remotas",
      name:         "Oséias Farias",
      role:         "Agentic AI Engineer · Arquitetura de IA · ML Engineering",
      headline:     "Agentic AI Engineer",
      focus:        ["Sistemas agênticos", "Arquitetura de IA", "IA segura"],
      lede:         "Projeto e construo sistemas de IA agêntica para produção: agentes que usam ferramentas, buscam conhecimento e lembram contexto, com segurança, identidade e dados pessoais tratados na arquitetura, não no prompt. Engenheiro eletricista que migrou para software e IA, uso Machine Learning e MLOps como a base que sustenta esses agentes.",
      ctaPrimary:   "Ver projetos",
      ctaSecondary: "Currículo",
      location:     "Brasil · Remoto",
    },
    about: {
      title: "Sobre",
      lede:  "Engenheiro eletricista que migrou para software e IA. Meu foco é IA agêntica: como agentes usam ferramentas, conhecimento e memória com segurança, e como a arquitetura em volta deles se sustenta em produção. Comecei em plantas industriais, por isso me importo com o sistema inteiro, não só com o modelo.",
      paras: [
        "<strong>Arquitetura agêntica:</strong> no <strong>Secure Agentic Supply Chain</strong> recriei os seis desafios do laboratório <strong>AWS Agentic AI</strong> (microcredencial conquistada) com orquestrador e especialista, ferramentas por <strong>MCP</strong>, delegação por <strong>A2A</strong>, RAG e memória no padrão do <strong>Bedrock AgentCore</strong>, e com o que um sistema real precisa: guardrails com trilha de segurança, dados pessoais pseudonimizados antes do modelo (LGPD), escopo OAuth2 por ferramenta e rede sem saída para a internet. Cada ameaça tem teste de ataque.",
        "<strong>Pesquisa aplicada (UFABC, projeto financiado pela AFOSR):</strong> num supervisor com <strong>agentes LLM</strong> para um conversor de energia, construí a <strong>memória de casos (RAG)</strong>, que recupera falhas parecidas e reaproveita a receita já validada, cortando 76% das chamadas ao LLM, e a <strong>planta simulada</strong> no Simulink, em software-in-the-loop, com a detecção de falhas (<strong>filtro de Kalman</strong> UKF e CUSUM) e a ligação ao supervisor por ZeroMQ e MQTT. 1º autor no <strong>CBA 2026</strong>.",
        "<strong>Produção (Verzel):</strong> como <strong>Desenvolvedor Backend & IA</strong>, entreguei funções de voz com IA e integrações multi-tenant na plataforma de agentes <strong>Lunella</strong>, com Java (Quarkus), Vue.js e AWS serverless. Cada cliente conecta a própria conta de voz, com a chave criptografada, e integrei agentes de voz para atendimento por telefone, numa plataforma de mais de 9 microsserviços.",
        "<strong>Machine Learning como base:</strong> serviço de detecção de anomalias em vibração escalado em réplicas, com modelos no S3 e estado no Redis, que me levou à etapa final do processo de ML Engineering da <strong>Tractian</strong> (top 5%). Mantenho o <strong>Youfy</strong>, laboratório de MLOps com DVC e MLflow, e publiquei no PyPI o <strong>glassllm</strong>, um Transformer em NumPy em que se vê cada cálculo de um LLM.",
        "<strong>Ferramentas do dia a dia:</strong> trabalho em <strong>Linux</strong> tanto em IA, ML, deep learning e ciência de dados quanto na pesquisa do mestrado, com <strong>Docker</strong>, <strong>AWS</strong> e CI/CD com <strong>GitHub Actions</strong>. Uso MATLAB e Simulink para controle, Python para modelos e serviços, Shell para automação, Git para versionar tudo e Claude Code como parte do fluxo de desenvolvimento, do código aos testes.",
      ],
    },
    focus: {
      title:    "No que sou forte",
      subtitle: "IA agêntica à frente, com engenharia sólida por baixo",
      pillars: [
        { k: "IA agêntica", t: "Agentes que usam ferramentas e conhecimento", d: "Agentes LLM com ferramentas reais por MCP, delegação entre agentes por A2A, RAG com memória de casos e memória de longo prazo no padrão do AgentCore. Orquestração com Strands, LangGraph, CrewAI e LangChain, e agentes de voz multi-tenant em produção.", tags: ["Strands Agents", "MCP", "A2A", "LangGraph", "RAG", "CrewAI", "LangChain"] },
        { k: "Arquitetura de IA", t: "Segura, testada e pronta para a AWS", d: "Guardrails no padrão Bedrock com trilha de segurança, dados pessoais pseudonimizados antes do modelo (LGPD), OAuth2 com escopo por ferramenta, rede isolada e Clean Architecture. Serverless e orientada a eventos na AWS (Lambda, SQS, DynamoDB), seguindo os contratos do Bedrock AgentCore.", tags: ["Bedrock AgentCore", "Guardrails", "OAuth2", "LGPD", "AWS Lambda", "Terraform", "Docker"] },
        { k: "ML Engineering & MLOps", t: "A base que sustenta os agentes", d: "Dados versionados (DVC), treino reprodutível rastreado no MLflow, registro de modelos com portão de promoção e serving que recusa entradas fora da especificação. Serviço de inferência em réplicas atrás de nginx, com modelos no S3 e estado no Redis. Testes automatizados e CI.", tags: ["Python", "PyTorch", "MLflow", "DVC", "Pytest", "Redis", "nginx"] },
        { k: "Sistemas físicos", t: "Do sensor à nuvem", d: "Controle e detecção de falhas (LQR, H∞, Kalman, CUSUM), Simulink com software-in-the-loop e hardware-in-the-loop, firmware em ESP32 e telemetria MQTT. Montei um quadricóptero completo com PX4, telemetria e rádio, testado em voo.", tags: ["Simulink", "HIL", "PX4", "ESP32", "MQTT", "FPGA/FPAA"] },
      ],
    },
    research: {
      title:        "Pesquisa",
      subtitle:     "Onde aprofundo método e teoria",
      publications: "Publicações",
    },
    experience: {
      title:    "Experiência",
      subtitle: "Da bancada de engenharia à IA agêntica",
    },
    projects: {
      title:    "Projetos",
      subtitle: "Problema → solução → impacto",
      viewAll:  "Ver tudo no GitHub",
      labels:   { problem: "Problema", solution: "Solução", impact: "Impacto" },
    },
    opensource: {
      title:    "Open Source",
      subtitle: "Biblioteca mantida por mim",
    },
    education: {
      title:          "Formação",
      certifications: "Certificações",
    },
    contact: {
      title:    "Vamos conversar",
      subtitle: "Estou aberto a oportunidades em AI Engineering e arquitetura de sistemas agênticos, com Machine Learning e MLOps como complemento, além de parcerias técnicas. Minha caixa de entrada está sempre aberta.",
      name:     "Nome",
      email:    "Email",
      message:  "Mensagem",
      send:     "Enviar mensagem",
      sending:  "Enviando…",
      success:  "Mensagem recebida! Retorno em breve.",
      error:    "Algo deu errado. Tente novamente.",
    },
    footer: {
      rights: "© 2026 Oséias Farias",
      built:  "Agentic AI Engineer · Arquitetura de IA",
    },
    status: {
      ongoing: "Em andamento",
    },
  },

  en: {
    nav: {
      about:      "About",
      focus:      "Focus",
      experience: "Experience",
      projects:   "Projects",
      opensource: "Open Source",
      research:   "Research",
      writing:    "Writing",
      education:  "Education",
      community:  "Community",
      credentials: "Certifications",
      contact:    "Contact",
    },
    hero: {
      kicker:       "Open to remote roles",
      name:         "Oséias Farias",
      role:         "Agentic AI Engineer · AI Architecture · ML Engineering",
      headline:     "Agentic AI Engineer",
      focus:        ["Agentic systems", "AI architecture", "Secure AI"],
      lede:         "I design and build agentic AI systems for production: agents that use tools, retrieve knowledge and remember context, with security, identity and personal data handled in the architecture, not in the prompt. Electrical engineer turned software and AI engineer; machine learning and MLOps are the foundation those agents stand on.",
      ctaPrimary:   "View projects",
      ctaSecondary: "CV",
      location:     "Brazil · Remote",
    },
    about: {
      title: "About",
      lede:  "Electrical engineer who moved into software and AI. My focus is agentic AI: how agents use tools, knowledge and memory safely, and how the architecture around them holds up in production. I started in industrial plants, so I care about the whole system, not only the model.",
      paras: [
        "<strong>Agentic architecture:</strong> in <strong>Secure Agentic Supply Chain</strong> I rebuilt the six challenges of the <strong>AWS Agentic AI</strong> lab (microcredential earned) with an orchestrator and a specialist, tools over <strong>MCP</strong>, delegation over <strong>A2A</strong>, RAG and memory shaped like <strong>Bedrock AgentCore</strong>, plus what a real system needs: guardrails with a security trace, personal data pseudonymized before the model (LGPD), an OAuth2 scope per tool and a network with no route out. Every threat has an attack test.",
        "<strong>Applied research (UFABC, AFOSR-funded project):</strong> in a supervisor where <strong>LLM agents</strong> close the loop with a power converter, I built the <strong>case memory (RAG)</strong>, which retrieves similar faults and reuses the already validated recipe, cutting LLM calls by 76%, and the <strong>simulated plant</strong> in Simulink, in software-in-the-loop, with its fault detection (an <strong>unscented Kalman filter</strong> and CUSUM) and its link to the supervisor over ZeroMQ and MQTT. First author at <strong>CBA 2026</strong>.",
        "<strong>Production (Verzel):</strong> as a <strong>Backend & AI Developer</strong>, I delivered voice AI features and multi-tenant integrations for <strong>Lunella</strong>, an AI agent platform, with Java (Quarkus), Vue.js and AWS serverless. Each client connects its own voice account, with the key stored encrypted, and I integrated voice agents for phone support, on a platform of 9+ microservices.",
        "<strong>Machine learning as the foundation:</strong> a vibration anomaly detection service scaled across replicas, with models in S3 and state in Redis, which took me to the final stage of <strong>Tractian</strong>'s ML Engineering hiring process (top 5%). I maintain <strong>Youfy</strong>, an MLOps lab with DVC and MLflow, and published <strong>glassllm</strong> on PyPI, a NumPy Transformer where you see every calculation of an LLM.",
        "<strong>Everyday tools:</strong> I work on <strong>Linux</strong> for AI, ML, deep learning and data science as well as for my master's research, with <strong>Docker</strong>, <strong>AWS</strong> and CI/CD with <strong>GitHub Actions</strong>. I use MATLAB and Simulink for control, Python for models and services, Shell for automation, Git for versioning everything and Claude Code as part of my development workflow, from code to tests.",
      ],
    },
    focus: {
      title:    "What I'm strong at",
      subtitle: "Agentic AI first, with solid engineering underneath",
      pillars: [
        { k: "Agentic AI", t: "Agents that use tools and knowledge", d: "LLM agents with real tools over MCP, agent-to-agent delegation over A2A, RAG with case memory and long-term memory shaped like AgentCore. Orchestration with Strands, LangGraph, CrewAI and LangChain, and multi-tenant voice agents in production.", tags: ["Strands Agents", "MCP", "A2A", "LangGraph", "RAG", "CrewAI", "LangChain"] },
        { k: "AI architecture", t: "Secure, tested and AWS-ready", d: "Bedrock-style guardrails with a security trace, personal data pseudonymized before the model (LGPD), an OAuth2 scope per tool, network isolation and Clean Architecture. Serverless and event-driven on AWS (Lambda, SQS, DynamoDB), following the Bedrock AgentCore contracts.", tags: ["Bedrock AgentCore", "Guardrails", "OAuth2", "LGPD", "AWS Lambda", "Terraform", "Docker"] },
        { k: "ML Engineering & MLOps", t: "The foundation under the agents", d: "Versioned data (DVC), reproducible training tracked in MLflow, a model registry with a promotion gate and serving that rejects inputs outside the spec. Inference service on replicas behind nginx, with models in S3 and state in Redis. Automated tests and CI.", tags: ["Python", "PyTorch", "MLflow", "DVC", "Pytest", "Redis", "nginx"] },
        { k: "Physical systems", t: "From sensor to cloud", d: "Control and fault detection (LQR, H∞, Kalman, CUSUM), Simulink with software-in-the-loop and hardware-in-the-loop, ESP32 firmware and MQTT telemetry. I built a full PX4 quadcopter with telemetry and radio, and flew it.", tags: ["Simulink", "HIL", "PX4", "ESP32", "MQTT", "FPGA/FPAA"] },
      ],
    },
    research: {
      title:        "Research",
      subtitle:     "Where I deepen method and theory",
      publications: "Publications",
    },
    experience: {
      title:    "Experience",
      subtitle: "From the engineering bench to agentic AI",
    },
    projects: {
      title:    "Projects",
      subtitle: "Problem → solution → impact",
      viewAll:  "See all on GitHub",
      labels:   { problem: "Problem", solution: "Solution", impact: "Impact" },
    },
    opensource: {
      title:    "Open Source",
      subtitle: "A library I maintain",
    },
    education: {
      title:          "Education",
      certifications: "Certifications",
    },
    contact: {
      title:    "Let's talk",
      subtitle: "I'm open to AI Engineering and agentic systems architecture roles, with machine learning and MLOps as a complement, and to technical collaborations. My inbox is always open.",
      name:     "Name",
      email:    "Email",
      message:  "Message",
      send:     "Send message",
      sending:  "Sending…",
      success:  "Message received! I'll get back to you soon.",
      error:    "Something went wrong. Please try again.",
    },
    footer: {
      rights: "© 2026 Oséias Farias",
      built:  "Agentic AI Engineer · AI Architecture",
    },
    status: {
      ongoing: "Ongoing",
    },
  },
};

// ─── Research ──────────────────────────────────────────────────────────────
export const getResearch = (lang: Language): ResearchData[] => [
  {
    id:          "ufabc",
    title: lang === 'pt'
      ? "Antifragilidade Artificial em Sistemas de Controle"
      : "Artificial Antifragility in Control Systems",
    institution: "UFABC · AFOSR",
    period:      lang === 'pt' ? "abr 2025 — presente" : "Apr 2025 — Present",
    ongoing:     true,
    description: lang === 'pt'
      ? "Supervisão autônoma de um conversor Buck com agentes LLM. A primeira geração (CBA 2026) usava um sistema multiagente JADE com CUSUM, identificação ARX e LQR/H∞. A atual é agêntica: agentes LLM especialistas (CrewAI) diagnosticam e especificam a receita de controle, e o cálculo dos ganhos, a porta de segurança e o veredito são determinísticos. Uma memória de casos no estilo RAG (PostgreSQL com pgvector) recupera falhas parecidas e reaproveita a receita validada, o que reduziu em 76% as chamadas ao LLM. A planta no Simulink, em software-in-the-loop, detecta e isola a falha com filtro de Kalman (UKF) e CUSUM e conversa com o supervisor por ZeroMQ e MQTT; 169 episódios avaliados, nenhum instável. Projeto financiado pela AFOSR (Força Aérea dos EUA)."
      : "Autonomous supervision of a buck converter with LLM agents. The first generation (CBA 2026) used a JADE multi-agent system with CUSUM, ARX identification and LQR/H∞. The current one is agentic: specialist LLM agents (CrewAI) diagnose and specify the control recipe, while gain computation, the safety gate and the verdict stay deterministic. A RAG-style case memory (PostgreSQL with pgvector) retrieves similar faults and reuses the validated recipe, which cut LLM calls by 76%. The Simulink plant, in software-in-the-loop, detects and isolates the fault with an unscented Kalman filter and CUSUM and talks to the supervisor over ZeroMQ and MQTT; 169 episodes evaluated, none unstable. Funded by the U.S. Air Force Office of Scientific Research (AFOSR).",
    tags: ["Python", "LLM agents", "RAG", "pgvector", lang === 'pt' ? "Filtro de Kalman" : "Kalman filter", "CUSUM", "Simulink", "MQTT"],
  },
  {
    id:          "ufpa",
    title: lang === 'pt'
      ? "Controle Preditivo e Deep RL para Eletrônica de Potência"
      : "Predictive Control and Deep RL for Power Electronics",
    institution: "UFPA · PPCA",
    period:      lang === 'pt' ? "2025 — presente" : "2025 — Present",
    ongoing:     true,
    description: lang === 'pt'
      ? "Controle preditivo e aprendizado por reforço profundo (DQN) para conversores de eletrônica de potência, com identificação de sistemas online (ARX via RLS). A dissertação compara três preditores do FCS-MPC no controle de potência ativa e reativa de um inversor trifásico conectado à rede: o modelo físico, um ARX fixo e um ARX atualizado online por RLS, sob variações paramétricas. Artigo apresentado no CBA 2026. Os ensaios são reprodutíveis: modelo do Simulink gerado por script, protocolo único com cenários casados, mais de 1.700 execuções conferidas por hash e análise pré-registrada em Python; uma nova simulação em Simscape está em andamento."
      : "Predictive control and deep reinforcement learning (DQN) for power electronics converters, with online system identification (ARX via RLS). The thesis compares three FCS-MPC predictors for active and reactive power control of a grid-connected three-phase inverter: the physical model, a fixed ARX and an ARX updated online by RLS, under parameter variations. Paper presented at CBA 2026. The trials are reproducible: Simulink model generated by script, a single protocol with matched scenarios, 1,700+ runs verified by hash and a pre-registered analysis in Python; a new Simscape simulation is in progress.",
    tags: ["PyTorch", "Deep RL", "DQN", "MATLAB", "SciPy", lang === 'pt' ? "Reprodutibilidade" : "Reproducibility"],
  },
];

// ─── Projects ──────────────────────────────────────────────────────────────
export const getProjects = (lang: Language): ProjectData[] => {
  const pt = lang === 'pt';
  return [
    {
      id:       "vibration-anomaly",
      summary:  pt
        ? "Detector de anomalias em vibração em 3 réplicas, com modelos no S3 e estado no Redis. Top 5% no desafio de ML Engineering da Tractian."
        : "A vibration anomaly detector across 3 replicas, with models in S3 and state in Redis. Top 5% in Tractian's ML Engineering challenge.",
      title:    pt ? "Detecção de anomalias em vibração, em produção" : "Vibration anomaly detection in production",
      year:     "2026",
      category: pt ? "ML Engineering · Manutenção preditiva" : "ML Engineering · Predictive maintenance",
      featured: true,
      status:   "open source",
      metrics: [
        { label: "F1", value: "0,864" },
        { label: pt ? "Precisão / recall" : "Precision / recall", value: "82,6% / 86,4%" },
        { label: "/predict p50", value: "1,2 ms" },
      ],
      problem:  pt
        ? "Um detector num processo só perde os modelos ao reiniciar, não escala com a frota de sensores e, com várias réplicas, cada uma vê um estado diferente."
        : "A single-process detector loses its models on restart, cannot scale with the sensor fleet and, with several replicas, each one sees a different state.",
      solution: pt
        ? "API FastAPI em 3 réplicas atrás de nginx, modelos versionados no S3 e estado dos alertas no Redis. Detector z-score bivariado (velocidade e aceleração) e alertas que rearmam e escalam quando a falha piora."
        : "A FastAPI service in 3 replicas behind nginx, versioned models in S3 and alert state in Redis. A bivariate z-score detector (velocity and acceleration) and alerts that re-arm and escalate as the fault worsens.",
      impact: pt
        ? "Top 5% dos candidatos no Tech Fast Track 2026 da Tractian e etapa final com o time de ML. F1 de 0,864 nos dados reais (de 10 para 32 de 39 cenários)."
        : "Top 5% of candidates in Tractian's Tech Fast Track 2026 and a final round with the ML team. F1 of 0.864 on real data (from 10 to 32 of 39 scenarios).",
      tags:  ["Python", "FastAPI", "Redis", "S3", "nginx", "Docker", "Pytest"],
      link:  "",
      github: "https://github.com/Oseiasdfarias/vibration-anomaly-detection",
    },
    {
      id:       "roadmap-ai-engineer",
      summary:  pt
        ? "Roadmap aberto de AI Engineer em português: estudo e carreira lado a lado, com 55 tópicos e dicas, cada um com resumo completo e fontes."
        : "An open AI Engineer roadmap in Portuguese: study and career side by side, with 55 topics and tips, each with a full summary and sources.",
      title:    pt ? "Roadmap AI Engineer (RAI.E)" : "Roadmap AI Engineer (RAI.E)",
      year:     "2026",
      category: pt ? "Conteúdo aberto · Carreira · Astro" : "Open content · Career · Astro",
      featured: true,
      status:   pt ? "No ar" : "Live",
      metrics: [
        { label: pt ? "Níveis" : "Levels", value: "4" },
        { label: pt ? "Fases de carreira" : "Career phases", value: "5" },
        { label: pt ? "Tópicos e dicas" : "Topics and tips", value: "55" },
      ],
      problem:  pt
        ? "A maioria dos roadmaps de IA diz o que estudar, mas não como chegar à vaga: onde buscar estágio, como montar currículo e LinkedIn, como se preparar para entrevistas."
        : "Most AI roadmaps say what to study but not how to land the job: where to find internships, how to build a résumé and LinkedIn, how to prepare for interviews.",
      solution: pt
        ? "Site estático em Astro com mapa de duas pistas (estudo e carreira), linha do tempo em meses, 5 projetos de portfólio em camadas, progresso salvo no navegador, busca e PDF para baixar."
        : "A static Astro site with a two-track map (study and career), a timeline in months, 5 layered portfolio projects, progress saved in the browser, search and a downloadable PDF.",
      impact: pt
        ? "69 textos revisados com referências verificadas, temas claro e escuro acessíveis (AA) e deploy contínuo no GitHub Pages."
        : "69 reviewed texts with verified references, accessible (AA) light and dark themes and continuous deployment to GitHub Pages.",
      tags:  ["Astro", "TypeScript", "Pagefind", "Playwright", "GitHub Actions"],
      link:  "https://oseiasdfarias.github.io/roadmap-ai-engineer/",
      github: "https://github.com/Oseiasdfarias/roadmap-ai-engineer",
    },
    {
      id:       "secure-agentic-supply-chain",
      summary:  pt
        ? "Os 6 desafios do laboratório AWS Agentic AI recriados localmente, com segurança de verdade: o modelo nunca vê dados pessoais (LGPD), e cada ameaça tem teste de ataque."
        : "The six challenges of the AWS Agentic AI lab rebuilt locally, with real security: the model never sees personal data (LGPD), and every threat has an attack test.",
      title:    pt ? "Secure Agentic Supply Chain: agentes de IA com segurança e LGPD" : "Secure Agentic Supply Chain: AI agents with security and LGPD",
      year:     "2026",
      category: pt ? "AI Engineering · Agentes · Segurança" : "AI Engineering · Agents · Security",
      featured: true,
      status:   "open source",
      metrics: [
        { label: pt ? "Desafios do lab AWS" : "AWS lab challenges", value: "6 / 6" },
        { label: pt ? "Ameaças com teste" : "Threats with tests", value: "9" },
        { label: pt ? "Testes" : "Tests", value: "~580" },
      ],
      problem:  pt
        ? "Agentes de LLM recebem perguntas com CPF e nomes, leem documentos que podem conter injeção de prompt, lembram conversas e chamam ferramentas com permissão de escrita. Sem controles, os dados pessoais vão parar no provedor do modelo e um documento malicioso muda o comportamento do agente."
        : "LLM agents receive questions with CPFs and names, read documents that may carry prompt injections, remember conversations and call tools with write access. Without controls, personal data ends up at the model provider and a malicious document changes the agent's behaviour.",
      solution: pt
        ? "Orquestrador (Strands, contrato do AgentCore Runtime) com guardrails no padrão Bedrock e trace de segurança; CPF, CNPJ e CNH validados por dígito e trocados por pseudônimos num cofre cifrado (Valkey) antes do modelo; ferramentas por MCP com escopo OAuth2 por ferramenta (Keycloak); especialista de documentos por A2A que põe em quarentena trechos envenenados (OpenSearch k-NN); memória que só guarda pseudônimos; e rede sem saída para a internet, com um único proxy de saída."
        : "An orchestrator (Strands, AgentCore Runtime contract) with Bedrock-style guardrails and a security trace; CPF, CNPJ and CNH validated by check digit and swapped for pseudonyms in an encrypted vault (Valkey) before the model; tools over MCP with an OAuth2 scope per tool (Keycloak); a document specialist over A2A that quarantines poisoned chunks (OpenSearch k-NN); memory that stores only pseudonyms; and a network with no route out except one egress proxy.",
      impact: pt
        ? "Construído depois de conquistar a microcredencial AWS Agentic AI Demonstrated. Cada camada passou por revisão independente com as falhas corrigidas por teste, e a documentação explica como levar tudo para o Amazon Bedrock AgentCore."
        : "Built after earning the AWS Agentic AI Demonstrated microcredential. Every layer went through an independent review with each finding fixed test-first, and the documentation explains how to take it all to Amazon Bedrock AgentCore.",
      tags:  ["Python", "Strands Agents", "MCP", "A2A", "Bedrock AgentCore", "Presidio", "Keycloak", "OpenSearch", "Docker"],
      link:  "https://oseiasdfarias.github.io/secure-agentic-supply-chain/",
      github: "https://github.com/oseiasdfarias/secure-agentic-supply-chain",
    },
    {
      id:       "youfy",
      summary:  pt
        ? "Laboratório de MLOps num app de música: dados versionados, treino rastreado no MLflow e portão de promoção de modelos, com 109 testes no CI."
        : "An MLOps lab inside a music app: versioned data, training tracked in MLflow and a model promotion gate, with 109 tests in CI.",
      title:    pt ? "Youfy: laboratório de MLOps" : "Youfy: MLOps lab",
      year:     "2026",
      category: pt ? "MLOps · ML · Áudio" : "MLOps · ML · Audio",
      featured: true,
      status:   pt ? "em andamento" : "in progress",
      metrics: [
        { label: pt ? "Testes" : "Tests", value: pt ? "109 no CI" : "109 in CI" },
        { label: pt ? "Rastreamento" : "Tracking", value: "MLflow + DVC" },
        { label: pt ? "Promoção" : "Promotion", value: pt ? "Portão automático" : "Automated gate" },
      ],
      problem:  pt
        ? "Modelos de ML funcionam no notebook e falham em produção: vazamento entre treino e teste, diferença entre treino e serving e modelo novo trocando o bom por acaso."
        : "ML models work in a notebook and fail in production: leakage between train and test, training/serving skew, and a new model replacing a good one by chance.",
      solution: pt
        ? "App de música que dá trabalho real aos modelos: dados no DVC, divisão por artista checada por testes de propriedade, treino no MLflow, portão de promoção e serving que valida as features."
        : "A music app that gives models a real job: DVC-versioned data, artist-disjoint splits checked by property tests, training tracked in MLflow, a promotion gate and serving that validates the features.",
      impact: pt
        ? "Ciclo de dados e treino fechado, com DVC, MLflow e 109 testes no CI. Próximos passos: uma API de inferência e o monitoramento de drift em produção."
        : "Data and training loop closed, with DVC, MLflow and 109 tests in CI. Next steps: an inference API and drift monitoring in production.",
      tags:  ["Python", "PyTorch", "MLflow", "DVC", "Hypothesis", "PostgreSQL"],
      link:  "https://oseiasdfarias.github.io/youfy/",
      github: "https://github.com/Oseiasdfarias/youfy",
    },
    {
      id:       "rastro",
      summary:  pt
        ? "Agente de IA que segue a reclamação de um cliente pelo CRM e pelo ERP (dados sintéticos no formato SAP) até a máquina, com cada fato ligado a um registro e revisão humana."
        : "An AI agent that follows a customer complaint through CRM and ERP records (synthetic SAP-format data) to the machine, with every fact tied to a record and human review.",
      title:    pt ? "rastro: da reclamação até a máquina" : "rastro: from complaint to machine",
      year:     "2026",
      category: pt ? "Agentes LLM · Indústria · Avaliação" : "LLM agents · Manufacturing · Evaluation",
      featured: true,
      status:   "open source",
      metrics: [
        { label: pt ? "Pipeline fixo" : "Fixed pipeline", value: "39/40" },
        { label: pt ? "Agente" : "Agent", value: "33/40" },
        { label: pt ? "Testes" : "Tests", value: "69" },
      ],
      problem:  pt
        ? "Quando um lote volta com defeito, a qualidade monta o rastro à mão: reclamação, entrega, lote, máquina e o que a manutenção escreveu naquela semana, em sistemas diferentes e com notas em texto livre."
        : "When a batch comes back defective, quality rebuilds the trail by hand: complaint, delivery, batch, machine and what maintenance wrote that week, across systems and in free-text notes.",
      solution: pt
        ? "Agente LangGraph com seis ferramentas validadas, limite de passos e troca de provedor via LiteLLM. Todo registro citado é conferido, e uma pessoa aprova o relatório. Postgres com pgvector, Redis, Langfuse e FastAPI no Docker Compose."
        : "A LangGraph agent with six validated tools, a step limit and provider fallback through LiteLLM. Every cited record is checked and a person approves the report. Postgres with pgvector, Redis, Langfuse and FastAPI in Docker Compose.",
      impact: pt
        ? "Em 40 casos com resposta conhecida, um pipeline fixo com uma chamada ao LLM acertou 39, contra 33 do agente, com 6 vezes menos tokens. A medição mostrou onde o agente não compensa."
        : "On 40 cases with a known answer, a fixed pipeline with one LLM call got 39 right against the agent's 33, with 6x fewer tokens. The measurement showed where an agent does not pay off.",
      tags:  ["Python", "LangGraph", "LiteLLM", "pgvector", "FastAPI", "Docker"],
      link:  "",
      github: "https://github.com/Oseiasdfarias/rastro-agent",
    },
    {
      id:       "fraud-detection",
      summary:  pt
        ? "Detecção de fraude em cartão de ponta a ponta: decisão em milissegundos, back office por eventos na AWS e retreino com o feedback dos analistas, rodando local no LocalStack."
        : "End-to-end card fraud detection: decisions in milliseconds, an event-driven back office on AWS and retraining from analyst feedback, running locally on LocalStack.",
      title:    pt ? "Detecção de fraude em tempo real, orientada a eventos" : "Real-time, event-driven fraud detection",
      year:     "2026",
      category: pt ? "MLOps · Sistemas orientados a eventos" : "MLOps · Event-driven systems",
      featured: false,
      status:   "open source",
      metrics: [
        { label: "PR AUC", value: pt ? "0,77" : "0.77" },
        { label: pt ? "Fraude barrada" : "Fraud stopped", value: pt ? "90,5%" : "90.5%" },
        { label: pt ? "Latência p95" : "p95 latency", value: "22 ms" },
      ],
      problem:  pt
        ? "Revisar toda transação à mão não escala, e um modelo sozinho não basta: a decisão precisa sair em milissegundos, e fila de revisão, auditoria e rótulos não podem travar o pagamento."
        : "Reviewing every transaction by hand does not scale, and a model alone is not enough: the decision must come in milliseconds, and the review queue, audit and labels must never block a payment.",
      solution: pt
        ? "API FastAPI decide aprovar, revisar ou bloquear, com cortes escolhidos pelo custo. EventBridge, SQS com DLQ, Lambda e DynamoDB cuidam da fila, da auditoria e dos rótulos, e o retreino só vira campeão no MLflow se passar por uma barreira de promoção."
        : "A FastAPI service decides approve, review or block, with cost-based thresholds. EventBridge, SQS with DLQs, Lambda and DynamoDB handle the queue, the audit trail and the labels, and a retrain only becomes champion in MLflow by passing a promotion gate.",
      impact: pt
        ? "Terraform aplicado no LocalStack e validado para ECS em sa-east-1. Corrigi o viés de seleção dos rótulos das transações bloqueadas (PR AUC ao vivo de 0,27 para 0,76), com testes e CI."
        : "Terraform applied to LocalStack and validated for ECS in sa-east-1. I fixed the selection bias in the labels of blocked transactions (live PR AUC from 0.27 to 0.76), with tests and CI.",
      tags:  ["Python", "XGBoost", "MLflow", "FastAPI", "AWS", "Terraform", "LocalStack"],
      link:  "",
      github: "https://github.com/Oseiasdfarias/realtime-fraud-detection",
    },
  ];
};

// ─── Experience ────────────────────────────────────────────────────────────
export const getExperience = (lang: Language): ExperienceData[] => {
  const pt = lang === 'pt';
  return [
    {
      title:       pt ? "Engenheiro de IA e Pesquisador"                 : "AI Engineer & Researcher",
      company:     pt ? "UFABC · projeto financiado pela AFOSR"          : "UFABC · AFOSR-funded project",
      brand:       "ufabc",
      period:      pt ? "abr 2025 a presente"                            : "Apr 2025 to Present",
      type:        "research",
      current:     true,
      description: pt
        ? "Supervisor com agentes LLM (CrewAI) para um conversor de energia, com porta de segurança determinística antes de qualquer mudança na planta. Construí a memória de casos no estilo RAG (PostgreSQL com pgvector), que recupera falhas parecidas e reaproveita receitas validadas, cortando 76% das chamadas ao LLM; a planta no Simulink com detecção e isolamento de falhas (filtro de Kalman UKF, CUSUM), portada para Python com paridade numérica; campanhas de ensaio pareadas; e o software que liga o Simulink e o hardware-in-the-loop ao supervisor, por ZeroMQ e MQTT. Antes, supervisor multiagente JADE com troca a quente sem salto (1º autor, CBA 2026). Ponte entre o time de software e IA e o de hardware e controle."
        : "Supervisor with LLM agents (CrewAI) for a power converter, with a deterministic safety gate before any change reaches the plant. I built the RAG-style case memory (PostgreSQL with pgvector), which retrieves similar faults and reuses validated recipes, cutting LLM calls by 76%; the Simulink plant with fault detection and isolation (unscented Kalman filter, CUSUM), ported to Python with numerical parity; paired test campaigns; and the software that links Simulink and hardware-in-the-loop to the supervisor, over ZeroMQ and MQTT. Before that, a JADE multi-agent supervisor with a bumpless hot swap (first author, CBA 2026). Bridge between the software and AI team and the hardware and control team.",
      tags: ["Python", "LLM agents", "RAG", pt ? "Filtro de Kalman" : "Kalman filter", "MQTT", "Simulink", "Docker", "Pytest"],
    },
    {
      title:       pt ? "Fundador e Engenheiro Líder"                    : "Founder & Lead Engineer",
      company:     "Otensor IoT",
      brand:       "otensor",
      period:      pt ? "jun 2026 a presente"                            : "Jun 2026 to Present",
      type:        "industry",
      current:     true,
      description: pt
        ? "Plataforma multi-tenant de automação IoT: dispositivos ESP32 e Raspberry Pi ligados a um painel em tempo real e a um motor de automações orientado a eventos, com AWS SAM e Lambda (Python). Ciclo completo validado em hardware real. Fase de MVP, documentação pública em docs.otensor.com.br."
        : "Multi-tenant IoT automation platform: ESP32 and Raspberry Pi devices connected to a real-time dashboard and an event-driven automation engine, with AWS SAM and Lambda (Python). Full loop validated on real hardware. MVP stage, public docs at docs.otensor.com.br.",
      tags: ["Python", "ESP32", "Raspberry Pi", "MQTT", "AWS SAM", "Docker"],
    },
    {
      title:       pt ? "Desenvolvedor Backend & IA"                     : "Backend & AI Developer",
      company:     "Verzel · Lunella",
      brand:       "verzel",
      period:      pt ? "dez 2025 a jun 2026"                            : "Dec 2025 to Jun 2026",
      type:        "industry",
      current:     false,
      description: pt
        ? "Funcionalidades de ponta a ponta na Lunella, plataforma de agentes de IA: funções de voz em que cada empresa cliente conecta a própria conta de IA de voz, com chave guardada criptografada e prévia das vozes; integração com uma plataforma de agentes de voz para atendimento por telefone, com cadastro de números e transferência entre agentes especialistas. Plataforma com 9+ microsserviços: agentes LLM (TaskingAI), Java reativo (Quarkus, PostgreSQL, Redis, Keycloak), Vue.js, GraphQL e serviços serverless na AWS."
        : "End-to-end features for Lunella, an AI agent platform: voice features where each customer company connects its own voice AI account, with encrypted key storage and voice previews; integration with a voice-agent platform so customers run their agents over the phone, with phone number setup and call routing between specialist agents. A 9+ microservice platform: LLM agents (TaskingAI), reactive Java (Quarkus, PostgreSQL, Redis, Keycloak), Vue.js, GraphQL and AWS serverless services.",
      tags: ["Java", "Quarkus", "Vue.js", "GraphQL", "AWS Lambda", "LLM agents", "Voice AI"],
    },
    {
      title:       pt ? "Instrutor"                                       : "Instructor",
      company:     "Udemy",
      brand:       "udemy",
      period:      pt ? "autônomo"                                       : "Self-employed",
      type:        "industry",
      current:     false,
      description: pt
        ? "2 cursos de Python para iniciantes, com mais de 2.100 alunos e notas 4,4 e 4,7."
        : "2 Python courses for beginners, with 2,100+ students and ratings of 4.4 and 4.7.",
      tags: ["Python", pt ? "Ensino" : "Teaching"],
    },
    {
      title:       pt ? "Membro do Comitê AlumniONE BR"                  : "AlumniONE BR Committee Member",
      company:     "Oracle Next Education (ONE)",
      brand:       "alumnione",
      period:      pt ? "ago 2024 a mai 2025"                            : "Aug 2024 to May 2025",
      type:        "volunteer",
      current:     false,
      description: pt
        ? "Iniciativas para fortalecer e expandir a comunidade de egressos do ONE, programa de formação em front-end e back-end com 6 meses e mais de 500 horas. Convidado pela Oracle para falar sobre o programa no TDC Summit Porto Alegre (Inteligência Artificial), em dezembro de 2024."
        : "Initiatives to strengthen and grow the alumni community of ONE, a 6-month front-end and back-end training program with 500+ hours. Invited by Oracle to talk about the program at TDC Summit Porto Alegre (Artificial Intelligence) in December 2024.",
      tags: [pt ? "Comunidade" : "Community", pt ? "Voluntariado" : "Volunteering", pt ? "Palestra" : "Talk"],
    },
    {
      title:       pt ? "Estagiário em Engenharia Elétrica"              : "Electrical Engineering Intern",
      company:     "Grupo Piracanjuba",
      brand:       "piracanjuba",
      period:      pt ? "set 2023 a mar 2024"                            : "Sep 2023 to Mar 2024",
      type:        "industry",
      current:     false,
      description: pt
        ? "Manutenção UHT. Conduzi um projeto de análise de dados históricos de paradas (Python, Pandas) para achar as causas de paradas não programadas e propus gabaritos de baixo custo para padronizar as trocas de linha."
        : "UHT maintenance. Led a data analysis project on historical downtime (Python, Pandas) to find the root causes of unplanned stops and proposed low-cost jigs to standardize line changeovers.",
      tags: ["Python", "Pandas", "Root cause analysis"],
    },
    {
      title:       pt ? "Bolsista de Iniciação Científica"               : "Undergraduate Research Scholar",
      company:     "LACUT · UFPA",
      brand:       "ufpa",
      period:      pt ? "set 2022 a ago 2023"                            : "Sep 2022 to Aug 2023",
      type:        "research",
      current:     false,
      description: pt
        ? "Radiotelescópio amador para estudar sinais de corpos celestes, em Tucuruí: pesquisa bibliográfica sobre as ferramentas computacionais, levantamento de hardware e software e orçamento dos dispositivos para a compra. Apresentado no simpósio de divulgação científica do LACUT para a comunidade do campus."
        : "An amateur radio telescope to study signals from celestial bodies, in Tucuruí: literature review on the computational tools, hardware and software survey and a component budget for procurement. Presented at the LACUT science outreach symposium to the campus community.",
      tags: ["Hardware", pt ? "Radioastronomia" : "Radio astronomy"],
    },
    {
      title:       pt ? "Agente de Pesquisa"                              : "Field Research Agent",
      company:     pt ? "IBGE · Tucuruí e região"                       : "IBGE (Brazilian Institute of Geography and Statistics) · Tucuruí region",
      brand:       "ibge",
      period:      "2017 — 2018",
      type:        "industry",
      current:     false,
      description: pt
        ? "Coleta de dados em campo para a PNAD Contínua e outras pesquisas por amostragem do IBGE em Tucuruí e região."
        : "Field data collection for PNAD Contínua (Brazil's continuous household survey) and other IBGE sample surveys in the Tucuruí region.",
      tags: [pt ? "Pesquisa amostral" : "Sample surveys", "PNAD", pt ? "Coleta de dados" : "Data collection"],
    },
    {
      title:       pt ? "Estagiário Técnico em Manutenção Elétrica"       : "Electrical Maintenance Technical Intern",
      company:     pt ? "Dow Corning (hoje Dow) · Breu Branco, PA"      : "Dow Corning (now Dow) · Breu Branco, Brazil",
      brand:       "dow",
      period:      pt ? "mai 2015 a fev 2016"                            : "May 2015 to Feb 2016",
      type:        "industry",
      current:     false,
      description: pt
        ? "Manutenção elétrica da planta: apoio aos eletricistas e contratação de empresas para a manutenção corretiva dos motores de produção e da infraestrutura elétrica. No projeto de modernização dos painéis do sistema de despoeiramento, levantei os parâmetros de todos os relés para a troca por dispositivos mais eficientes."
        : "Electrical maintenance at the plant: supporting the electricians and contracting vendors for corrective maintenance of production motors and site electrical infrastructure. In the upgrade of the dust collection system panels, I surveyed the parameters of every relay so they could be replaced with more efficient devices.",
      tags: [pt ? "Manutenção corretiva" : "Corrective maintenance", pt ? "Painéis elétricos" : "Electrical panels", pt ? "Relés" : "Relays"],
    },
    {
      title:       pt ? "Estagiário · Almoxarifado"                       : "Intern · Warehouse",
      company:     pt ? "Eletrobras · UHE Tucuruí"                       : "Eletrobras · Tucuruí Hydroelectric Plant",
      brand:       "eletrobras",
      period:      pt ? "mar 2014 a jan 2015"                            : "Mar 2014 to Jan 2015",
      type:        "industry",
      current:     false,
      description: pt
        ? "Almoxarifado da Usina Hidrelétrica de Tucuruí: inventário dos ativos com a equipe e apoio aos processos internos."
        : "Warehouse at the Tucuruí Hydroelectric Plant: asset inventories with the team and support for internal processes.",
      tags: [pt ? "Inventário" : "Inventory", pt ? "Gestão de ativos" : "Asset management"],
    },
  ];
};

// ─── Education ─────────────────────────────────────────────────────────────
export const getEducation = (lang: Language): EducationData[] => {
  const pt = lang === 'pt';
  return [
    {
      id:          "ufabc",
      title:       pt ? "Mestrado em Engenharia Elétrica e de Informação" : "M.Sc. Electrical and Information Engineering",
      institution: "UFABC",
      period:      "2025 — 2027",
      description: pt
        ? "Antifragilidade artificial (AFOSR) · agentes LLM para supervisão autônoma · detecção de falhas · SIL/HIL · previsão de defesa: 2027"
        : "Artificial antifragility (AFOSR) · LLM agents for autonomous supervision · fault detection · SIL/HIL · expected 2027",
    },
    {
      id:          "ufpa",
      title:       pt ? "Mestrado em Computação Aplicada"               : "M.Sc. Applied Computing",
      institution: "UFPA",
      period:      "2025 — 2027",
      description: pt
        ? "Controle preditivo model-free · Deep RL/DQN · eletrônica de potência · identificação de sistemas · visão computacional"
        : "Model-free predictive control · Deep RL/DQN · power electronics · system identification · computer vision",
    },
    {
      id:          "ufpa",
      title:       pt ? "Bacharelado em Engenharia Elétrica"            : "B.Sc. Electrical Engineering",
      institution: "UFPA",
      period:      "2017 — 2024",
      description: pt
        ? "TCC: gêmeo digital para laboratório virtual de controle de sistemas dinâmicos"
        : "Thesis: digital twin for a virtual control lab for dynamic systems",
    },
    {
      id:          "ifpa",
      title:       pt ? "Técnico em Eletrotécnica integrado ao Ensino Médio" : "Electrotechnical Technician (integrated high school)",
      institution: "IFPA",
      period:      "2012 — 2016",
      description: pt
        ? "Instituto Federal do Pará · curso técnico integrado ao ensino médio · base para a engenharia elétrica"
        : "Federal Institute of Pará · technical course integrated with high school · groundwork for electrical engineering",
    },
    {
      id:          "ifma",
      title:       pt ? "Capacitação em Sistemas Embarcados e IoT (160 h)" : "Professional Training in Embedded Systems and IoT (160 h)",
      institution: "IFMA · SOFTEX",
      period:      "2024 — 2025",
      description: pt ? "Microcontroladores · C/C++ · IoT" : "Microcontrollers · C/C++ · IoT",
    },
    {
      id:          "oracle",
      title:       pt ? "Programa de formação Back-end Java"            : "Back-end Java Training Program",
      institution: "Oracle Next Education",
      period:      "2023 — 2024",
      description: "Java · Spring Boot · MySQL · REST API",
    },
  ];
};

// ─── Publications ──────────────────────────────────────────────────────────
export const getPublications = (lang: Language): PublicationData[] => {
  const pt = lang === 'pt';
  const published = pt ? "anais" : "proceedings";
  return [
    {
      title:       pt ? "Supervisão Adaptativa de Conversor Buck por Sistema Multiagente com Ciclo Percepção-Raciocínio-Ação e Reconfiguração Autônoma de Controladores"
                       : "Adaptive Supervision of a Buck Converter by a Multi-Agent System with a Perception-Reasoning-Action Cycle and Autonomous Controller Reconfiguration",
      venue:       `CBA 2026 · ${published}`,
      date:        "2026",
      link:        "https://ojs.sba.org.br/index.php/cba/article/view/5816",
      description: pt ? "Farias, O. D. (1º autor), Estrada Martínez, E., Lescano, J. C. O. S., Potts, A. S. Supervisor multiagente JADE que detecta falhas e reconfigura o controlador de um conversor Buck."
                      : "Farias, O. D. (first author), Estrada Martínez, E., Lescano, J. C. O. S., Potts, A. S. A JADE multi-agent supervisor that detects faults and reconfigures a Buck converter's controller.",
    },
    {
      title:       pt ? "FCS-MPC com ARX Adaptativo via RLS para Controle P-Q Robusto a Variações Paramétricas em Inversores Trifásicos Conectados à Rede"
                       : "FCS-MPC with RLS-Adaptive ARX for P-Q Control Robust to Parametric Variations in Grid-Connected Three-Phase Inverters",
      venue:       `CBA 2026 · ${published}`,
      date:        "2026",
      link:        "https://ojs.sba.org.br/index.php/cba/article/view/5966",
      description: pt ? "Farias, O. D. (1º autor), Teixeira, R. B. Controle preditivo com modelo identificado online para inversores conectados à rede."
                      : "Farias, O. D. (first author), Teixeira, R. B. Predictive control with an online-identified model for grid-connected inverters.",
    },
    {
      title:       pt ? "Desenvolvimento de protótipo e gêmeo digital como ferramenta para um laboratório virtual com foco em modelagem e controle de sistemas dinâmicos"
                       : "Development of a Prototype and Digital Twin as a Tool for a Virtual Laboratory on Modeling and Control of Dynamic Systems",
      venue:       pt ? "TCC · BDM UFPA" : "Thesis · UFPA BDM",
      date:        "2023",
      link:        "https://bdm.ufpa.br/handle/prefix/6944",
      description: pt ? "Laboratório virtual combinando protótipo físico do Aeropêndulo, simulador 3D e interface interativa, validado com PID em malha fechada."
                      : "A virtual lab combining a physical Aeropendulum prototype, a 3D simulator and an interactive interface, validated with closed-loop PID.",
    },
    {
      title:       pt ? "Explorando o potencial do Laboratório Virtual de Controle de Sistemas com VPython no ensino de Engenharia: análise e perspectivas para o futuro"
                       : "Exploring the Potential of a Virtual Control Systems Laboratory with VPython in Engineering Education: Analysis and Future Perspectives",
      venue:       "COBENGE 2023 · Abenge",
      date:        "2023",
      link:        "https://admin.abenge.org.br/public/conteudo/artigo?cod_trab=4253",
      description: pt ? "Simulações de MAGLEV e Aeropêndulo demonstrando a efetividade do VPython no ensino de engenharia."
                      : "MAGLEV and Aeropendulum simulations showing how effective VPython is for engineering education.",
    },
    {
      title:       pt ? "SMART HOUSE — Automação Residencial com Arduino" : "SMART HOUSE: Home Automation with Arduino",
      venue:       "XIII ENEEL · Even3",
      date:        "2018",
      link:        "https://www.even3.com.br/anais/xiiieneeel/101679-smart-house---automacao-residencial-com-arduino/",
      description: pt ? "Automação residencial com Arduino, app Android e sensores de luminosidade, temperatura e gás."
                      : "Home automation with Arduino, an Android app and light, temperature and gas sensors.",
    },
  ];
};

// ─── Certifications ────────────────────────────────────────────────────────
// A Alura usa um endereço por tipo de certificado: curso avulso, formação e programa
const ALURA = "https://cursos.alura.com.br/certificate/";
// Trilhas e formações: endereço individual de cada certificado, no perfil público
const alura = (slug: string) => `https://cursos.alura.com.br/user/oseias-dfarias/${slug}/certificate`;
const ALURA_PROGRAM = "https://cursos.alura.com.br/program/certificate/";
// Certificado completo (jan a nov/2024): lista todas as trilhas e cursos, verificável sem login
const ALURA_FULL = "https://cursos.alura.com.br/user/oseias-dfarias/fullCertificate/feaffcd16e8ad830a977475d8629adc3";
const UDEMY = "https://udemy.com/certificate/";

// Subcategorias da seção de certificados, na ordem em que aparecem
export const getCertCategories = (lang: Language): { id: CertCategory; label: string }[] => {
  const pt = lang === 'pt';
  return [
    { id: 'ai',       label: pt ? "IA, ML & Deep Learning"        : "AI, ML & Deep Learning" },
    { id: 'data',     label: pt ? "Dados & Estatística"           : "Data & Statistics" },
    { id: 'backend',  label: pt ? "Back-end & APIs"               : "Back end & APIs" },
    { id: 'frontend', label: pt ? "Front-end & Web"               : "Front end & Web" },
    { id: 'cloud',    label: pt ? "Cloud & DevOps"                : "Cloud & DevOps" },
    { id: 'embedded', label: pt ? "Embarcados, IoT & Robótica"    : "Embedded, IoT & Robotics" },
    { id: 'dev',      label: pt ? "Fundamentos de programação"    : "Programming fundamentals" },
    { id: 'career',   label: pt ? "Carreira & desenvolvimento pessoal" : "Career & personal development" },
  ];
};

// Nomes em inglês dos certificados (o original em português fica no tooltip do cartão)
const CERT_TITLES_EN: Record<string, string> = {
  "AWS Agentic AI Demonstrated (microcredencial)": "AWS Agentic AI Demonstrated (microcredential)",
  "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents": "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
  "Claude Academy: Model Context Protocol, tópicos avançados": "Claude Academy: Model Context Protocol, Advanced Topics",
  "Formação IA Generativa — ONE (ChatGPT, 25h)": "Generative AI Learning Path — ONE (ChatGPT, 25h)",
  "AWS Machine Learning Foundations": "AWS Machine Learning Foundations",
  "Aprendizagem por Reforço com Deep Learning, PyTorch e Python": "Reinforcement Learning with Deep Learning, PyTorch and Python",
  "Machine Learning e Data Science com Python de A a Z": "Machine Learning and Data Science with Python from A to Z",
  "Deep Learning com Python de A a Z — O Curso Completo": "Deep Learning with Python from A to Z — The Complete Course",
  "Manual Prático do Deep Learning — Redes Neurais Profundas": "Practical Deep Learning Handbook — Deep Neural Networks",
  "Redes Neurais Artificiais em Python": "Artificial Neural Networks in Python",
  "Machine Learning com Spark e PySpark: o Curso Completo": "Machine Learning with Spark and PySpark: The Complete Course",
  "Detecção de Objetos com YOLO, Darknet, OpenCV e Python": "Object Detection with YOLO, Darknet, OpenCV and Python",
  "Capacitação em Inteligência Artificial": "Artificial Intelligence Training",
  "SQL para Análise de Dados: do Básico ao Avançado": "SQL for Data Analysis: From Basic to Advanced",
  "EBA — Estatística do Básico ao Avançado": "EBA — Statistics from Basic to Advanced",
  "Formação SQL com MySQL Server da Oracle — ONE (70h)": "SQL with Oracle MySQL Server Learning Path — ONE (70h)",
  "Formação SQL com MySQL Server da Oracle (66h)": "SQL with Oracle MySQL Server Learning Path (66h)",
  "REST APIs com Python e Flask": "REST APIs with Python and Flask",
  "Arquitetura Java: descomplicando a Clean Architecture": "Java Architecture: Demystifying Clean Architecture",
  "Formação Java e Spring Framework T6 — ONE (108h)": "Java and Spring Framework Learning Path T6 — ONE (108h)",
  "Formação Java e Spring Boot (34h)": "Java and Spring Boot Learning Path (34h)",
  "Programa Oracle Next Education F2 T6 — Back-end (303h, 6 formações)": "Oracle Next Education F2 T6 Program — Back End (303h, 6 learning paths)",
  "Formação Java Web: Spring Boot (40h)": "Java Web Learning Path: Build Applications with Spring Boot (40h)",
  "Formação Java e Orientação a Objetos — ONE (49h)": "Java and Object-Oriented Programming Learning Path — ONE (49h)",
  "Formação Aprenda a programar em Java com Orientação a Objetos (39h)": "Learn to Program in Java with Object-Oriented Programming Learning Path (39h)",
  "Formação Iniciante em Programação — ONE (HTML, CSS e JS, 54h)": "Programming Beginner Learning Path — ONE (HTML, CSS and JS, 54h)",
  "Lógica de programação: explore funções e listas": "Programming Logic: Explore Functions and Lists",
  "Lógica de programação: mergulhe em programação com JavaScript": "Programming Logic: Dive into Programming with JavaScript",
  "AWS Lambda com Python e Serverless Framework": "AWS Lambda with Python and the Serverless Framework",
  "Formação Oracle Cloud Infrastructure — ONE (21h)": "Oracle Cloud Infrastructure Learning Path — ONE (21h)",
  "AWS para Iniciantes (curso preparatório)": "AWS for Beginners (preparatory course)",
  "Git e GitHub: compartilhando e colaborando em projetos": "Git and GitHub: Sharing and Collaborating on Projects",
  "Curso de Shell Script do Iniciante ao Avançado": "Shell Script Course from Beginner to Advanced",
  "Capacitação Profissional em Sistemas Embarcados (160h)": "Professional Training in Embedded Systems (160h)",
  "Robotics: Aerial Robotics": "Robotics: Aerial Robotics",
  "Python 3 do Básico ao Avançado (com projetos reais)": "Python 3 from Basic to Advanced (with real projects)",
  "Aprendendo C++ — Básico ao Avançado": "Learning C++ — Basic to Advanced",
  "Programação Orientada a Objetos em C++": "Object-Oriented Programming in C++",
  "Introdução à Ciência da Computação com Python — Parte 2": "Introduction to Computer Science with Python — Part 2",
  "Introdução à Ciência da Computação com Python — Parte 1": "Introduction to Computer Science with Python — Part 1",
  "Trilha Minha carreira (40h)": "My Career Track (40h)",
  "Trilha Minha carreira (32h)": "My Career Track (32h)",
  "Formação Empreendedorismo, Agilidade e Protagonismo na Carreira — ONE (54h)": "Entrepreneurship, Agility and Career Leadership Learning Path — ONE (54h)",
  "Propósito profissional: seja protagonista da sua carreira": "Professional Purpose: Be the Protagonist of Your Career",
  "Formação Desenvolvimento Pessoal — ONE (38h)": "Personal Development Learning Path — ONE (38h)",
};

// Agrupados por categoria; dentro de cada uma, do mais recente para o mais antigo
const CERTIFICATIONS: CertificationData[] = [
  // IA, ML & Deep Learning
  { title: "AWS Agentic AI Demonstrated (microcredencial)", issuer: "Amazon Web Services", date: "nov 2026", category: "ai", link: "https://www.credly.com/badges/1cd036e5-8cf8-4c43-a3c3-11c70eb1bf9b" },
  { title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents", issuer: "Udemy · Ligency, Ed Donner", date: "nov 2026", category: "ai", link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-2051246d-bb2a-497d-905f-8d73213149e3.pdf" },
  { title: "Claude Academy: Model Context Protocol, tópicos avançados",  issuer: "Anthropic",          date: "nov 2026", category: "ai", link: "https://academy.claude.com/verify/00adbaa8fd71630747a688befdb7a9a2" },
  { title: "Formação IA Generativa — ONE (ChatGPT, 25h)",             issuer: "Alura · Oracle ONE", date: "out 2024", category: "ai", link: alura("degree-ia-generativa-one-797632") },
  { title: "AWS Machine Learning Foundations",                          issuer: "Udacity",            date: "out 2021", category: "ai" },
  { title: "Aprendizagem por Reforço com Deep Learning, PyTorch e Python", issuer: "Udemy",           date: "2021", category: "ai", link: UDEMY + "UC-0e7a0cc8-54f6-4720-bd15-740088404273" },
  { title: "Machine Learning e Data Science com Python de A a Z",      issuer: "Udemy",              date: "2021", category: "ai", link: UDEMY + "UC-e38f3500-7c76-40d9-aa3d-414dfc3a9d9c" },
  { title: "Deep Learning com Python de A a Z — O Curso Completo",     issuer: "Udemy",              date: "2021", category: "ai", link: UDEMY + "UC-63c2f666-44e2-4525-a0f3-a6a05df483b6" },
  { title: "Manual Prático do Deep Learning — Redes Neurais Profundas",issuer: "Udemy",              date: "2021", category: "ai", link: UDEMY + "UC-c7e188bb-d877-401e-b7de-b2d7e21ba584" },
  { title: "Redes Neurais Artificiais em Python",                       issuer: "Udemy",              date: "2021", category: "ai", link: UDEMY + "UC-26899d66-2d96-474d-8194-dccdee108035" },
  { title: "Machine Learning com Spark e PySpark: o Curso Completo",   issuer: "Udemy",              date: "2021", category: "ai", link: UDEMY + "UC-d57f72b3-2a1f-480b-8294-5c6fcbdca523" },
  { title: "Detecção de Objetos com YOLO, Darknet, OpenCV e Python",   issuer: "Udemy",              date: "2021", category: "ai", link: UDEMY + "UC-328f4454-77d0-44de-b032-8d1e5a4cc923" },
  { title: "Capacitação em Inteligência Artificial",                    issuer: "IFAL",               date: "jan 2021", category: "ai" },
  // Dados & Estatística
  { title: "SQL para Análise de Dados: do Básico ao Avançado",          issuer: "Udemy · Data Driven School", date: "nov 2026", category: "data", link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-4d1b7627-1f68-4697-bfef-2e5e3edc3aa1.pdf" },
  { title: "EBA — Estatística do Básico ao Avançado",                  issuer: "EBA",                date: "abr 2025", category: "data" },
  { title: "Formação SQL com MySQL Server da Oracle — ONE (70h)",       issuer: "Alura · Oracle ONE", date: "nov 2024", category: "data", link: alura("degree-oracle-mysql-one-401691") },
  { title: "Formação SQL com MySQL Server da Oracle (66h)",                   issuer: "Alura", date: "nov 2024", category: "data", link: alura("degree-oracle-mysql-v3983-3983") },
  // Back-end & APIs
  { title: "REST APIs com Python e Flask",                              issuer: "Udemy",              date: "out 2025", category: "backend", link: UDEMY + "UC-563dd22a-5969-472b-903f-810314964a90" },
  { title: "Arquitetura Java: descomplicando a Clean Architecture",     issuer: "Alura · Oracle ONE", date: "set 2024", category: "backend", link: ALURA_FULL },
  { title: "Formação Java e Spring Framework T6 — ONE (108h)",          issuer: "Alura · Oracle ONE", date: "jul 2024", category: "backend", link: alura("degree-spring-framework-turma6-one-733547") },
  { title: "Formação Java e Spring Boot (34h)",                         issuer: "Alura",              date: "jul 2024", category: "backend", link: alura("degree-spring-boot-3-475714") },
  { title: "Programa Oracle Next Education F2 T6 — Back-end (303h, 6 formações)", issuer: "Alura · Oracle ONE", date: "jul 2024", category: "backend", link: ALURA_PROGRAM + "deb0e367-c4ec-486d-9572-9eeb41e2bb63" },
  { title: "Formação Java Web: Spring Boot (40h)",                            issuer: "Alura",              date: "jun 2024", category: "backend", link: alura("degree-java-web-spring-boot-596328") },
  { title: "Formação Java e Orientação a Objetos — ONE (49h)",                issuer: "Alura · Oracle ONE", date: "abr 2024", category: "backend", link: alura("degree-java-turma6-one-733558") },
  { title: "Formação Aprenda a programar em Java com Orientação a Objetos (39h)", issuer: "Alura",          date: "abr 2024", category: "backend", link: alura("degree-java-568827") },
  // Front-end & Web
  { title: "Formação Iniciante em Programação — ONE (HTML, CSS e JS, 54h)",  issuer: "Alura · Oracle ONE", date: "jan 2024", category: "frontend", link: alura("degree-logica-de-programacao-turma-6-oracle-one-695775") },
  { title: "Lógica de programação: explore funções e listas",           issuer: "Alura",              date: "jan 2024", category: "frontend", link: ALURA + "12c3d19a-9bff-4631-9f24-7c3b2d32586f" },
  { title: "Lógica de programação: mergulhe em programação com JavaScript", issuer: "Alura",          date: "jan 2024", category: "frontend", link: ALURA + "b15ab008-646e-4be8-a576-85364f54ec68" },
  // Cloud & DevOps
  { title: "AWS Lambda com Python e Serverless Framework",              issuer: "Udemy",              date: "abr 2024", category: "cloud", link: UDEMY + "UC-e9b6a86d-443f-47a8-81b9-9f4f46a20ef8" },
  { title: "Formação Oracle Cloud Infrastructure — ONE (21h)",                issuer: "Alura · Oracle ONE", date: "nov 2024", category: "cloud", link: alura("degree-oracle-cloud-infraestructure-one-416381") },
  { title: "AWS para Iniciantes (curso preparatório)",                   issuer: "Udemy",              date: "dez 2023", category: "cloud", link: UDEMY + "UC-e5431d02-ba73-4cde-ab87-ce987e558d55" },
  { title: "Git e GitHub: compartilhando e colaborando em projetos",    issuer: "Alura",              date: "jan 2024", category: "cloud", link: ALURA + "95e10d93-4b98-4e9a-8d99-6e8b524c91f4" },
  { title: "Curso de Shell Script do Iniciante ao Avançado",            issuer: "Udemy",              date: "2021", category: "cloud", link: UDEMY + "UC-f7ab28e8-928a-4b9f-a672-bf722c0c5493" },
  // Embarcados, IoT & Robótica
  { title: "Capacitação Profissional em Sistemas Embarcados (160h)",    issuer: "IFMA · SOFTEX",      date: "nov 2024", category: "embedded" },
  { title: "Robotics: Aerial Robotics",                                 issuer: "Univ. of Pennsylvania", date: "fev 2022", category: "embedded", link: "https://coursera.org/verify/AFGKYGDN62AD" },
  // Fundamentos de programação
  { title: "Python 3 do Básico ao Avançado (com projetos reais)",       issuer: "Udemy",              date: "jan 2021", category: "dev", link: UDEMY + "UC-a3b4a8cd-1d0d-4238-ba05-b92c0558d1e8" },
  { title: "Aprendendo C++ — Básico ao Avançado",                       issuer: "Udemy",              date: "2021", category: "dev", link: UDEMY + "UC-54fbb592-d496-45ef-879f-55530fa29b96" },
  { title: "Programação Orientada a Objetos em C++",                    issuer: "Udemy",              date: "2021", category: "dev", link: UDEMY + "UC-a926438a-7437-4633-8339-75bb7d7c7f0b" },
  { title: "Introdução à Ciência da Computação com Python — Parte 2",   issuer: "Coursera · IME USP", date: "nov 2020", category: "dev", link: "https://coursera.org/verify/H6MVL62HNL2M" },
  { title: "Introdução à Ciência da Computação com Python — Parte 1",   issuer: "Coursera · IME USP", date: "abr 2020", category: "dev", link: "https://coursera.org/verify/HYE73UXFY7G4" },
  // Carreira & desenvolvimento pessoal
  { title: "Trilha Minha carreira (40h)",                             issuer: "Alura",              date: "abr 2024", category: "career", link: alura("degree-minha-carreira-v349835-349835") },
  { title: "Trilha Minha carreira (32h)",                             issuer: "Alura",              date: "abr 2024", category: "career", link: alura("degree-minha-carreira-v131189-131189") },
  { title: "Formação Empreendedorismo, Agilidade e Protagonismo na Carreira — ONE (54h)", issuer: "Alura · Oracle ONE", date: "mai 2024", category: "career", link: alura("degree-empreendedorismo-e-agilidade-turma6-one-733647") },
  { title: "Propósito profissional: seja protagonista da sua carreira", issuer: "Alura",              date: "abr 2024", category: "career", link: ALURA + "a5a37bd9-9614-469c-86dc-9582c3d85e37" },
  { title: "Formação Desenvolvimento Pessoal — ONE (38h)",                    issuer: "Alura · Oracle ONE", date: "jan 2024", category: "career", link: alura("degree-desenvolvimento-pessoal-turma6-one-695707") },
];

// ─── Credentials ───────────────────────────────────────────────────────────
// Certificações de fornecedor (exames), separadas dos certificados de curso.
// 'earned' = conquistada; 'planned' = em preparação.
export const getCredentials = (lang: Language): CredentialData[] => {
  const pt = lang === 'pt';
  return [
    {
      title: "AWS Agentic AI Demonstrated",
      issuer: "Amazon Web Services",
      logo: "aws",
      status: "earned",
      level: pt ? "Microcredencial" : "Microcredential",
      date: pt ? "nov 2026" : "Nov 2026",
      description: pt
        ? "Exame prático em laboratório, com tempo: diagnosticar, consertar, integrar e melhorar agentes no Amazon Bedrock (AgentCore) e Bedrock Guardrails num ambiente AWS real."
        : "A timed, hands-on exam lab: troubleshooting, repairing, integrating and enhancing Bedrock agents (AgentCore) and Bedrock Guardrails in a real AWS environment.",
      badge: "/assets/certificados/aws-agentic-ai-badge.webp",
      certificate: "/assets/certificados/aws-agentic-ai-demonstrated.pdf",
      certificateImage: "/assets/certificados/aws-agentic-ai-demonstrated.webp",
      verify: "https://www.credly.com/badges/1cd036e5-8cf8-4c43-a3c3-11c70eb1bf9b",
    },
    {
      title: "AWS Certified Generative AI Developer",
      issuer: "Amazon Web Services",
      logo: "aws",
      status: "planned",
      level: "Professional",
      code: "AIP-C01",
      description: pt
        ? "Aplicações e agentes de IA generativa em produção com o Amazon Bedrock: integração de modelos, RAG, segurança e governança, avaliação."
        : "Production generative-AI applications and agents with Amazon Bedrock: model integration, RAG, safety and governance, evaluation.",
      info: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
    },
    {
      title: "AWS Certified Machine Learning Engineer",
      issuer: "Amazon Web Services",
      logo: "aws",
      status: "planned",
      level: "Associate",
      code: "MLA-C01",
      description: pt
        ? "Preparar dados, treinar, implantar e monitorar modelos de ML na AWS, com SageMaker e MLOps."
        : "Preparing data, training, deploying and monitoring ML models on AWS, with SageMaker and MLOps.",
      info: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/",
    },
    {
      title: "AWS Certified AI Practitioner",
      issuer: "Amazon Web Services",
      logo: "aws",
      status: "planned",
      level: "Foundational",
      code: "AIF-C01",
      description: pt
        ? "Fundamentos de IA, ML e IA generativa na AWS, uso responsável e segurança."
        : "Foundations of AI, ML and generative AI on AWS, responsible use and security.",
      info: "https://aws.amazon.com/certification/certified-ai-practitioner/",
    },
    {
      title: "Claude Certified Architect",
      issuer: "Anthropic",
      logo: "anthropic",
      status: "planned",
      level: "Foundations",
      code: "CCA-F",
      description: pt
        ? "Projetar e construir sistemas de agentes com Claude: ferramentas, MCP, contexto, avaliação e segurança."
        : "Designing and building agent systems with Claude: tools, MCP, context, evaluation and safety.",
      info: "https://www.claude.com/blog/four-role-based-claude-certifications",
    },
  ];
};

// Logos (ids de components/brands.ts) das plataformas e fornecedores com certificados, em destaque acima da lista
export const CERT_PLATFORMS: { id: string; name: string }[] = [
  { id: "aws",        name: "AWS" },
  { id: "anthropic",  name: "Anthropic" },
  { id: "udemy",      name: "Udemy" },
  { id: "oracle-one", name: "Oracle ONE · Alura" },
  { id: "coursera",   name: "Coursera" },
  { id: "udacity",    name: "Udacity" },
];

export const getCertifications = (lang: Language): CertificationData[] =>
  lang === 'pt'
    ? CERTIFICATIONS
    : CERTIFICATIONS.map(c => (CERT_TITLES_EN[c.title] ? { ...c, title: CERT_TITLES_EN[c.title], original: c.title } : c));
