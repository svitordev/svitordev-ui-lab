# Svitordev UI Lab — Quality Review

> FASE 1 — Baseline / revisão estática consolidada.
> NENHUMA correção executada nesta revisão. Este arquivo é a única saída permitida.
> **Nota:** o baseline abaixo é o **histórico** da revisão inicial (2026-10-01). O estado atual está registrado nas seções "Estado após verificação do QLT-001" e "Estado após Playwright mínimo pré-rotina".

## Baseline inicial da quality review (histórico — 2026-10-01)

- **Data:** 2026-10-01
- **Branch:** `main`
- **Commit:** `0813a1c docs: establish Svitordev UI Lab project foundation`
- **Working tree:** limpo (antes e depois dos testes)
- **Stack:** Next.js 16.0.3 (App Router / Turbopack) + React 19.2.0 + TypeScript 5 (strict) + Tailwind CSS 4 (config inline em `app/globals.css`, sem `tailwind.config.ts`) + shadcn/ui (style new-york) + `tw-animate-css` 1.4.0 + lucide-react + class-variance-authority / clsx / tailwind-merge + ESLint 9 (flat config)
- **Lint:** ✅ **PASS** — `npm run lint` → **0 errors / 5 warnings** (ver abaixo)
- **Build (production):** ❌ **FAIL** — `npm run build` falhou no TypeScript (`blog/[slug]/page.tsx` não é módulo)
- **TypeScript via production build:** ❌ **FAIL** por QLT-001
- **Typecheck (LSP):** sem erros adicionais detectados fora do build
- **Playwright:** NOT_CONFIGURED no baseline (➡️ implementado e **VERIFIED** em 2026-10-14 — ver seção "Estado após Playwright mínimo pré-rotina")
- **Visual regression:** NOT_CONFIGURED (continua — posterior)
- **Gates:** lint e build são **independentes**. O lint valida código/estática e está verde mesmo com o build falhando. A validação visual automatizada ainda não existe (Playwright não configurado).
- **Método:** revisão estática integral (documentação + código) + baseline real executado no workspace

### Resultado do lint

```
starter-landing-blog-next@0.1.0 lint  eslint

app/(site)/layout.tsx
  3:10  warning  'FooterColumns' is defined but never used  @typescript-eslint/no-unused-vars

app/(site)/page.tsx
   3:10  warning  'AboutTimeline' is defined but never used               @typescript-eslint/no-unused-vars
   5:10  warning  'CtaBanner' is defined but never used                   @typescript-eslint/no-unused-vars
   7:10  warning  'HeroCenterCta' is defined but never used               @typescript-eslint/no-unused-vars
  10:10  warning  'ServicesSplitWithHighlight' is defined but never used  @typescript-eslint/no-unused-vars

5 problems (0 errors, 5 warnings)
```

> Nota: o aviso `[baseline-browser-mapping] ... over two months old` é de manutenção de dependência de dev (lint), fora do escopo desta revisão. Não atualizado.

### Resultado do build

```
▲ Next.js 16.0.3 (Turbopack)
Creating an optimized production build ...
✓ Compiled successfully in 10.2s
Running TypeScript  .Failed to compile.

.next/dev/types/validator.ts:42:39
Type error: File 'D:/projetos/svitordev-ui-lab/app/(site)/blog/[slug]/page.tsx' is not a module.

Next.js build worker exited with code: 1 and signal: null

Command exited with code 1
```

### Estado após verificação do QLT-001 (2026-10-13)

- **Lint:** ✅ **PASS** — `npm run lint` → **0 errors / 5 warnings** (warnings preexistentes, QLT-012)
- **Build (production):** ✅ **PASS** — `npm run build` verde
- **TypeScript via production build:** ✅ **PASS**
- **Runtime:**
  - `/blog` → HTTP 200
  - `/blog/por-que-sua-empresa-precisa-de-um-site-hoje` → HTTP 200 (conteúdo renderizado)
  - `/blog/quando-e-hora-de-sair-da-planilha-e-ir-para-um-sistema-web` → HTTP 200 (conteúdo renderizado)
  - `/blog/inexistente` → HTTP 404 (`notFound()` funcionando)
- **QLT-001:** ✅ **VERIFIED**

---

## Estado após Playwright mínimo pré-rotina (2026-10-14)

- **Playwright:** ✅ **CONFIGURED / VERIFIED** (execução da DEC-006 — não é finding QLT)
- **@playwright/test:** 1.64.1 (devDependency)
- **Browser:** Chromium somente
- **Projects:** desktop (1280×720) e mobile (375×667)
- **Cobertura mínima:** 8 smoke tests (`tests/smoke.spec.ts`) × 2 projects = 16 execuções — `/` (main/banner/h1), `/blog` (listagem), post de slug válido, slug inexistente (404), `/library` (redirect), `/library/headers`, `/library/footers`, navegação home → blog
- **Execuções:** duas execuções consecutivas verdes (16/16 e 16/16), sem retries
- **Lint:** ✅ **PASS** — 0 errors / 0 warnings
- **Build:** ✅ **PASS**
- **Sem:** Firefox, WebKit, visual regression, screenshots baseline, axe, CI, retries, workers customizados, fullyParallel, reporter externo.

---

## Findings

### QLT-001 — `app/(site)/blog/[slug]/page.tsx` vazio quebra o `next build`

**Status:** ✅ VERIFIED
**Prioridade:** P0
**Categoria:** Build / Rota quebrada

**Nota histórica:** foi o bloqueio original do production build no baseline inicial. Implementação concluída; build atualmente verde; runtime verificado.

**Evidência:** Arquivo existia mas não era um módulo válido (leitura direta): não possuía `default` export. `npm run build` falhava no TypeScript com `File '.../blog/[slug]/page.tsx' is not a module`.

**Causa raiz:** Arquivo completamente vazio (0 bytes), sem export ou componente.

**Implementação realizada:**
- Criado `lib/blog.ts` com fonte de dados compartilhada (tipo `BlogPost`, array `posts`, função `getPostBySlug`)
- Atualizado `app/(site)/blog/page.tsx` para importar posts da fonte compartilhada e corrigir href para `/blog/${slug}`
- Implementado `app/(site)/blog/[slug]/page.tsx` com:
  - `params: Promise<{ slug: string }>`
  - `await params`
  - Busca por slug usando `getPostBySlug`
  - `notFound()` para slugs inexistentes
  - Renderização de title, date, excerpt

**Testes executados:**
- `npm run lint` → PASS (0 errors, 5 warnings preexistentes)
- `npm run build` → PASS (production build verde)
- Runtime verification:
  - `/blog` → HTTP 200
  - `/blog/por-que-sua-empresa-precisa-de-um-site-hoje` → HTTP 200 (conteúdo renderizado)
  - `/blog/quando-e-hora-de-sair-da-planilha-e-ir-para-um-sistema-web` → HTTP 200 (conteúdo renderizado)
  - `/blog/inexistente` → HTTP 404 (notFound funcionando)

**Arquivo(s) modificados:**
- `lib/blog.ts` (criado)
- `app/(site)/blog/page.tsx` (import e href corrigido)
- `app/(site)/blog/[slug]/page.tsx` (implementado)

**Dependências:** Relacionado a QLT-002 (metadata/SEO do blog).

---

### QLT-002 — Sem metadata de página em home e listagem de blog (SEO básico)

**Status:** ✅ **VERIFIED (2026-11-07)** — escopo original do finding eliminado (Evolução 023): root metadata com nome oficial "Svitordev UI Lab" + title template `%s | Svitordev UI Lab` + description global coerente + `lang="pt-BR"`; home com metadata própria (`Início | Svitordev UI Lab`, description herdada conscientemente do root); `/blog` com metadata própria (description baseada na copy real da página); blog dinâmico com `generateMetadata` usando a fonte real existente (`post.title`/`post.excerpt`; slug inexistente → `notFound()`, sem metadata enganosa para 404); Library 15/15 auditadas com title+description próprios, template aplicado sem duplicação da marca (marca exatamente 1x em 15/15), `/library` (redirect) conscientemente sem metadata. Itens dependentes de origem pública/asset social (metadataBase, canonical, sitemap, robots, OG/Twitter custom, icons) foram deliberadamente adiados para evitar configuração fictícia ou metadata imprecisa. +2 testes Playwright — **56 passed + 2 skipped** (29 testes / 58 execuções). Lint 0/0; build PASS (20 rotas); `git diff --check` limpo.
**Prioridade:** P2
**Categoria:** SEO / Next.js

**Evidência:** `app/(site)/page.tsx` e `app/(site)/blog/page.tsx` não declaram `metadata`/`generateMetadata`; apenas a metadata global da raiz (`title`+`description`). Do `/library`, apenas `headers`/`footers` têm `metadata`; as 7 restantes não.

**Arquivo(s):** `app/(site)/page.tsx`, `app/(site)/blog/page.tsx`, `app/library/{hero,about,services,testimonials,pricing,contact,cta}/page.tsx`

**Comportamento atual:** Título/descrição herdados da raiz em todas as rotas; sem OG/Twitter/canonical por página.

**Impacto:** Qualidade/SEO — título duplicado entre páginas, sem rich results. Baixo impacto no build.

**Correção mínima sugerida:** Adicionar `metadata` por página em home e blog; padronizar as 7 páginas do library com `metadata` (reaproveitar padrão de `headers`/`footers`).

**Testes necessários:** Verificar `<title>`/`<meta description>`/OG renderizados por rota.

**Dependências:** Complementa QLT-001.

---

### QLT-003 — CTAs e links hash sem destino (dead CTAs / dead anchors)

**Status:** ✅ **VERIFIED (2026-11-09)** — encerrado pela Evolução 026: 10 botões mortos → 0; CTAs navegacionais convertidos em links semânticos (`Button asChild` + `Link`, visual preservado); `/#services` e `/#about` passaram a resolver; `/#contact` permanece válido; zero `href="#"`. Ver verificação abaixo.
**Prioridade:** P2
**Categoria:** Componentes / UX

**Evidência:** ~10 botões `<Button>` sem `href`/`onClick` espalhados por 9 arquivos: `header-basic`, `footer-cta`, `hero-primary`, `hero-steps`, `pricing-highlight`, `pricing-simple-cards`, `cta-banner`, `cta-simple`, `cta-split` (recontagem pelo código atual). Links hash `/#services` e `/#about` no `header-centered` não têm elemento com `id` correspondente (só `#contact` existe). A Evolução 010 converteu os dois CTAs de `hero-center-cta` em links reais (removida da evidência). A Evolução 016 converteu os CTAs de `pricing-three-tiers` em links reais via contrato (removida da evidência).

**Arquivo(s):** `components/site/headers/header-basic.tsx`, `components/site/footers/footer-cta.tsx`, `components/sections/hero/{hero-primary,hero-steps}.tsx`, `components/sections/pricing/{pricing-highlight,pricing-simple-cards}.tsx`, `components/sections/cta/{cta-banner,cta-simple,cta-split}.tsx`, `components/site/headers/header-centered.tsx`

**Comportamento actual:** Botões de CTA não levam a lugar nenhum; navegação interna quebra em 2 anchors.

**Impacto:** UX — o template parece funcional, mas CTAs mortos reduzem a confiança do consumidor.

**Correção mínima sugerida:** Padronizar destino dos CTAs (ex.: `/#contact` ou `mailto:` do placeholder) OU documentar explicitamente "configure o destino". Decidir: destino real vs. placeholder explícito.

**Testes necessários:** Cliques nos CTAs; verificação de que anchors hash apontam para ids existentes.

**Dependências:** Nenhuma bloqueante.

**Verificação (Evolução 026, 2026-11-09):**

- **Buttons mortos:** 10 → **0**. Todos os CTAs navegacionais agora usam links reais, via `Button asChild` + `Link`, preservando o visual. Buttons puros permanecem somente quando possuem ação real (submit, toggle, abrir menu).
- **Destinos finais:** HeaderBasic → `/#contact`; FooterCta → `/#contact`; HeroPrimary "Ver serviços" → `/#services` e "Falar com a equipe" → `/#contact`; HeroSteps → `/#contact`; PricingHighlight → `/#contact`; PricingSimpleCards → `/#contact`; CtaBanner → `/#contact`; CtaSimple → `/#contact`; CtaSplit → `/#contact`.
- **Anchors:** `/#services` agora resolve; `/#about` agora resolve; `/#contact` permanece válido; zero `href="#"`.
- **Responsabilidade dos IDs:** `#services` e `#about` foram adicionados no consumer da home (`app/(site)/page.tsx`), não dentro dos components reutilizáveis — anchors pertencem à composição da home; evita IDs específicos embutidos em components reutilizáveis e o risco futuro de IDs duplicados em múltiplos consumers. `ServicesWithIcons` e `AboutSplit` permanecem intactos quanto a IDs.
- **QLT-005:** inalterado — trocar Button morto por Link não significa migrar contrato/props; contagem histórica preservada.
- **Testes:** +2 Playwright — contrato explícito de destinos (links reais, hrefs esperados, anchors existentes, zero `href="#"`) e navegação representativa da home (header → `#services`, CTA → `#contact`, desktop/mobile tratados conforme visibilidade real). Locator preexistente da Evolução 010 tornado mais específico para continuar isolando a variante `HeroCenterCta`.
- **Gates:** lint **0/0**; build **PASS** (20 rotas); Playwright **67 passed + 3 skipped** (35 testes / 70 execuções); `git diff --check` limpo.

---

### QLT-004 — Formulários de contato sem comportamento

**Status:** ✅ **VERIFIED (2026-11-10)** — encerrado pela Evolução 028: os 3 forms possuem comportamento demonstrativo real (submit interceptado localmente, nenhum backend, nenhum envio real) com feedback acessível via Alert da 027. Ver verificação abaixo.
**Prioridade:** P3
**Categoria:** Componentes / Forms

**Evidência:** `contact-details`, `contact-simple`, `contact-split` têm `<label>`+`Input`/`Textarea`+`<Button type="submit">` mas sem `action`/`onSubmit`/estado.

**Arquivo(s):** `components/sections/contact/{contact-details,contact-simple,contact-split}.tsx`

**Comportamento atual:** Os formulários não possuem fluxo de envio da aplicação, persistência, integração ou feedback de sucesso/erro implementado. (O navegador executa o comportamento nativo de submit; o que falta é a lógica da aplicação.)

**Impacto:** UX/qualidade — o consumidor do template precisa implementar o behavior do zero.

**Correção mínima sugerida:** Documentar como template (sem behavior) OU adicionar handler mínimo (`onSubmit` que abre `mailto:`). Definir contrato de props.

**Testes necessários:** Submissão de formulário; verificação de feedback de validação.

**Dependências:** Relacionado a QLT-003 (destino dos CTAs de contato) e QLT-008.

**Verificação (Evolução 028, 2026-11-10):**

- **Os 3 forms** (`contact-simple`, `contact-details`, `contact-split`) agora interceptam o submit localmente (`preventDefault`) e exibem o primitive `Alert` da Evolução 027 com feedback explícito: **demo local, nenhum backend, nenhum envio real, feedback acessível** (`role="status"` + `aria-live="polite"` fornecidos pelo consumer — default do primitive intacto).
- **Nenhum envio simulado:** sem API route, sem fetch, sem `setTimeout`/loading fake, sem mensagem de "enviado com sucesso"; validação nativa preservada; campos preservados após o submit demonstrativo; edição após o feedback oculta o aviso.
- **Client boundary no menor escopo:** `"use client"` exatamente nos 3 arquivos dos forms (estado/handler pertencem ao form); páginas e shell permanecem Server Components.
- **Teste:** +1 Playwright abrangente cobrindo os 3 forms (preenchimento por label, submit, Alert acessível, valores preservados, zero POST, sem reload, ocultação ao editar).
- **Gates:** lint **0/0**; build **PASS** (21 rotas); Playwright **71 passed + 3 skipped** (37 testes / 74 execuções); `git diff --check` limpo.

---

### QLT-005 — Componentes de seção/site sem props (todo conteúdo hardcoded)

**Status:** [!] ISSUE_CONFIRMED
**Prioridade:** P2
**Categoria:** Componentes / Reutilização

**Evidência:** Os 6 `site` components + as `sections` restantes têm **zero props**; todo texto/telefone/e-mail hardcoded (`Sua Empresa`, `(00) 00000-0000`, `contato@suaempresa.com`). Apenas `components/ui/*`, `library-shell.tsx` e os componentes já migrados para o contrato de props aceitam props. O catálogo já classifica os templates restantes de `site/` e `sections/` como "templates" — condizente, mas sem contrato de props. Migrações registradas: `hero-center-cta` (Evolução 010), `pricing-three-tiers` (Evolução 016 — planos, preços, features, actions e featured agora vêm do consumer), `hero-primary` (Evolução 031), `hero-steps` (Evolução 032), `services-with-icons` + `services-grid-simple` (Evolução 036), `about-timeline` (Evolução 037) e `header-basic` + `header-centered` + `header-with-topbar` (Evolução 038).

**Verificação (Evolução 031, 2026-11-11):**

- **`HeroPrimary`** migrado para contrato data-driven local (`HeroPrimaryAction`/`HeroPrimaryProps`) na linguagem dos contratos modernos do Lab (001/003/010/016): `title`/`actions` obrigatórios; `eyebrow?`/`description?`/`supportingText?`/`mediaTitle?`/`mediaBadge?` opcionais com renderização condicional; **sem defaults internos escondendo conteúdo**; consumer dono dos dados (`app/library/hero/page.tsx`); CTAs preservam os destinos da 026 como links reais; Server Component e visual preservados; union restrita `default | outline`; convenção 001.
- **Contagem real no código: 25 → 24** (18 sections + 6 site). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 24.
- Gate: +1 teste Playwright dual-project do contrato via consumer; suíte 40 testes / 80 execuções — 77 passed + 3 skipped; lint 0/0; build PASS (22 rotas).

**Verificação (Evolução 032, 2026-11-11):**

- **`HeroSteps`** migrado para contrato data-driven local (`HeroStep`/`HeroStepsAction`/`HeroStepsProps`) na linguagem dos contratos modernos do Lab (001/003/010/016): `title`/`steps` obrigatórios; `description?`/`action?`/`supportingText?` opcionais com renderização condicional; **sem defaults internos escondendo conteúdo**; campo `desc` renomeado para `description` (naming do DS); consumers donos dos dados (`app/(site)/page.tsx` + `app/library/hero/page.tsx`); CTA preserva o destino da 026 (`/#contact`) como link real; Server Component e visual preservados; union restrita `default | outline`; convenção 001. Heading: steps subiram de h3 para h2 (elimina o skip do QLT-011; heading principal permanece h1 — é o único h1 da home).
- **Contagem real no código: 24 → 23** (17 sections + 6 site). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 23.
- Gate: +2 testes Playwright dual-project (contrato via consumer + hierarquia de headings); suíte 42 testes / 84 execuções — 81 passed + 3 skipped; lint 0/0; build PASS (22 rotas).

**Verificação (Evolução 036, 2026-11-16):**

- **`ServicesWithIcons`** e **`ServicesGridSimple`** migrados para contratos data-driven locais (`ServiceWithIcon`/`ServicesWithIconsProps` e `ServiceGridItem`/`ServicesGridSimpleProps`) na linguagem dos contratos modernos do Lab (001/003/010/016): `title`/`services` obrigatórios; `description?` opcional com renderização condicional; **sem defaults internos escondendo conteúdo**; `icon` apenas onde o componente já tinha ícone (componente React — lucide-react, dependência real do projeto); sem icon API no grid-simple e sem actions em nenhum dos dois (nenhum CTA hoje); campo `desc` renomeado para `description` (naming do DS); consumers donos dos dados (`app/(site)/page.tsx` + `app/library/services/page.tsx`, copy 1:1); Server Components e visual preservados (estrutura, classes, tokens e heading levels h2/h3 intactos); `ServicesSplitWithHighlight` permanece hardcoded — fica na dívida (seleção dos 2 migrados documentada na auditoria da 036).
- **Contagem real no código: 23 → 21** (15 sections + 6 site). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 21.
- Gate: +2 testes Playwright dual-project (contratos provados via consumers reais — headings/copy específicos, ordem, ícones escopados semanticamente, Split intacto, zero overflow); suíte 55 testes / 110 execuções — 107 passed + 3 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo.

**Verificação (Evolução 037, 2026-11-19):**

- **`AboutTimeline`** migrado para contrato data-driven local (`AboutTimelineItem`/`AboutTimelineProps`) na linguagem dos contratos modernos do Lab (001/003/010/016): `title`/`items` obrigatórios; `description?`/`supportingText?` opcionais com renderização condicional; **sem defaults internos escondendo conteúdo**; campo `desc` renomeado para `description` (naming do DS); sem eyebrow/action/period (não existem no componente — sem inflação; o marcador é o número do passo via índice, não dado); consumer dono dos dados (`app/library/about/page.tsx`, copy 1:1); Server Component e visual preservados (estrutura, classes, tokens, marcadores e heading levels h2/h3 intactos); AboutSimple e AboutSplit permanecem hardcoded — ficam na dívida.
- **Contagem real no código: 21 → 20** (14 sections + 6 site). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 20.
- Gate: +1 teste Playwright dual-project (contrato provado via consumer real — headings/copy específicas, ordem das entries, escopo semântico, zero overflow); suíte 56 testes / 112 execuções — 109 passed + 3 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo.

**Verificação (Evolução 038, 2026-11-19):**

- **`HeaderBasic`**, **`HeaderCentered`** e **`HeaderWithTopbar`** migrados para contratos data-driven locais (`HeaderNavItem`/`HeaderAction`/`HeaderBasicProps`, `HeaderNavItem`/`HeaderCenteredProps` e `HeaderNavItem`/`HeaderWithTopbarProps`) na linguagem dos contratos modernos do Lab (001/003/010/016): `brand` (`prefix`/`suffix` — marca em dois tons) e `navItems` obrigatórios nos 3; `action` só no HeaderBasic (único com CTA hoje); `topbar` só no HeaderWithTopbar (razão de ser do componente — `phone`/`email` obrigatórios, `note?` condicional); ícones Phone/Mail estruturais internos (lucide-react, dependência real); **sem defaults internos escondendo conteúdo**; consumers donos dos dados (`app/library/headers/page.tsx` — página convertida para preview `React.ReactNode`, padrão das heterogêneas — e `app/(site)/layout.tsx`, copy 1:1); Client boundary preservado nos 3 (`use client` + `usePathname` — destaque de rota ativa); visual preservado (estrutura, classes, tokens e `aria-label="Navegação principal"` intactos); keys `item.href` preservadas; MobileNav intocado (contrato da 007); zero DropdownMenu (é a 039).
- **Contagem real no código: 20 → 17** (14 sections + 3 site — sobram os 3 footers). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 17.
- Gate: +1 teste Playwright dual-project (conteúdo do preview do HeaderWithTopbar renderizado a partir dos dados do consumer — marca, topbar, ordem dos nav items via DOM, zero overflow). Suíte 57 testes / 114 execuções — 111 passed + 3 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-006/QLT-007 VERIFIED preservados** (MobileNav intocado; `aria-label` nos 3 headers + shell).

**Verificação (Evolução 039, 2026-11-20):**

- **Nenhuma migração nesta evolução** — a 039 é criação (primitive DropdownMenu + HeaderWithDropdown), não migração de contrato. O `HeaderWithDropdown` nasce **data-driven por contrato** (`HeaderNavItem`/`HeaderDropdownItem`/`HeaderDropdownGroup`/`HeaderAction`/`HeaderWithDropdownProps`) — não entra na dívida do QLT-005 (componentes novos não contam como migração dos legacy hardcoded).
- **Contagem real no código: 17 inalterada** (14 sections + 3 footers). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 17. **Sem nova dívida criada.**
- Gate: +4 testes Playwright dual-project (marca/nav/trigger acessível com validação semântica de landmark + `aria-expanded`/`aria-haspopup`; clique abre o menu no portal com links corretos, Escape fecha com foco de volta ao trigger, roving focus por teclado; seleção de item navega para o destino real; mobile com destinos flattened + zero overflow com painel aberto). Suíte 61 testes / 122 execuções — 116 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-006/QLT-007 VERIFIED preservados** (MobileNav intocado; `aria-label="Navegação principal"` no HeaderWithDropdown). **QLT-011 preservado** (nenhum heading novo com skip).

**Verificação (Evolução 040, 2026-12-07):**

- **`FooterColumns`**, **`FooterCta`** e **`FooterSimple`** migrados para contratos data-driven locais (`FooterLink`/`FooterLinkGroup`/`FooterColumnsProps`, `FooterCtaProps` e `FooterSimpleProps`) na linguagem dos contratos modernos do Lab (001/003/010/016/038): `about`/`navGroups`/`contact`/`copyright`/`note` no Columns (contato permanece texto puro `string[]` — zero redesign); `cta` (`eyebrow`/`title`/`description`/`action`)/`copyright`/`note` no Cta; `copyright`/`note` no Simple; **sem defaults internos escondendo conteúdo**; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); consumers donos dos dados (`app/library/footers/page.tsx` — convertida para preview `React.ReactNode`, padrão das heterogêneas — e `app/(site)/layout.tsx` + `app/library/landing/page.tsx`, copy 1:1); Server Components preservados nos 3 (zero `use client`); **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como integração estrutural interna (não é prop), trigger client leaf isolado, custom event intacto; visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados).
- **Contagem real no código: 17 → 14** (14 sections + 0 footers — os 3 footers saem da dívida). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada** (migração de contrato, não criação).
- Gate: +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow). Suíte 65 testes / 130 execuções — 124 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**

**Verificação (Evolução 041, 2026-12-08):**

- **Nenhuma migração nesta evolução** — a 041 é composition (page direta `/library/pricing-page` montada exclusivamente com peças existentes: `HeaderBasic` 038, `HeroPrimary` 031, `PricingThreeTiers` 016, `FeatureComparison` 011, `FaqAccordion` 018, `CtaSplitActions` 001, `FooterColumns` 040 — todos já data-driven). Nenhum componente novo, nenhum contrato modificado, nenhuma refatoração fora do escopo.
- **Contagem real no código: 14 inalterada** (14 sections). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada.**
- Gate: +1 teste Playwright dual-project abrangente da composition (rota/metadata, header com destinos por atributo, h1, ordem por bounding box, preços, CTA com destino real, FAQ interativo, footer, anchors no DOM, zero `href="#"`, zero overflow, sem pageerror). Suíte 66 testes / 132 execuções — 126 passed + 6 skipped; lint 0/0; build PASS (25 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**

**Verificação (Evolução 042, 2026-12-09):**

- **Nenhuma migração nesta evolução** — a 042 é composition (page direta `/library/contact-page` montada exclusivamente com peças existentes: `HeaderBasic` 038, `HeroPrimary` 031, `ContactSplit` 028, `CtaSplitActions` 001, `FooterColumns` 040 — todos já data-driven ou com contrato de demo próprio da 028). Nenhum componente novo, nenhum contrato modificado, nenhuma refatoração fora do escopo (ContactSplit permanece hardcoded por decisão da auditoria T1 — QLT-005 não antecipado).
- **Contagem real no código: 14 inalterada** (14 sections). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada.**
- Gate: +1 teste Playwright dual-project abrangente da composition (rota/metadata, header com destinos por atributo, shell com "Contact Page" + "Contacts" preservado, h1, ordem COMPLETA por coordenadas absolutas, form com submit demonstrativo → Alert role="status", `#contact` único no DOM, todas as âncoras `a[href^="#"]` resolvem, CTA com destinos reais, footer, zero `href="#"`, zero overflow, sem pageerror). Suíte 67 testes / 134 execuções — 128 passed + 6 skipped; lint 0/0; build PASS (26 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**

**Verificação (Evolução 043, 2026-12-09):**

- **Nenhuma migração nesta evolução** — a 043 é composition (page direta `/library/about-page` montada exclusivamente com peças existentes: `HeaderBasic` 038, `HeroPrimary` 031, `AboutTimeline` 037, `StatsGrid` 005, `CtaSplitActions` 001, `FooterColumns` 040 — todos já data-driven). Nenhum componente novo, nenhum contrato modificado, nenhuma refatoração fora do escopo (wrapper `id="about"` criado na page — nenhum component About/Stats renderiza ID nativo, decisão da auditoria T1).
- **Contagem real no código: 14 inalterada** (14 sections). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada.**
- Gate: +1 teste Playwright dual-project abrangente da composition (rota/metadata, header com destinos por atributo escopados ao header da composition, shell com "About Page" + "Abouts" preservado, h1, ordem COMPLETA por coordenadas absolutas, 3 h3 + supportingText do AboutTimeline, 4 métricas do StatsGrid, `#about` único no DOM, todas as âncoras `a[href^="#"]` resolvem, CTA escopado à section com destinos reais, footer, zero `href="#"`, zero overflow, sem pageerror). Suíte 68 testes / 136 execuções — 130 passed + 6 skipped; lint 0/0; build PASS (27 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**

**Verificação (Evolução 044, 2026-12-10):**

- **Nenhuma migração nesta evolução** — a 044 é composition (page direta `/library/services-page` montada exclusivamente com peças existentes: `HeaderBasic` 038, `HeroPrimary` 031, `ServicesGridSimple` 036, `ServicesWithIcons` 036, `GalleryTabs` 034, `TestimonialsRatingCards` 009, `FaqAccordion` 018, `CtaSplitActions` 001, `FooterColumns` 040 — todos já data-driven). Nenhum componente novo, nenhum contrato modificado, nenhuma refatoração fora do escopo (wrapper `id="services"` criado na page — nenhum component Services/Gallery/Testimonials/FAQ renderiza ID nativo, decisão da auditoria T1).
- **Contagem real no código: 14 inalterada** (14 sections). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada.**
- Gate: +1 teste Playwright dual-project abrangente da composition (rota/metadata, header com destinos por atributo escopados ao header da composition, shell com "Services Page" + "Services" preservado, h1, ordem COMPLETA por coordenadas absolutas, 6 headings de services, transição de tabs do GalleryTabs nos dois lados, FAQ com `aria-expanded` + visibilidade da resposta nos dois lados, 3 depoimentos reais visíveis, `#services` único no DOM, todas as âncoras `a[href^="#"]` resolvem, CTA escopado à section com destinos reais, footer, zero `href="#"`, zero overflow, sem pageerror). Suíte 69 testes / 138 execuções — 132 passed + 6 skipped; lint 0/0; build PASS (28 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**

**Verificação (Evolução 045, 2026-12-10):**

- **Nenhuma migração nesta evolução** — a 045 é article layout (evolução do blog existente `/blog/[slug]` com Breadcrumbs 033 + Avatar 008 consumidos com consumer real; semântica de artigo `article`/`header`/`time`; post relacionado real derivado da fonte existente; identidade editorial neutra — Avatar fallback "SL" + rótulo institucional "Svitordev UI Lab", sem author/schema sem contrato). Nenhum componente novo, nenhum contrato modificado, nenhuma refatoração fora do escopo (Breadcrumbs e Avatar já são primitives maduros; o article layout é composição sem migração de contrato).
- **Contagem real no código: 14 inalterada** (14 sections). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada.**
- Gate: +1 teste Playwright dual-project "blog article layout: breadcrumbs, artigo, avatar e relacionados" (breadcrumbs com 3 níveis — links Home/Blog visíveis + `BreadcrumbPage` span com `aria-current="page"` e texto do título; semântica `article` + `heading level 1` + `locator('time')`; Avatar fallback "SL" + rótulo "Svitordev UI Lab" visíveis; post relacionado com `heading level 2 name 'Posts relacionados'` + link real ao outro post; zero overflow). Os 3 testes de blog baseline (linhas 12–38) + navegação home→blog (linha 195) continuam passando sem alteração. Suíte 70 testes / 140 execuções — 134 passed + 6 skipped; lint 0/0; build PASS (28 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**

**Arquivo(s):** `components/site/**`, `components/sections/**`

**Comportamento atual:** Conteúdo fixo; personalização exige editar o componente.

**Impacto:** Reutilização — dificulta a adaptação por cliente e alimenta component inflation (muitas variantes hardcoded em vez de uma parametrizada).

**Correção mínimo sugerida:** Definir contrato mínimo de props (títulos, links, dados de contato) reaproveitando os placeholders atuais. Baixo risco, alto valor de documentação.

**Testes necessários:** Render de um componente com props customizadas.

**Dependências:** Alto valor conjunto com QLT-003/QLT-004.

---

### QLT-006 — Navegação mobile ausente em 2 headers

**Status:** ✅ **VERIFIED (2026-10-20)** — `MobileNav` criado (`components/site/headers/mobile-nav.tsx`, Client Component) e integrado a `header-basic` e `header-with-topbar`: botão real (Menu/X, `aria-label` dinâmico, `aria-expanded`, `aria-controls` via `useId`) + painel landmark `<nav aria-label="Navegação principal">` operável por teclado; fecha por botão, `Escape` (devolve foco ao botão) e clique fora; `header-centered` reavaliado e intencionalmente mantido (flex-wrap). 2 testes Playwright focados adicionados ao smoke (mobile-only). Lint 0/0; build PASS; e2e 18 passed + 2 skipped. (Evolução 007.)
**Prioridade:** P2
**Categoria:** Responsividade / Acessibilidade

**Evidência:** `header-basic` e `header-with-topbar` escondem a navegação em mobile (`hidden md:flex`) sem hamburger/toggle → o menu desaparece em viewport estreita. `header-centered` usa `flex-wrap` (visível).

**Arquivo(s):** `components/site/headers/header-basic.tsx`, `components/site/headers/header-with-topbar.tsx`

**Comportamento atual:** Navegação invisível em mobile nesses 2 headers.

**Impacto:** Responsividade/acessibilidade — mobile quebrado em 2 de 3 headers.

**Correção mínimo sugerida:** Adicionar menu mobile (toggle + navegação acessível por teclado) aos 2 headers; reaproveitar padrão criado primeiro.

**Testes necessários:** Render em viewport estreita; navegação por teclado; (futuro) Playwright.

**Dependências:** Nenhum.

---

### QLT-007 — `<nav>` sem `aria-label` nos headers e no `/library`

**Status:** ✅ **VERIFIED (2026-10-19)** — `aria-label="Navegação principal"` adicionado nos `<nav>` dos 3 headers e `aria-label="Navegação da biblioteca"` no `<nav>` do `library-shell` (Evolução 006). Rótulos confirmados na árvore de acessibilidade em `/`, `/library/headers` e `/library/stats`; tabulação inalterada; nada visual mudou. Lint 0/0; build PASS; e2e 16/16.
**Prioridade:** P3
**Categoria:** Acessibilidade

**Evidência:** Elementos `<nav>` dos headers (`header-basic`, `header-centered`, `header-with-topbar`) e do wrapper do `/library` não possuem `aria-label`, dificultando a identificação da região de navegação por leitores de tela.

**Sobre os ícones decorativos (descartado):** verificado na implementação real de `lucide-react@0.554.0` (`node_modules/lucide-react/dist/esm/Icon.js`) que o `Icon` injeta automaticamente `aria-hidden="true"` sempre que o ícone não recebe `children` nem prop `aria-*`/`role`/`title` (via `!children && !hasA11yProp(rest)`). Todos os ícones decorativos usados (`Phone`, `Mail`, `MapPin`, `ArrowRight`, ícones de serviços) são renderizados como `<Icon className="..." />`, sem `children` nem props de a11y, portanto **já recebem `aria-hidden="true"` automaticamente**. Afirmar que seriam lidos por screen readers não é comprovado — parte removida deste finding.

**Arquivo(s):** `components/site/headers/header-basic.tsx`, `components/site/headers/header-centered.tsx`, `components/site/headers/header-with-topbar.tsx`, `components/sections/library-shell.tsx`

**Comportamento atual:** Navegadores/leitores de tela não têm um rótulo semântico para as regiões de navegação.

**Impacto:** Acessibilidade — descoberta pior de regiões de navegação por leitores de tela. Baixo.

**Correção mínimo sugerida:** Adicionar `aria-label` descritivo nos `<nav>` (ex.: "Navegação principal", "Navegação do biblioteca/library").

**Testes necessários:** Verificação de ordem de tabulação e rótulo das regiões `<nav>` em leitor de tela.

**Dependências:** Nenhum.

---

### QLT-008 — Labels de formulário não associados aos inputs

**Status:** ✅ **VERIFIED (2026-11-04)** — os únicos casos do finding eram os 3 contact forms e todos foram corrigidos: **10 labels** com `<label htmlFor>` + **10 campos** com `id` correspondente (associação 1:1). ContactSimple: Nome, E-mail, Assunto, Mensagem. ContactSplit: Nome, E-mail ou WhatsApp, Assunto, Mensagem. ContactDetails: Nome, Mensagem. IDs determinísticos prefixados por variant (`contact-simple-*`, `contact-split-*`, `contact-details-*`), únicos na mesma página. `getByLabel` resolve corretamente os 10 campos; clique no label foca o campo associado (validado ao vivo em 375×667 e 1280×720, zero mudança visual, zero overflow). Nenhuma ARIA artificial necessária; Server Components preservados; nenhum comportamento de form foi alterado. 1 teste Playwright abrangente adicionado ao smoke (10 associações + foco por label + unicidade de IDs). Lint 0/0; build PASS (18 rotas); e2e 36 passed + 2 skipped. (Evolução 015.)
**Prioridade:** P3
**Categoria:** Acessibilidade

**Evidência:** Form de contato com `<label>` sem `htmlFor` e inputs sem `id` → associação programática ausente (WCAG 3.3.2 / 1.3.1).

**Arquivo(s):** `components/sections/contact/contact-split.tsx` (padrão similar nos demais `contact-*`)

**Comportamento atual:** Labels visuais sem rótulo acessível.

**Impacto:** Acessibilidade — formulários inacessíveis.

**Correção mínimo sugerida:** Associar `htmlFor`/`id` ou envolver o input em `<label>`.

**Testes necessários:** Verificação de label association; teclado.

**Dependências:** Relacionado a QLT-004.

---

### QLT-009 — Theme light morto (dark forçado sem toggle)

**Status:** ✅ **VERIFIED (2026-11-10)** — decisão tomada e implementada (DEC-011 — **dark-only oficial**, Opção A da auditoria da Evolução 030). A paleta única do `:root` é agora a paleta oficial dark (os valores antes no bloco `.dark`, efetivamente os únicos que renderizavam); o bloco `.dark` e o `@custom-variant dark` foram removidos; `color-scheme: dark` adicionado ao `:root`; `className="dark"` e `suppressHydrationWarning` removidos do layout raiz; os 8 utilitários `dark:` dos 3 bases shadcn (`button`, `input`, `textarea`) foram resolvidos inline com os valores hoje efetivos — render preservado, nenhuma classe morta remanescente. Nenhum mecanismo de tema fake: sem toggle, sem provider, sem persistência. +1 teste Playwright dual-project cobre a política em 5 rotas representativas (html sem classe `dark`, paleta oficial aplicada, render real, zero overflow). Gates: lint 0/0; build PASS (22 rotas); Playwright 75 passed + 3 skipped; `git diff --check` limpo. (Evolução 030.)
**Prioridade:** P3
**Categoria:** Design System / Theming

**Evidência:** `app/layout.tsx` aplica `className="dark"` fixo; a paleta `:root` (light) em `app/globals.css` torna-se inalcançável. DEC-004 diz light/dark opcional — a infra técnica existe, mas sem toggle o tema light é dead code.

**Arquivo(s):** `app/layout.tsx`, `app/globals.css`

**Comportamento actual:** Só o tema dark renderiza; as variáveis light não são usadas.

**Impacto:** Design system — duplicidade de tokens e ambiguidade sobre a intenção (tema único vs. toggle futuro).

**Correção mínimo sugerida:** Documentar a intenção (tema único dark) e remover/observar o bloco light OU adicionar toggle (DEC-004 já contempla). Decidir e registrar.

**Testes necessários:** Alternância de tema (se implementado); verificação de que light renderiza se habilitado.

**Dependências:** Nenhum.

---

### QLT-010 — Padrão inconsistente nas páginas do `/library` (7 de 9 desatualizadas)

**Status:** ✅ **VERIFIED (2026-11-04)** — as 7 páginas originalmente legacy (`hero`, `about`, `services`, `testimonials`, `pricing`, `contact`, `cta`) foram migradas para o padrão moderno consolidado: `metadata` local, page header no padrão, entries locais tipadas, preview wrapper consolidado, label `Componente: <code>{id}</code>`, Server Components, mesmas variants, mesma ordem e mesmos demo props. Varredura final: nenhuma das 7 mantém `*SectionsPage`, labels "Variação/Variante 0X" ou comentários antigos `app/sections/` — o único match residual (comentário em `layout.tsx`) pertence ao QLT-011. Gates: lint 0/0; build PASS (19 rotas, nenhuma perdida); Playwright 44 passed + 2 skipped; `git diff --check` limpo. Validação live nas representativas (hero, testimonials, contact) em 375×667 e 1280×720, zero overflow. (Evolução 019.)
**Prioridade:** P2
**Categoria:** Showcase / Manutenibilidade

**Evidência:** `headers`/`footers` seguem o padrão novo (`metadata`, array tipado `XxxItem[]`, preview `<Component />`, label `<code>{id}</code>`). As 7 restantes ainda têm comentário `// app/sections/...`, função `*SectionsPage`, sem `metadata` e preview hardcoded ("Variação 01 · ..."). O import funciona (não quebra o build), mas a descoberta é pior e há markup duplicado.

**Arquivo(s):** `app/library/{hero,about,services,testimonials,pricing,contact,cta}/page.tsx`

**Comportamento actual:** O showcase renderiza (sem quebrar), mas 7 páginas com padrão obsoleto e sem `metadata`/`id` do componente.

**Impacto:** Manutenibilidade/descoberta — consistência do showcase comprometida.

**Correção mínimo sugerida:** Migrar as 7 páginas ao padrão de `headers`/`footers` (reaproveitar template). Baixo risco.

**Testes necessários:** Render de cada página do library; verificação de `metadata` e do `id` exibido.

**Dependências:** Relacionado a QLT-002 (metadata).

---

### QLT-011 — Ruídos de acessibilidade menor e de código

**Status:** [!] ISSUE_CONFIRMED — **parcialmente resolvido (Evolução 032, 2026-11-11):** evidência do `hero-steps` eliminada (heading hierarchy corrigida, teste novo via `getByRole`); itens restantes permanecem abertos (reaudição na 050). **NÃO VERIFIED.**
**Prioridade:** P4
**Categoria:** Acessibilidade / Código

**Evidência:**
- `hero-steps` pula heading (h1 → h3). ✅ **RESOLVIDO na Evolução 032 (2026-11-11)** — correção provada pelo código: steps subiram para h2 (elimina o skip); o palpite do roadmap (`h1 → h3` no heading principal) foi rejeitado porque a home compõe HeroSteps como primeira section e o h1 do componente é o único h1 da página (protegido por 2 testes existentes).
- `app/library/layout.tsx` reimporta `../globals.css` (redundante, dedupado pelo App Router) e traz comentário de cabeçalho desatualizado (`// app/sections/layout.tsx`).
- Comento de dev deixado em `app/(site)/page.tsx` (`{ // depois você adiciona outras sections ... }`). **Ainda aberto.**
- `lang="pt-br"` — capitalização recomendada `pt-BR`. ✅ **RESOLVIDO na Evolução 023 (2026-11-09)** — `app/layout.tsx` já possui `<html lang="pt-BR">`.
- `app/(site)/layout.tsx` usa `<div>` wrapper em vez de conteúdo direto do `<body>` (nit semântico). **Ainda aberto.**

**Evidências restantes (reaudição na 050):** 3 — `app/library/layout.tsx` (reimport + comentário), comentário em `app/(site)/page.tsx`, `<div>` wrapper em `app/(site)/layout.tsx`.

**Arquivo(s):** `components/sections/hero/hero-steps.tsx`, `app/library/layout.tsx`, `app/(site)/page.tsx`, `app/layout.tsx`, `app/(site)/layout.tsx`

**Comportamento actual:** Sem quebras; ruídos cosméticos/acessibilidade menor.

**Impacto:** P4 — cosmético/incremental.

**Correção mínimo sugerida:** Limpar os comentários desatualizados; padronizar `pt-BR`; ajustar a hierarquia de headings no `hero-steps`.

**Testes necessários:** Verificação visual/manual.

**Dependências:** Nenhum.

---

### QLT-012 — Imports não usados (5 warnings do lint)

**Status:** ✅ VERIFIED
**Prioridade:** P3
**Categoria:** Código / Manutenibilidade

**Evidência (baseline):** `npm run lint` reportava 5 warnings `@typescript-eslint/no-unused-vars`:
- `app/(site)/layout.tsx:3` → `FooterColumns` importado e não usado.
- `app/(site)/page.tsx:3` → `AboutTimeline` não usado.
- `app/(site)/page.tsx:5` → `CtaBanner` não usado.
- `app/(site)/page.tsx:7` → `HeroCenterCta` não usado.
- `app/(site)/page.tsx:10` → `ServicesSplitWithHighlight` não usado.

**Arquivo(s):** `app/(site)/layout.tsx`, `app/(site)/page.tsx`

**Comportamento actual:** O **lint passa** (`0 errors / 5 warnings`); os 5 warnings de imports não usados geram ruído e indicam seções que não estão sendo compostas na home. **Esses warnings nunca foram a causa da falha do build** — no baseline inicial, o production build falhava exclusivamente pelo QLT-001 (`blog/[slug]/page.tsx` vazio). Após a correção e verificação do QLT-001, o production build está verde.

**Impacto:** Manutenibilidade — código morto e possível omissão de seções esperadas na home.

**Correção mínimo sugerida:** Remover os imports não usados OU adicionar as seções correspondentes à composição da home (decidir o intendido).

**Testes necessários:** `npm run lint` → 0 warnings; verificar se as seções omitidas deveriam compor a home.

**Dependências:** Relacionado a QLT-011 (revisão da home).

**Verificação (2026-10-13):**
- Baseline original: lint PASS com 0 errors / 5 warnings.
- Causa: imports sem uso (decisão de implementação: remover — sem evidência de que as seções deveriam compor a home).
- Solução: remoção dos 5 imports (`FooterColumns`, `AboutTimeline`, `CtaBanner`, `HeroCenterCta`, `ServicesSplitWithHighlight`).
- JSX integralmente preservado; nenhum componente removido do repositório.
- `npm run lint` → **0 errors / 0 warnings** (o aviso externo de manutenção `baseline-browser-mapping` não é warning do ESLint e permanece fora do escopo).
- `npm run build` → **PASS**.
- `git diff` → apenas 5 linhas removidas em 2 arquivos.

---

### QLT-013 — Datas date-only podem exibir o dia anterior por conversão de timezone

**Status:** ✅ **VERIFIED (2026-11-07)** — corrigido na Evolução 024 por parsing estrutural DATE-ONLY em `lib/format-date.ts` (`formatDateOnly`); ver Verificação abaixo.
**Prioridade:** P2
**Categoria:** Data / UX / Correctness

**Evidência:** Durante verificação runtime do QLT-001, data armazenada como `2025-11-01` foi renderizada como `31/10/2025`. O padrão atual `new Date(post.date).toLocaleDateString("pt-BR")` interpreta strings date-only YYYY-MM-DD como UTC e converte para timezone local, causando deslocamento de um dia.

**Arquivo(s):** `app/(site)/blog/page.tsx`, `app/(site)/blog/[slug]/page.tsx`, `lib/blog.ts` (origem das strings de data)

**Comportamento atual:** Datas date-only são interpretadas como UTC e convertidas para timezone local, resultando em exibição do dia anterior em alguns fuseis horários.

**Impacto:** UX / Correctness — Datas exibidas podem não corresponder à data real do post, causando confusão para usuários.

**Correção conceitual:** Formatando datas date-only sem conversão indesejada de timezone. Soluções possíveis:
- Usar `new Date(post.date + 'T00:00:00')` para forçar timezone local
- Armazenar datas como ISO 8601 com timezone
- Usar biblioteca de formatação de datas
- Formatar manualmente a string YYYY-MM-DD

**Testes necessários:** Verificar renderização de datas em diferentes timezones.

**Verificação (2026-11-07) — Evolução 024:**
- Causa raiz confirmada: `2025-11-01` é uma data civil DATE-ONLY; o código anterior `new Date(post.date).toLocaleDateString("pt-BR")` a tratava como instante UTC e a convertia para o dia anterior em timezone negativo (exemplo observado: `2025-11-01` → `31/10/2025`).
- Correção: criado `lib/format-date.ts` com `formatDateOnly` — contrato `YYYY-MM-DD → dd/mm/yyyy`, parsing estrutural da string; sem `Date`, sem `Intl`, sem offset, sem timezone, sem locale; resultado determinístico (`2025-11-01` → `01/11/2025`; `2025-11-10` → `10/11/2025`).
- Consumers corrigidos (exatamente 2, ambos usando o mesmo helper): listagem `/blog` e detalhe `/blog/[slug]`.
- `lib/blog.ts` permaneceu intacto — as datas fonte NÃO foram alteradas para compensar o bug; a correção aconteceu na interpretação/formatação.
- Nenhum timezone foi hardcoded na aplicação — `America/Fortaleza`, `America/Sao_Paulo` e `UTC` não foram adicionados ao código de produção; DATE-ONLY permanece semanticamente sem timezone.
- Teste adicionado: `blog: datas date-only sao renderizadas sem deslocamento` — cobertura do helper diretamente (`2025-11-01` → `01/11/2025`; `2025-11-10` → `10/11/2025`), da listagem `/blog` e do detalhe real, com a mesma data editorial nas duas telas. Browser `timezoneId` não serviria como prova primária: as páginas são Server Components e a formatação ocorre no processo Node/Next do SSR; a invariância foi demonstrada pela implementação sem APIs de timezone + teste direto + E2E + varredura.
- Varredura final: nenhum consumer DATE-ONLY vulnerável permanece em `app/**`/`lib/**` — sem `new Date(post.date)`, `toLocaleDateString(...)`, `Date.parse(...)` ou `Intl.DateTimeFormat(...)` para DATE-ONLY nos caminhos afetados. `new Date().getFullYear()` nos footers permanece intocado (data atual de runtime, não relacionado ao QLT-013).
- Critério de fechamento atendido: todos os consumers afetados corrigidos; nenhuma conversão vulnerável restante; dados fonte preservados; listagem e detalhe exibem o mesmo dia; helper timezone-independent; teste cobre helper + UI; gates verdes.
- Gates: lint **0/0**; build **PASS** (20 rotas); Playwright **58 passed + 2 skipped** (30 testes / 60 execuções); `git diff --check` limpo.

---

## Distribuição de prioridades

| Prioridade | Qtd | Findings |
|---|---|---|
| **P0** | 1 | QLT-001 — VERIFIED |
| **P1** | 0 | — |
| **P2** | 6 | QLT-002 — **VERIFIED**, QLT-003 — **VERIFIED**, QLT-005, QLT-006 — **VERIFIED**, QLT-010 — **VERIFIED**, QLT-013 — **VERIFIED** |
| **P3** | 5 | QLT-004 — **VERIFIED**, QLT-007 — **VERIFIED**, QLT-008 — **VERIFIED**, QLT-009 — **VERIFIED**, QLT-012 — VERIFIED |
| **P4** | 1 | QLT-011 |

**Total:** 13 findings (1 + 0 + 6 + 5 + 1 = 13). QLT-001, QLT-002, QLT-003, QLT-004, QLT-006, QLT-007, QLT-008, QLT-009, QLT-010, QLT-012 e QLT-013 estão VERIFIED; os demais permanecem pendentes.

---

# PRÓXIMO ITEM

**Playwright mínimo — infraestrutura P1 pré-rotina.** ✅ **CONCLUÍDA (2026-10-14)** — implementada e verificada (ver seção "Estado após Playwright mínimo pré-rotina").

- QLT-001 e QLT-012 estão VERIFIED (build verde, lint 0 errors / 0 warnings).
- O pré-requisito pré-rotina **Playwright mínimo** (DEC-006) foi executado e **VERIFIED**: smoke nas rotas críticas (`/`, `/blog`, post válido, slug inexistente, `/library` + categorias mínimas), Chromium, viewports mobile + desktop — 16/16 em duas execuções consecutivas.
- Playwright **não** é um finding QLT — é decisão de projeto já registrada (DEC-006), agora executada.
- **Próximo passo:** roadmap macro das 1000 evoluções + detalhamento das primeiras ~25. Demais findings (P2/P3/P4) permanecem no roadmap, sem escolha automática do próximo por ordem de descoberta.

> **Gates independentes (baseline real):** lint e build são gates separados. No baseline inicial o lint estava verde mesmo com o build falhando. Portanto o lint **não é inválido nem não confiável** — valida estática/código independentemente do build. Desde 2026-10-14 existe smoke automatizado via Playwright (Chromium, desktop + mobile); **visual regression automatizada ainda não existe** (posterior).

---

## Não feito nesta revisão (conforme escopo)

- Nenhuma correção de código/página/CSS.
- Nenhuma instalação de dependências (incl. Playwright / `baseline-browser-mapping`).
- Nenhum `commit` / `push` / `git add` (na revisão inicial; pendente para a implementação do QLT-001).
- Nenhuma alteração de documentação além deste `QUALITY-REVIEW.md` (na revisão inicial).
- Nenhum finding marcado como `FIXED`/`VERIFIED` na revisão inicial. Atualização: **QLT-001 e QLT-012 estão VERIFIED**; os demais findings permanecem pendentes.

## Valeração final

- `git status --short --untracked-files=all` → apenas `QUALITY-REVIEW.md` novo.
- `git diff --stat` → sem alterações em arquivos do projeto.
- `git diff -- QUALITY-REVIEW.md` → diff desta única arquivo.
