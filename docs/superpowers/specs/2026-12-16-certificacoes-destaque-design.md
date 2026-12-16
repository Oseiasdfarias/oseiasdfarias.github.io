# Certificações: destaque + cards de badges

## Por quê
Vão entrar vários badges do Google Skills. Hoje cada credencial conquistada em §05 é um cartão grande
(badge 150px, descrição, botões, imagem do certificado); com 15–25 itens a seção vira uma rolagem enorme
e os mais relevantes se perdem.

## Objetivo
- Destacar só as credenciais com **exame de peso** e **ligadas a IA agêntica**.
- Mostrar os demais badges como cards médios, fáceis de escanear, com verificação a um clique.
- Acrescentar badges novos editando só `content.ts`.

**Não-objetivos:** mudar a lista de cursos de §06 além de tirar duplicatas; mudar o visual geral do site.
**Anti-objetivo:** esconder nome/emissor atrás de hover (recrutador precisa ler sem interagir).

## Abordagens consideradas
- **A. Três níveis em §05 (escolhida):** Destaque → grade de Badges com filtro por emissor → Em preparação.
  Mudança pequena, reaproveita estilos existentes.
- B. Mural só de imagens com detalhes no hover/pop-up: bonito, mas esconde informação e é pior no celular.
- C. Fonte única de dados para credenciais e cursos: resolve duplicação na raiz, mas é refatoração maior que o problema.

## Desenho
**Dados (`types.ts` / `content.ts`)**
- `CredentialData` ganha `featured?: boolean`. Marcado à mão; a ordem do array define a ordem na tela.
- Destaque inicial: AWS Agentic AI Demonstrated, Building Agentic Applications on Databricks,
  Building RAG Agents with Agent Bricks.
- Cards: Claude with Amazon Bedrock, MCP Advanced Topics, Databricks GenAI Fundamentals (+ Google Skills depois).
- Remover de `CERTIFICATIONS` (lista de cursos) os 6 itens que já estão em `getCredentials`.
- Corrigir o link do MCP Advanced Topics para um só (o `badges/cfa2d48e…` do cartão).

**Tela (`components/Credentials.tsx`)**
1. **Destaque:** o cartão `Earned` atual, só para `featured`.
2. **Badges:** rótulo de seção + chips de filtro por emissor (Todos, AWS, Google, Databricks, Anthropic…, com contagem,
   mesmo estilo dos `cert-chip` de §06; chips só aparecem para emissores que têm itens). Grade responsiva
   (3 colunas desktop, 2 tablet, 1 celular). Cada card: badge ~56px, título, emissor · data, nível,
   e o card inteiro linka para a verificação (ou PDF, se não houver verificação).
3. **Em preparação:** igual a hoje.

**Logo Google:** `brands.ts` não tem Google; adicionar um id `google` (logo do Google Cloud/Skills) para o filtro
e para `CERT_PLATFORMS`.

## Fica para o construtor
Espaçamentos e tamanho exato do badge no card; texto do subtítulo de §05 (incluir GOOGLE quando os badges entrarem).
