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
        "<strong>Arquitetura agêntica:</strong> no <strong>Secure Agentic Supply Chain</strong> recriei os seis desafios do laboratório <strong>AWS Agentic AI</strong> (microcredencial conquistada) com orquestrador e especialista, ferramentas por <strong>MCP</strong>, delegação por <strong>A2A</strong>, RAG e memória no padrão do <strong>Bedrock AgentCore</strong>, e com o que um sistema real precisa: guardrails com trilha de segurança, dados pessoais pseudonimizados antes do modelo (LGPD), escopo OAuth2 por ferramenta e rede sem saída para a internet. Nove ameaças do OWASP Top 10 para LLM têm teste de ataque, e mais de 1.200 testes rodam no CI.",
        "<strong>Pesquisa aplicada (UFABC, projeto financiado pela AFOSR):</strong> num supervisor com <strong>agentes LLM</strong> para um conversor de energia, construí a <strong>memória de casos (RAG)</strong>, que recupera falhas parecidas e reaproveita a receita já validada, cortando 76% das chamadas ao LLM, e a <strong>planta simulada</strong> no Simulink, em software-in-the-loop, com a detecção de falhas (<strong>filtro de Kalman</strong> UKF e CUSUM) e a ligação ao supervisor por ZeroMQ e MQTT. 1º autor no <strong>CBA 2026</strong>.",
        "<strong>Produção (Verzel):</strong> como <strong>Desenvolvedor Backend & IA</strong>, entreguei funções de voz com IA e integrações multi-tenant na plataforma de agentes <strong>Lunella</strong>, com Java (Quarkus), Vue.js e AWS serverless. Cada cliente conecta a própria conta de voz, com a chave criptografada, e integrei agentes de voz para atendimento por telefone, numa plataforma de mais de 9 microsserviços. A função de voz foi peça central da venda da plataforma em modelo white label, e a venda foi fechada.",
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
        { k: "Avaliação & confiabilidade", t: "Medir antes de confiar no agente", d: "Conjuntos de casos com resposta conhecida para comparar agente e pipeline fixo, observabilidade com Langfuse, troca de provedor com LiteLLM, limite de passos e revisão humana. Testes de ataque para cada ameaça e uma porta de segurança determinística antes de qualquer ação do agente.", tags: ["Langfuse", "LiteLLM", "Avaliação", "Testes de ataque", "Pytest", "Hypothesis"] },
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
        "<strong>Agentic architecture:</strong> in <strong>Secure Agentic Supply Chain</strong> I rebuilt the six challenges of the <strong>AWS Agentic AI</strong> lab (microcredential earned) with an orchestrator and a specialist, tools over <strong>MCP</strong>, delegation over <strong>A2A</strong>, RAG and memory shaped like <strong>Bedrock AgentCore</strong>, plus what a real system needs: guardrails with a security trace, personal data pseudonymized before the model (LGPD), an OAuth2 scope per tool and a network with no route out. Nine OWASP Top 10 for LLM threats have attack tests, and 1,200+ tests run in CI.",
        "<strong>Applied research (UFABC, AFOSR-funded project):</strong> in a supervisor where <strong>LLM agents</strong> close the loop with a power converter, I built the <strong>case memory (RAG)</strong>, which retrieves similar faults and reuses the already validated recipe, cutting LLM calls by 76%, and the <strong>simulated plant</strong> in Simulink, in software-in-the-loop, with its fault detection (an <strong>unscented Kalman filter</strong> and CUSUM) and its link to the supervisor over ZeroMQ and MQTT. First author at <strong>CBA 2026</strong>.",
        "<strong>Production (Verzel):</strong> as a <strong>Backend & AI Developer</strong>, I delivered voice AI features and multi-tenant integrations for <strong>Lunella</strong>, an AI agent platform, with Java (Quarkus), Vue.js and AWS serverless. Each client connects its own voice account, with the key stored encrypted, and I integrated voice agents for phone support, on a platform of 9+ microservices. The voice feature was central to selling the platform as a white-label product, and the deal closed.",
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
        { k: "Evaluation & reliability", t: "Measure before trusting the agent", d: "Case sets with known answers to compare an agent against a fixed pipeline, observability with Langfuse, provider fallback with LiteLLM, step limits and human review. Attack tests for every threat and a deterministic safety gate before any agent action.", tags: ["Langfuse", "LiteLLM", "Evals", "Attack tests", "Pytest", "Hypothesis"] },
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
      ? "Supervisão autônoma de um conversor Buck com agentes LLM (CrewAI): os agentes diagnosticam a falha e especificam a receita de controle, e o cálculo dos ganhos, a porta de segurança e o veredito são determinísticos. Uma memória de casos no estilo RAG (PostgreSQL com pgvector) reaproveita receitas validadas e cortou 76% das chamadas ao LLM. A planta no Simulink, em software-in-the-loop, detecta a falha com filtro de Kalman (UKF) e CUSUM; 169 episódios, nenhum instável."
      : "Autonomous supervision of a buck converter with LLM agents (CrewAI): the agents diagnose the fault and specify the control recipe, while gain computation, the safety gate and the verdict stay deterministic. A RAG-style case memory (PostgreSQL with pgvector) reuses validated recipes and cut LLM calls by 76%. The Simulink plant, in software-in-the-loop, detects the fault with an unscented Kalman filter and CUSUM; 169 episodes, none unstable.",
    tags: ["Python", "LLM agents", "RAG", "pgvector", lang === 'pt' ? "Filtro de Kalman" : "Kalman filter", "CUSUM", "Simulink"],
    lab: {
      label:  lang === 'pt' ? "Projeto de pesquisa" : "Research project",
      img:    "logos/labs/idra.webp",
      imgPos: "center 18%",
      name:   "IDRA",
      full:   lang === 'pt' ? "Inteligência em Diagnóstico e Reconfiguração para Antifragilidade" : "Intelligent Diagnosis and Reconfiguration for Antifragility",
      line:   lang === 'pt' ? "Agentes LLM e Controle Autônomo" : "LLM Agents and Autonomous Control",
      note:   lang === 'pt' ? "Projeto financiado pela AFOSR (Força Aérea dos EUA), bolsa FUNDEP" : "Funded by the U.S. Air Force Office of Scientific Research; FUNDEP fellowship",
    },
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
      ? "Controle preditivo de conjunto finito (FCS-MPC) para inversores conectados à rede, com o modelo da planta identificado online (ARX via RLS) e combinado com aprendizado por reforço profundo (DQN, em PyTorch). Ensaios reprodutíveis: modelo do Simulink gerado por script, mais de 1.700 execuções conferidas por hash SHA-256 e análise pré-registrada em Python, para que cada resultado possa ser refeito do zero. Artigo apresentado no CBA 2026."
      : "Finite control set predictive control (FCS-MPC) for grid-connected inverters, with the plant model identified online (ARX via RLS) and combined with deep reinforcement learning (DQN, in PyTorch). Reproducible trials: a script-generated Simulink model, 1,700+ runs verified by SHA-256 hash and a pre-registered analysis in Python, so every result can be rebuilt from scratch. Paper presented at CBA 2026.",
    tags: ["PyTorch", "Deep RL", "DQN", "FCS-MPC", "MATLAB", "SciPy", lang === 'pt' ? "Reprodutibilidade" : "Reproducibility"],
    lab: {
      img:   "logos/labs/lince.webp",
      name:  "LINCE",
      full:  lang === 'pt' ? "Laboratório de Inteligência, Controle e Eletrônica" : "Intelligence, Control and Electronics Laboratory",
      line:  lang === 'pt' ? "Inteligência Artificial e Controle" : "Artificial Intelligence and Control",
      note:  lang === 'pt' ? "Grupo de pesquisa certificado no CNPq" : "Research group certified by CNPq",
      link:  "https://linceufpa.github.io/",
    },
  },
];

// ─── Projects ──────────────────────────────────────────────────────────────
export const getProjects = (lang: Language): ProjectData[] => {
  const pt = lang === 'pt';
  return [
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
        { label: pt ? "Testes" : "Tests", value: pt ? "1.200+" : "1,200+" },
        { label: pt ? "Acurácia do guardrail" : "Guardrail accuracy", value: pt ? "0,77 → 0,94" : "0.77 → 0.94" },
      ],
      problem:  pt
        ? "Agentes de LLM recebem perguntas com CPF e nomes, leem documentos que podem conter injeção de prompt, lembram conversas e chamam ferramentas com permissão de escrita. Sem controles, os dados pessoais vão parar no provedor do modelo e um documento malicioso muda o comportamento do agente."
        : "LLM agents receive questions with CPFs and names, read documents that may carry prompt injections, remember conversations and call tools with write access. Without controls, personal data ends up at the model provider and a malicious document changes the agent's behaviour.",
      solution: pt
        ? "Orquestrador (Strands, contrato do AgentCore Runtime) com guardrails no padrão Bedrock e trace de segurança; CPF, CNPJ e CNH validados por dígito e trocados por pseudônimos num cofre cifrado (Valkey) antes do modelo; ferramentas por MCP com escopo OAuth2 por ferramenta (Keycloak); especialista de documentos por A2A que põe em quarentena trechos envenenados (OpenSearch k-NN); memória que só guarda pseudônimos; toda escrita aprovada por uma pessoa; fila assíncrona com idempotência, retry com circuit breaker e modelo reserva local; observabilidade com OpenTelemetry e Langfuse; e rede sem saída para a internet, com um único proxy de saída."
        : "An orchestrator (Strands, AgentCore Runtime contract) with Bedrock-style guardrails and a security trace; CPF, CNPJ and CNH validated by check digit and swapped for pseudonyms in an encrypted vault (Valkey) before the model; tools over MCP with an OAuth2 scope per tool (Keycloak); a document specialist over A2A that quarantines poisoned chunks (OpenSearch k-NN); memory that stores only pseudonyms; every write approved by a person; an async queue with idempotency, retries with a circuit breaker and a local fallback model; observability with OpenTelemetry and Langfuse; and a network with no route out except one egress proxy.",
      impact: pt
        ? "Construído depois de conquistar a microcredencial AWS Agentic AI Demonstrated. Nove ameaças do OWASP Top 10 para LLM têm teste de ataque, e avaliações offline (guardrails, dados pessoais, busca e agente) barram regressão no CI. O guardrail em cascata subiu a acurácia de 0,77 para 0,94 com 25% menos chamadas ao modelo. 28 decisões de arquitetura documentadas, e a documentação explica como levar tudo para o Amazon Bedrock AgentCore."
        : "Built after earning the AWS Agentic AI Demonstrated microcredential. Nine OWASP Top 10 for LLM threats have attack tests, and offline evals (guardrails, personal data, retrieval and agent) block regressions in CI. A cascading guardrail raised accuracy from 0.77 to 0.94 with 25% fewer model calls. 28 documented architecture decisions, and the documentation explains how to take it all to Amazon Bedrock AgentCore.",
      diagram: { src: "/assets/arquitetura/secure_agentic_aws.webp", caption: pt
        ? "Arquitetura alvo na AWS (Amazon Bedrock AgentCore): projetada, não provisionada. O sistema roda localmente com Docker Compose, com um substituto de código aberto para cada serviço."
        : "Target architecture on AWS (Amazon Bedrock AgentCore): designed, not provisioned. The system runs locally on Docker Compose, with an open-source stand-in for each service." },
      tags:  ["Python", "Strands Agents", "MCP", "A2A", "Bedrock AgentCore", "LiteLLM", "Langfuse", "Presidio", "Keycloak", "OpenSearch", "Docker"],
      link:  "https://oseiasdfarias.github.io/secure-agentic-supply-chain/",
      github: "https://github.com/oseiasdfarias/secure-agentic-supply-chain",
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
      diagram: { src: "/assets/arquitetura/rastro_arch.webp", caption: pt
        ? "Agente LangGraph com ferramentas validadas sobre CRM e ERP sintéticos no Postgres; checagem de evidência e revisão humana antes do relatório; LiteLLM com cache no Redis e traces no Langfuse."
        : "LangGraph agent with validated tools over a synthetic CRM and ERP in Postgres; evidence check and human review before the report; LiteLLM with a Redis cache and Langfuse traces." },
      tags:  ["Python", "LangGraph", "LiteLLM", "pgvector", "FastAPI", "Docker"],
      link:  "",
      github: "https://github.com/Oseiasdfarias/rastro-agent",
    },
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
      diagram: { src: "/assets/arquitetura/vibration_aws.webp", caption: pt
        ? "Arquitetura na AWS: 3 réplicas sem estado atrás de um load balancer, modelos no S3 e estado dos alertas no Redis. Localmente: nginx, SeaweedFS e Redis."
        : "Architecture on AWS: 3 stateless replicas behind a load balancer, models in S3 and alert state in Redis. Locally: nginx, SeaweedFS and Redis." },
      tags:  ["Python", "FastAPI", "Redis", "S3", "nginx", "Docker", "Pytest"],
      link:  "",
      github: "https://github.com/Oseiasdfarias/vibration-anomaly-detection",
    },
    {
      id:       "fraud-detection",
      summary:  pt
        ? "Detecção de fraude em cartão de ponta a ponta: decisão em milissegundos, back office por eventos na AWS e retreino com o feedback dos analistas, rodando local no LocalStack."
        : "End-to-end card fraud detection: decisions in milliseconds, an event-driven back office on AWS and retraining from analyst feedback, running locally on LocalStack.",
      title:    pt ? "Detecção de fraude em tempo real, orientada a eventos" : "Real-time, event-driven fraud detection",
      year:     "2026",
      category: pt ? "MLOps · Sistemas orientados a eventos" : "MLOps · Event-driven systems",
      featured: true,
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
        ? "Funcionalidades de ponta a ponta na Lunella, plataforma de agentes de IA: funções de voz em que cada empresa cliente conecta a própria conta de IA de voz, com chave guardada criptografada e prévia das vozes; integração com uma plataforma de agentes de voz para atendimento por telefone, com cadastro de números e transferência entre agentes especialistas. Plataforma com 9+ microsserviços: agentes LLM (TaskingAI), Java reativo (Quarkus, PostgreSQL, Redis, Keycloak), Vue.js, GraphQL e serviços serverless na AWS. A função de voz foi peça central da venda da plataforma em modelo white label (venda fechada), e entreguei assistentes de IA para empresas clientes, em produção."
        : "End-to-end features for Lunella, an AI agent platform: voice features where each customer company connects its own voice AI account, with encrypted key storage and voice previews; integration with a voice-agent platform so customers run their agents over the phone, with phone number setup and call routing between specialist agents. A 9+ microservice platform: LLM agents (TaskingAI), reactive Java (Quarkus, PostgreSQL, Redis, Keycloak), Vue.js, GraphQL and AWS serverless services. The voice feature was central to selling the platform as a white-label product (deal closed), and I delivered AI assistants to customer companies, running in production.",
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
      title:       pt ? "Oficial de Manutenção (terceirizado)"           : "Maintenance Officer (contractor)",
      company:     "Dow",
      brand:       "dow",
      period:      pt ? "jul 2024 a fev 2025"                            : "Jul 2024 to Feb 2025",
      type:        "industry",
      current:     false,
      description: pt
        ? "Planta de Breu Branco (PA). Escrevi e revisei procedimentos operacionais padrão da manutenção elétrica e mecânica, com classificação de risco das atividades, abri processos de gestão de mudança (MOC) e diagnostiquei falhas elétricas e eletromecânicas em campo."
        : "Breu Branco plant (Pará). I wrote and revised standard operating procedures for electrical and mechanical maintenance, with risk classification of each activity, opened management-of-change (MOC) requests and diagnosed electrical and electromechanical faults in the field.",
      tags: [pt ? "Manutenção industrial" : "Industrial maintenance", pt ? "Procedimentos" : "Procedures", "MOC"],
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
      title:       pt ? "Início na indústria e na energia"              : "Early career in industry and energy",
      company:     pt ? "Dow Corning · Eletrobras (UHE Tucuruí) · IBGE"  : "Dow Corning · Eletrobras (Tucuruí plant) · IBGE",
      brand:       "dow",
      period:      "2014 — 2018",
      type:        "industry",
      current:     false,
      description: pt
        ? "Estágios em manutenção elétrica industrial e numa usina hidrelétrica, e coleta de dados em campo para o IBGE. É de onde vem meu hábito de olhar o sistema inteiro, do equipamento ao dado, e não só o modelo."
        : "Internships in industrial electrical maintenance and at a hydroelectric plant, and field data collection for IBGE. That is where my habit of looking at the whole system, from the equipment to the data, not only the model, comes from.",
      tags: [pt ? "Indústria" : "Industry", pt ? "Energia" : "Energy", pt ? "Dados de campo" : "Field data"],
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
        ? "Controle preditivo model-free · Deep RL/DQN · eletrônica de potência · identificação de sistemas · visão computacional · membro do grupo de pesquisa LINCE (CNPq), linha Inteligência Artificial e Controle"
        : "Model-free predictive control · Deep RL/DQN · power electronics · system identification · computer vision · member of the LINCE research group (CNPq), Artificial Intelligence and Control line",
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
      title:       pt ? "Explorando o potencial do Laboratório Virtual de Controle de Sistemas com VPython no ensino de Engenharia: análise e perspectivas para o futuro"
                       : "Exploring the Potential of the VPython Virtual Control Systems Laboratory in Engineering Education: Analysis and Prospects",
      venue:       pt ? "COBENGE 2023 · anais" : "COBENGE 2023 · proceedings",
      date:        "2023",
      description: pt ? "Cota, Y. O., Farias, O. D., Teixeira, R. B., Bayma, R. S. e outros. Laboratório virtual de controle com simuladores 3D em VPython para o ensino de engenharia."
                      : "Cota, Y. O., Farias, O. D., Teixeira, R. B., Bayma, R. S. et al. A virtual control lab with 3D VPython simulators for engineering education.",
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
    { id: 'cloud',    label: pt ? "Cloud & DevOps"                : "Cloud & DevOps" },
    { id: 'embedded', label: pt ? "Embarcados, IoT & Robótica"    : "Embedded, IoT & Robotics" },
  ];
};

// Nomes em inglês dos certificados (o original em português fica no tooltip do cartão)
const CERT_TITLES_EN: Record<string, string> = {
  "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents": "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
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
  { title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents", issuer: "Udemy · Ligency, Ed Donner", date: "nov 2026", category: "ai", link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-2051246d-bb2a-497d-905f-8d73213149e3.pdf" },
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
  { title: "Programa Oracle Next Education F2 T6 — Back-end (303h, 6 formações)", issuer: "Alura · Oracle ONE", date: "jul 2024", category: "backend", link: ALURA_PROGRAM + "deb0e367-c4ec-486d-9572-9eeb41e2bb63" },
  // Cloud & DevOps
  { title: "AWS Lambda com Python e Serverless Framework",              issuer: "Udemy",              date: "abr 2024", category: "cloud", link: UDEMY + "UC-e9b6a86d-443f-47a8-81b9-9f4f46a20ef8" },
  { title: "Git e GitHub: compartilhando e colaborando em projetos",    issuer: "Alura",              date: "jan 2024", category: "cloud", link: ALURA + "95e10d93-4b98-4e9a-8d99-6e8b524c91f4" },
  { title: "Curso de Shell Script do Iniciante ao Avançado",            issuer: "Udemy",              date: "2021", category: "cloud", link: UDEMY + "UC-f7ab28e8-928a-4b9f-a672-bf722c0c5493" },
  // Embarcados, IoT & Robótica
  { title: "Capacitação Profissional em Sistemas Embarcados (160h)",    issuer: "IFMA · SOFTEX",      date: "nov 2024", category: "embedded" },
  { title: "Robotics: Aerial Robotics",                                 issuer: "Univ. of Pennsylvania", date: "fev 2022", category: "embedded", link: "https://coursera.org/verify/AFGKYGDN62AD" },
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
      featured: true,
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
      title: "Building Agentic Applications on Databricks",
      issuer: "Databricks Academy",
      logo: "databricks",
      status: "earned",
      featured: true,
      level: "Knowledge Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "Aplicações agênticas de nível de produção: ferramentas governadas com Unity Catalog e MCP, sistemas de um e de vários agentes com o OpenAI Agents SDK, Agent Bricks e Genie orquestrados por um agente supervisor, e tracing com MLflow para observar a execução, do protótipo ao deploy. Aprovação com 80% ou mais."
        : "Production-grade agentic applications: governed tools with Unity Catalog and MCP, single and multi-agent systems with the OpenAI Agents SDK, Agent Bricks and Genie orchestrated by a supervisor agent, and MLflow tracing to observe execution, from prototype to deployment. Passed with a score of 80% or higher.",
      badge: "/assets/certificados/databricks-agentic-apps-badge.webp",
      verify: "https://credentials.databricks.com/102f0907-9c71-48eb-8bd3-abba04145fad",
    },
    {
      title: "Building RAG Agents with Agent Bricks",
      issuer: "Databricks Academy",
      logo: "databricks",
      status: "earned",
      featured: true,
      level: "Knowledge Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "Agentes de recuperação com o Agent Bricks: documentos não estruturados convertidos em dados com AI Functions, chunking para busca semântica, índices no Vector Search e Knowledge Assistants em produção com várias fontes de conhecimento. Aprovação com 80% ou mais."
        : "Retrieval agents with Agent Bricks: unstructured documents parsed into data with AI Functions, chunking for semantic retrieval, Vector Search indexes and production Knowledge Assistants backed by multiple knowledge sources. Passed with a score of 80% or higher.",
      badge: "/assets/certificados/databricks-rag-agents-badge.webp",
      verify: "https://credentials.databricks.com/c04e71ea-4067-405d-a83a-8bd4e86df782",
    },
    {
      title: "Claude with Amazon Bedrock",
      issuer: "Anthropic · Claude Academy",
      logo: "anthropic",
      status: "earned",
      level: pt ? "Badge de conclusão" : "Course Completion Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "Integração e deploy do Claude pelo Amazon Bedrock: implementação da API, uso de ferramentas, pipelines de RAG, agentes e aplicações prontas para produção na AWS."
        : "Integrating and deploying Claude through Amazon Bedrock: API implementation, tool use, RAG pipelines, agents, and production-ready applications on AWS.",
      badge: "/assets/certificados/claude-bedrock-badge.webp",
      certificate: "/assets/certificados/claude-bedrock.pdf",
      certificateImage: "/assets/certificados/claude-bedrock.webp",
      verify: "https://academy.claude.com/badges/4521b2ed-54c4-47b4-9a21-35a271c15b85",
    },
    {
      title: "Model Context Protocol: Advanced Topics",
      issuer: "Anthropic · Claude Academy",
      logo: "anthropic",
      status: "earned",
      level: pt ? "Badge de conclusão" : "Course Completion Badge",
      date: pt ? "nov 2026" : "Nov 2026",
      description: pt
        ? "MCP além do básico: sampling, notificações e roots, com demonstrações interativas de cada fluxo do protocolo."
        : "Going beyond MCP basics: sampling, notifications, and roots, with interactive walkthroughs of each protocol flow.",
      badge: "/assets/certificados/claude-mcp-advanced-badge.webp",
      certificate: "/assets/certificados/claude-mcp-advanced.pdf",
      certificateImage: "/assets/certificados/claude-mcp-advanced.webp",
      verify: "https://academy.claude.com/badges/cfa2d48e-4921-4c7e-80c6-6e5e4c664121",
    },
    {
      title: "Generative AI Fundamentals",
      issuer: "Databricks Academy",
      logo: "databricks",
      status: "earned",
      level: pt ? "Acreditação" : "Accreditation",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "Acreditação da Databricks Academy em fundamentos de IA generativa, com aprovação de 70% ou mais. Não expira."
        : "Databricks Academy accreditation in generative AI fundamentals, passed with a score of 70% or higher. Does not expire.",
      badge: "/assets/certificados/databricks-genai-fundamentals-badge.webp",
      certificate: "/assets/certificados/databricks-genai-fundamentals.pdf",
      certificateImage: "/assets/certificados/databricks-genai-fundamentals.webp",
      verify: "https://credentials.databricks.com/8169389b-7a73-4b42-9301-a2d0968cd522",
    },
    // Google Skills: trilha Gen AI Leader (5 cursos), do último para o primeiro
    {
      title: "Gen AI Agents: Transform Your Organization",
      issuer: "Google Cloud · Gen AI Leader",
      logo: "google",
      status: "earned",
      level: pt ? "Badge de conclusão" : "Completion Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "Agentes de IA generativa sob medida para problemas do negócio: modelos, ciclo de raciocínio e ferramentas, com prática construindo um agente básico. Último curso da trilha Gen AI Leader."
        : "Custom gen AI agents for business problems: models, reasoning loops and tools, with hands-on practice building a basic agent. Final course of the Gen AI Leader learning path.",
      badge: "/assets/certificados/google-genai-agents-transform-org-badge.webp",
      verify: "https://www.skills.google/public_profiles/ba06c8f2-9c5c-48b9-a5c2-26e900393fba/badges/30362233",
    },
    {
      title: "Gen AI Apps: Transform Your Work",
      issuer: "Google Cloud · Gen AI Leader",
      logo: "google",
      status: "earned",
      level: pt ? "Badge de conclusão" : "Completion Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "Aplicações de IA generativa do Google (Workspace com Gemini, Gemini Notebook): grounding, RAG, engenharia de prompt e fluxos automatizados."
        : "Google's gen AI apps (Workspace with Gemini, Gemini Notebook): grounding, RAG, prompt engineering and automated workflows.",
      badge: "/assets/certificados/google-genai-apps-transform-work-badge.webp",
      verify: "https://www.skills.google/public_profiles/ba06c8f2-9c5c-48b9-a5c2-26e900393fba/badges/30361874",
    },
    {
      title: "Gen AI: Navigate the Landscape",
      issuer: "Google Cloud · Gen AI Leader",
      logo: "google",
      status: "earned",
      level: pt ? "Badge de conclusão" : "Completion Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "As camadas de uma solução de IA generativa (infraestrutura, modelo, plataforma, agente, aplicação), as ofertas do Google Cloud e os critérios para escolher uma solução."
        : "The layers of a gen AI solution (infrastructure, model, platform, agent, application), Google Cloud's offerings and how to choose a solution.",
      badge: "/assets/certificados/google-genai-navigate-landscape-badge.webp",
      verify: "https://www.skills.google/public_profiles/ba06c8f2-9c5c-48b9-a5c2-26e900393fba/badges/30360876",
    },
    {
      title: "Gen AI: Unlock Foundational Concepts",
      issuer: "Google Cloud · Gen AI Leader",
      logo: "google",
      status: "earned",
      level: pt ? "Badge de conclusão" : "Completion Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "IA, ML e IA generativa, tipos de dados, limites dos modelos de fundação e desafios de uma IA responsável e segura."
        : "AI vs. ML vs. gen AI, data types, the limits of foundation models and the challenges of responsible, secure AI.",
      badge: "/assets/certificados/google-genai-foundational-concepts-badge.webp",
      verify: "https://www.skills.google/public_profiles/ba06c8f2-9c5c-48b9-a5c2-26e900393fba/badges/30334105",
    },
    {
      title: "Gen AI: Beyond the Chatbot",
      issuer: "Google Cloud · Gen AI Leader",
      logo: "google",
      status: "earned",
      level: pt ? "Badge de conclusão" : "Completion Badge",
      date: pt ? "dez 2026" : "Dec 2026",
      description: pt
        ? "Modelos de fundação, engenharia de prompt e como montar uma estratégia de IA generativa para a organização."
        : "Foundation models, prompt engineering and how to build a gen AI strategy for an organization.",
      badge: "/assets/certificados/google-genai-beyond-chatbot-badge.webp",
      verify: "https://www.skills.google/public_profiles/ba06c8f2-9c5c-48b9-a5c2-26e900393fba/badges/30333210",
    },
    {
      title: "Google Cloud Professional Agentic Architect",
      issuer: "Google Cloud",
      logo: "google",
      status: "planned",
      level: "Professional",
      description: pt
        ? "Arquitetura de agentes no Google Cloud com confiabilidade, custo, segurança e escala: ADK, Agent Skills, AgentOps e sistemas multiagente. Prova em duas partes (questões e laboratórios práticos)."
        : "Agent architecture on Google Cloud with reliability, cost, security and scale in mind: ADK, Agent Skills, AgentOps and multi-agent systems. Two-part exam (questions and hands-on labs).",
      info: "https://cloud.google.com/learn/certification/agentic-architect",
      progress: pt
        ? "Aprovado na turma Get Certified Special Edition · cursos no Google Skills para o voucher"
        : "Accepted into the Get Certified Special Edition cohort · Google Skills courses for the voucher",
    },
    {
      title: "Google Cloud Generative AI Leader",
      issuer: "Google Cloud",
      logo: "google",
      status: "planned",
      level: "Foundational",
      description: pt
        ? "Fundamentos de IA generativa, ofertas de IA generativa do Google Cloud, técnicas para melhorar a saída dos modelos e estratégia de negócio para soluções de IA generativa."
        : "Gen AI fundamentals, Google Cloud's gen AI offerings, techniques to improve model output, and business strategy for gen AI solutions.",
      info: "https://cloud.google.com/learn/certification/generative-ai-leader",
      progress: pt
        ? "Trilha preparatória concluída (5 badges acima) · voucher solicitado"
        : "Prep learning path completed (5 badges above) · exam voucher requested",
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
      progress: pt
        ? "Estudando pela trilha da Escola da Nuvem"
        : "Studying through the Escola da Nuvem learning track",
    },
    // ── Fora da tela até a preparação começar: para mostrar, tire do comentário ──
    /*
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
    */
  ];
};

// Logos (ids de components/brands.ts) das plataformas e fornecedores com certificados, em destaque acima da lista
export const CERT_PLATFORMS: { id: string; name: string }[] = [
  { id: "aws",        name: "AWS" },
  { id: "anthropic",  name: "Anthropic" },
  { id: "databricks", name: "Databricks" },
  { id: "udemy",      name: "Udemy" },
  { id: "oracle-one", name: "Oracle ONE · Alura" },
  { id: "coursera",   name: "Coursera" },
  { id: "udacity",    name: "Udacity" },
];

export const getCertifications = (lang: Language): CertificationData[] =>
  lang === 'pt'
    ? CERTIFICATIONS
    : CERTIFICATIONS.map(c => (CERT_TITLES_EN[c.title] ? { ...c, title: CERT_TITLES_EN[c.title], original: c.title } : c));
