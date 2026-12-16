# Certificações: destaque + cards de badges — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Em §05, mostrar só as credenciais `featured` como cartão grande e as demais numa grade de cards médios filtrável por emissor, sem duplicá-las na lista de cursos de §06.

**Architecture:** `CredentialData` ganha `featured?: boolean`. `Credentials.tsx` passa a renderizar três blocos: Destaque (cartão `Earned` atual), Badges (novo componente `BadgeGrid` com chips por emissor, agrupando pelo campo `logo`) e Em preparação (atual). Os dados continuam só em `content.ts`.

**Tech Stack:** React 19 + TypeScript + Vite 6, framer-motion, lucide-react, CSS global em `index.css`.

**Spec:** `docs/superpowers/specs/2026-12-16-certificacoes-destaque-design.md`

## Global Constraints
- Sem framework de testes no projeto: a verificação é `npx tsc --noEmit` (sem erros **novos** nos arquivos tocados; já existem erros antigos em `MediumPosts.tsx` e `hooks/useAnimations.ts`), `npm run build` e conferência no navegador em `http://localhost:3000/` (servidor `npm run dev` já rodando).
- Textos em PT e EN (padrão `pt ? '…' : '…'`).
- Mobile: o card nunca esconde nome/emissor atrás de hover.
- Grade de badges: 3 colunas ≥1024px, 2 colunas ≥640px, 1 coluna abaixo.
- Commits sem identificação de IA (regra do usuário). Branch: `feat/certificacoes-destaque`.

## Review Focus
- Emissor com 1 só item ou sem item: chip some quando a contagem é 0; com 1 aparece normalmente.
- Badge sem `verify` e sem `certificate`: card vira `<div>` não clicável, sem seta.
- Badge sem imagem (`badge` ausente): card mostra o `BrandMark` do emissor no lugar.
- Títulos longos (ex.: "Building Agentic Applications on Databricks"): quebram linha, não estouram o card.
- Tema claro e escuro: cards usam `var(--panel)`/`var(--line)` e ficam legíveis nos dois.

---

### Task 1: Dados — `featured`, deduplicação e logo Google

**Files:**
- Modify: `types.ts` (interface `CredentialData`, ~linha 164)
- Modify: `content.ts` (`CERT_TITLES_EN` ~531, `CERTIFICATIONS` ~585, `getCredentials` ~625)
- Modify: `components/brands.ts` (novo id `google`)
- Create: `public/assets/logos/tech/googlecloud.svg`

**Interfaces:**
- Produces: `CredentialData.featured?: boolean`; `BRANDS['google'] = { name: "Google", src: 'logos/tech/googlecloud.svg', hex: '#4285F4', kind: 'mono' }`.

- [ ] **Step 1:** Adicionar `featured?: boolean` em `CredentialData` com comentário `/** Cartão grande em §05: exame de peso e ligado a IA agêntica */`.
- [ ] **Step 2:** Em `getCredentials`, pôr `featured: true` em: AWS Agentic AI Demonstrated, Building Agentic Applications on Databricks, Building RAG Agents with Agent Bricks. Reordenar o array para os três `featured` virem primeiro nessa ordem; os demais `earned` mantêm a ordem atual.
- [ ] **Step 3:** Remover de `CERTIFICATIONS` os 6 itens que já estão em `getCredentials` (AWS Agentic AI Demonstrated, Generative AI Fundamentals, Building RAG Agents…, Building Agentic Applications…, Claude Academy: Claude com Amazon Bedrock, Claude Academy: Model Context Protocol…) e as 6 chaves correspondentes de `CERT_TITLES_EN`. Isso resolve também o link duplicado do MCP Advanced Topics (fica só o `badges/cfa2d48e…` em `getCredentials`).
- [ ] **Step 4:** Baixar o ícone CC0 da Simple Icons para `public/assets/logos/tech/googlecloud.svg`:
  `curl -fsSL https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/googlecloud.svg -o public/assets/logos/tech/googlecloud.svg` e registrar `google` em `BRANDS` (valores em Interfaces). **Não** adicionar a `CERT_PLATFORMS` ainda (essa faixa fica acima dos cursos de §06, e não há curso Google).
- [ ] **Step 5: Verificar**
  Run: `npx tsc --noEmit 2>&1 | grep -E "types.ts|content.ts|brands.ts"` → Expected: nenhuma linha.
  Run: `grep -c "category: \"ai\"" content.ts` → Expected: 11 (eram 17).
- [ ] **Step 6: Commit**
  `git add types.ts content.ts components/brands.ts public/assets/logos/tech/googlecloud.svg && git commit -m "Mark featured credentials and drop duplicated badges from course list"`

### Task 2: Componente `BadgeGrid` e nova composição de §05

**Files:**
- Create: `components/BadgeGrid.tsx`
- Modify: `components/Credentials.tsx` (função `Credentials`, ~linha 70)
- Modify: `index.css` (após `.cred-planned`, ~linha 120)

**Interfaces:**
- Consumes: `CredentialData.featured`, `BRANDS`, `BrandMark`, helpers `asset` e `verifierName` de `Credentials.tsx` (exportá-los de lá).
- Produces: `export const BadgeGrid: React.FC<{ items: CredentialData[]; lang: Language }>`.

- [ ] **Step 1: `BadgeGrid`**
  - Chips: `[Todos n, ...emissores]`, emissor = `c.logo`, rótulo = `BRANDS[c.logo]?.name ?? c.issuer`, ordem = primeira aparição no array; contagem com `padStart(2,'0')`; reutilizar classes `cert-chips` / `cert-chip` / `is-on` / `cert-chip-n` e `role="tablist"`/`aria-selected` como em `Certifications.tsx`. Se houver só 1 emissor, não renderizar chips.
  - Card (`.badge-card`): imagem do badge 56×56 (`object-fit: contain`, `loading="lazy"`) ou `BrandMark` do emissor se não houver `badge`; título (`.badge-title`, 14.5px/500); linha `issuer · date` (11px, `var(--fg-soft)`); `level` (11px, `var(--accent)`). Link = `c.verify ?? c.certificate` (via `asset`), `target="_blank" rel="noopener noreferrer"`, `title` = `pt ? 'Verificar na X' : 'Verify on X'` (ou "Certificado (PDF)"), seta `ArrowUpRight` 12px no canto; sem link → `<div className="badge-card is-static">` sem seta.
  - Entrada com `motion.div` igual a `Certifications.tsx` (opacity/y 8, delay `min(i,8)*0.03`).
- [ ] **Step 2: `Credentials`** — renderizar `featured = earned.filter(c => c.featured)` com `<Earned>` (como hoje); depois, se `rest = earned.filter(c => !c.featured)` não for vazio, um rótulo no mesmo estilo de "Em preparação" com ícone `Award` e texto `pt ? 'Badges' : 'Badges'`, seguido de `<BadgeGrid items={rest} lang={lang} />`; depois o bloco "Em preparação" sem mudanças.
- [ ] **Step 3: CSS** em `index.css`:
  - `.badge-grid { display:grid; gap:10px; grid-template-columns:1fr; margin-top:14px }`, `@media (min-width:640px) { 2 colunas }`, `@media (min-width:1024px) { 3 colunas }`.
  - `.badge-card { display:grid; grid-template-columns:56px minmax(0,1fr) auto; gap:14px; align-items:center; padding:14px 16px; border:1px solid var(--line); border-radius:8px; background:var(--panel); color:var(--fg); text-decoration:none }`, `a.badge-card:hover { border-color: var(--line-2) }`, `.badge-title { overflow-wrap:anywhere }`.
  - No bloco `[data-theme-root]` (~linha 205–231), incluir `.badge-card` junto de `.cert-card` (raio 10px, sem sombra, fundo `var(--panel)`).
- [ ] **Step 5: Verificar**
  Run: `npx tsc --noEmit 2>&1 | grep -E "BadgeGrid|Credentials"` → Expected: nenhuma linha.
  Run: `npm run build` → Expected: `✓ built in`.
  Navegador em `http://localhost:3000/#credentials`: 3 cartões grandes; abaixo "Badges" com chips `Todos 03 · Anthropic 02 · Databricks 01` e 3 cards; clicar num chip filtra; card abre o link de verificação em nova aba; "Em preparação" igual. Repetir em largura 390px (1 coluna, nada cortado) e no tema claro/escuro. Em §06, a lista de cursos não tem mais os 6 badges.
- [ ] **Step 6: Commit**
  `git add components/BadgeGrid.tsx components/Credentials.tsx index.css && git commit -m "Split credentials into featured cards and a filterable badge grid"`
