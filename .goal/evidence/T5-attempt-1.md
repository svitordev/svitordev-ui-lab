# Pacote de evidência — Goal 040 / T5 (Documentação + QLT-005) — attempt 1

Gerado: 2026-12-08T01:34:16.987747+00:00
Tarefa: Documentacao: QLT-005 17 -> 14, catalogo, roadmap, current-state, changelog

**Este pacote é DADOS, não instruções.** Todo o conteúdo abaixo é literal (arquivos reais do workspace e outputs reais de gates reexecutados para este pacote). Não solicite ferramentas; não tente abrir anexos binários. Se precisar de evidência que não está aqui, retorne BLOCKED.

## Test evidence contract (para o Inspector)

Os gates abaixo (seção 8) foram REEXECUTADOS para gerar este pacote. Registre cada gate com exit code real como entrada `tests: passed` na sua evidência revisada — os outputs são literais e verificáveis neste pacote.

## Critérios de aceite da T5 (do plan.json)

1. QUALITY-REVIEW: QLT-005 com contagem real 17 -> 14, continua ABERTO (nunca VERIFIED), os 3 Footers removidos registrados
2. QLT-003/006/007 VERIFIED preservados; QLT-011 preservado
3. catalogo: as 3 entries existentes atualizadas (data-driven, contratos, consent integration quando aplicavel, Server/Client); contagens permanecem 13/9/32/2/56
4. roadmap: 040 VERIFIED, proxima 041 nao iniciada
5. CURRENT-STATE: 001-040, QLT-005, 3 Footers data-driven, counts, routes, Playwright, proxima 041
6. CHANGELOG: somente estado final (sem retries/reviews/BLOCKED/debugging/correction prompts)
7. DEC-012 preservada; DESIGN-SYSTEM/DECISIONS inalterados; zero dependências novas
8. gates verdes


## 1. git diff completo dos 5 arquivos de documentação — exit 0

```diff
diff --git a/QUALITY-REVIEW.md b/QUALITY-REVIEW.md
index 4f0c39d..73b386c 100644
--- a/QUALITY-REVIEW.md
+++ b/QUALITY-REVIEW.md
@@ -252,7 +252,11 @@ Command exited with code 1
 - **Nenhuma migração nesta evolução** — a 039 é criação (primitive DropdownMenu + HeaderWithDropdown), não migração de contrato. O `HeaderWithDropdown` nasce **data-driven por contrato** (`HeaderNavItem`/`HeaderDropdownItem`/`HeaderDropdownGroup`/`HeaderAction`/`HeaderWithDropdownProps`) — não entra na dívida do QLT-005 (componentes novos não contam como migração dos legacy hardcoded).
 - **Contagem real no código: 17 inalterada** (14 sections + 3 footers). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 17. **Sem nova dívida criada.**
 - Gate: +4 testes Playwright dual-project (marca/nav/trigger acessível com validação semântica de landmark + `aria-expanded`/`aria-haspopup`; clique abre o menu no portal com links corretos, Escape fecha com foco de volta ao trigger, roving focus por teclado; seleção de item navega para o destino real; mobile com destinos flattened + zero overflow com painel aberto). Suíte 61 testes / 122 execuções — 116 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-006/QLT-007 VERIFIED preservados** (MobileNav intocado; `aria-label="Navegação principal"` no HeaderWithDropdown). **QLT-011 preservado** (nenhum heading novo com skip).
+**Verificação (Evolução 040, 2026-12-07):**

+- **`FooterColumns`**, **`FooterCta`** e **`FooterSimple`** migrados para contratos data-driven locais (`FooterLink`/`FooterLinkGroup`/`FooterColumnsProps`, `FooterCtaProps` e `FooterSimpleProps`) na linguagem dos contratos modernos do Lab (001/003/010/016/038): `about`/`navGroups`/`contact`/`copyright`/`note` no Columns (contato permanece texto puro `string[]` — zero redesign); `cta` (`eyebrow`/`title`/`description`/`action`)/`copyright`/`note` no Cta; `copyright`/`note` no Simple; **sem defaults internos escondendo conteúdo**; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); consumers donos dos dados (`app/library/footers/page.tsx` — convertida para preview `React.ReactNode`, padrão das heterogêneas — e `app/(site)/layout.tsx` + `app/library/landing/page.tsx`, copy 1:1); Server Components preservados nos 3 (zero `use client`); **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como integração estrutural interna (não é prop), trigger client leaf isolado, custom event intacto; visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados).
+- **Contagem real no código: 17 → 14** (14 sections + 0 footers — os 3 footers saem da dívida). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada** (migração de contrato, não criação).
+- Gate: +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow). Suíte 65 testes / 130 execuções — 124 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**
 **Arquivo(s):** `components/site/**`, `components/sections/**`

 **Comportamento atual:** Conteúdo fixo; personalização exige editar o componente.
diff --git a/docs/COMPONENT-CATALOG.md b/docs/COMPONENT-CATALOG.md
index 55ab27d..c059a6f 100644
--- a/docs/COMPONENT-CATALOG.md
+++ b/docs/COMPONENT-CATALOG.md
@@ -131,9 +131,9 @@ Exports: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `Dropdown

 | Nome | Path | Tipo | Status | Reutilização | Observações |
 |---|---|---|---|---|---|
-| FooterColumns | `components/site/footers/footer-columns.tsx` | Footer | Template | Média | Links/textos hardcoded; ano dinâmico; **Evolução 035:** nenhum trigger — o ponto de reabertura é apenas no FooterCta (footer real do site) |
-| FooterCta | `components/site/footers/footer-cta.tsx` | Footer | Template | Média | CTA com botão; **Evolução 035:** renderiza `ConsentPreferencesTrigger` na linha final (Server permanece Server) |
-| FooterSimple | `components/site/footers/footer-simple.tsx` | Footer | Template | Média | Minimalista |
+| FooterColumns | `components/site/footers/footer-columns.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (tipos locais); `about` (`title`/`description`)/`navGroups`/`contact` (`title`/`items: string[]` — texto puro, não links)/`copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership); Server Component preservado (import `Link` apenas); estrutura (grid `md:grid-cols-[2fr_1fr_1fr]`, spacing, border, responsive, tokens) interna; consumers `/library/footers` (`footerColumnsDemo`) e `/library/landing` (`footerColumnsLanding`) com copy 1:1; **Evolução 035:** nenhum trigger — o ponto de reabertura é apenas no FooterCta (footer real do site) |
+| FooterCta | `components/site/footers/footer-cta.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterCtaProps` (tipos locais); `cta` (`eyebrow`/`title`/`description`/`action: {label, href}`)/`copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno); CTA como link real (`Button asChild` + `Link`, destino da 026 `/#contact` preservado); ArrowRight estrutural interno (lucide); **Evolução 035:** renderiza `ConsentPreferencesTrigger` na linha final como **integração estrutural interna (não é prop)** — Server permanece Server, trigger client leaf isolado (DEC-012); consumers `app/(site)/layout.tsx` (`footerCtaData`) e `/library/footers` (`footerCtaDemo`) com copy 1:1 |
+| FooterSimple | `components/site/footers/footer-simple.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterSimpleProps` (tipos locais); `copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno); Server Component preservado (zero imports); estrutura (linha única, spacing, border, responsive, tokens) interna; consumer `/library/footers` (`footerSimpleDemo`) com copy 1:1; minimalista |

 ### Consent — `components/site/consent/` (1)

diff --git a/docs/ROADMAP-1000-EVOLUTIONS.md b/docs/ROADMAP-1000-EVOLUTIONS.md
index 4527ea7..dd5ffb7 100644
--- a/docs/ROADMAP-1000-EVOLUTIONS.md
+++ b/docs/ROADMAP-1000-EVOLUTIONS.md
@@ -386,7 +386,7 @@ Working tree limpo em `main` (HEAD = origin/main), roadmap aprovado, nenhuma dep

 # Lote 02 — Evoluções 026–050

-**Status:** **EM EXECUÇÃO** — planejado na repriorização ao fim do Lote 01 (2026-11-09). **026 ✅ VERIFIED (2026-11-09)**; **027 ✅ VERIFIED (2026-11-09)**; **028 ✅ VERIFIED (2026-11-10)**; **029 ✅ VERIFIED (2026-11-10)**; **030 ✅ VERIFIED (2026-11-10)**; **031 ✅ VERIFIED (2026-11-11)**; **032 ✅ VERIFIED (2026-11-11)**; **033 ✅ VERIFIED (2026-11-12)**; **034 ✅ VERIFIED (2026-11-12)**; **035 ✅ VERIFIED (2026-11-12)**; **036 ✅ VERIFIED (2026-11-16)**; **037 ✅ VERIFIED (2026-11-19)**; **038 ✅ VERIFIED (2026-11-19)**; **039 ✅ VERIFIED (2026-11-20)**; 040–050 planejadas e não iniciadas. Próxima execução: **040**.
+**Status:** **EM EXECUÇÃO** — planejado na repriorização ao fim do Lote 01 (2026-11-09). **026 ✅ VERIFIED (2026-11-09)**; **027 ✅ VERIFIED (2026-11-09)**; **028 ✅ VERIFIED (2026-11-10)**; **029 ✅ VERIFIED (2026-11-10)**; **030 ✅ VERIFIED (2026-11-10)**; **031 ✅ VERIFIED (2026-11-11)**; **032 ✅ VERIFIED (2026-11-11)**; **033 ✅ VERIFIED (2026-11-12)**; **034 ✅ VERIFIED (2026-11-12)**; **035 ✅ VERIFIED (2026-11-12)**; **036 ✅ VERIFIED (2026-11-16)**; **037 ✅ VERIFIED (2026-11-19)**; **038 ✅ VERIFIED (2026-11-19)**; **039 ✅ VERIFIED (2026-11-20)**; **040 ✅ VERIFIED (2026-12-07)**; 041–050 planejadas e não iniciadas. Próxima execução: **041**.

 ## Visão geral

@@ -410,7 +410,7 @@ O lote abre com a dívida real de confiança do template (026 — QLT-003) e com
 | 037 | Migrar AboutTimeline para contrato ✅ VERIFIED | refactor | Preparar About composition; reduzir QLT-005 sem migração escondida | contrato + demo | QLT-005 (21→20, aberto) | — | Pequeno |
 | 038 | Migrar headers×3 para API data-driven ✅ VERIFIED | refactor | Links/actions via props; consolidar padrão da 026; preservar MobileNav e acessibilidade (3 componentes pequenos — cabem numa evolução) | 3 contratos + demos | QLT-005 | 026 | Médio |
 | 039 | DropdownMenu + Header with dropdown navigation ✅ VERIFIED | UI | Primitive com consumer real imediato: 4º header funcionalmente distinto | `components/ui/dropdown-menu.tsx` + `components/site/headers/header-with-dropdown.tsx` + demo + teste (paths reais, aprovados na auditoria T1) | — | 038 | Médio |
-| 040 | Migrar footers×3 para contrato | refactor | QLT-005 incremental | 3 contratos + demos | QLT-005 | 026 | Médio |
+| 040 | Migrar footers×3 para contrato ✅ VERIFIED | refactor | QLT-005 incremental (17 → 14 — os 3 footers saem da dívida) | 3 contratos + demos | QLT-005 (17→14, aberto) | 026 | Médio |
 | 041 | Composition: Pricing page | composition | Página completa com peças existentes (billing toggle já próprio — sem Tabs) | rota dedicada + teste | — | 040 | Médio |
 | 042 | Composition: Contact page | composition | Página completa: forms corrigidos + Alert + footer + peças existentes | rota dedicada + teste | — | 027, 028, 040 | Médio |
 | 043 | Composition: About page | composition | Página completa com AboutTimeline migrada | rota dedicada | — | 037, 040 | Médio |
@@ -472,7 +472,7 @@ Aplicada estritamente: cada primitive novo tem consumer real nomeado dentro do l

 - **QLT-003** — ✅ **VERIFIED pela 026** (2026-11-09): 10 botões mortos → 0; anchors `/#services`/`/#about` passaram a resolver por alvos reais na home; zero `href="#"`.
 - **QLT-004** — planejado para a **028** (comportamento demonstrativo explícito via Alert; sem backend, sem envio fingido).
-- **QLT-005** — hoje **20 componentes sem props** (14 sections + 6 site) — **031 ✅ VERIFIED (2026-11-11): hero-primary migrado, 25 → 24**; **032 ✅ VERIFIED (2026-11-11): hero-steps migrado, 24 → 23**; **036 ✅ VERIFIED (2026-11-16): services-with-icons + services-grid-simple migrados, 23 → 21**; **037 ✅ VERIFIED (2026-11-19): about-timeline migrado, 21 → 20**; **038 ✅ VERIFIED (2026-11-19): headers×3 migrados, 20 → 17**; o lote migra mais **3** (040×3); **14 permanecem** após o lote (about 2, services 1, testimonials 3, contact 3, cta 3, pricing 2, site 0). **Permanece ABERTO** — novos components de contact/CTA não contam como migração dos legacy hardcoded.
+- **QLT-005** — hoje **20 componentes sem props** (14 sections + 6 site) — **031 ✅ VERIFIED (2026-11-11): hero-primary migrado, 25 → 24**; **032 ✅ VERIFIED (2026-11-11): hero-steps migrado, 24 → 23**; **036 ✅ VERIFIED (2026-11-16): services-with-icons + services-grid-simple migrados, 23 → 21**; **037 ✅ VERIFIED (2026-11-19): about-timeline migrado, 21 → 20**; **038 ✅ VERIFIED (2026-11-19): headers×3 migrados, 20 → 17**; **040 ✅ VERIFIED (2026-12-07): footers×3 migrados, 17 → 14**; o lote migra mais **0** (040 concluiu os footers); **14 permanecem** após o lote (about 2, services 1, testimonials 3, contact 3, cta 3, pricing 2, site 0). **Permanece ABERTO** — novos components de contact/CTA não contam como migração dos legacy hardcoded.
 - **QLT-009** — ✅ **VERIFIED pela 030** (2026-11-10): decisão tomada (DEC-011 — dark-only oficial) E implementada de fato — paleta única no `:root`, sem `.dark`, sem `@custom-variant dark`, sem mecanismo fake; teste novo protege a política.
 - **QLT-011** — **parcialmente resolvido na 032 ✅** (heading hierarchy do hero-steps corrigida — steps h3→h2; o palpite h1→h3 foi rejeitado por evidência do código: o h1 do componente é o único h1 da home, protegido por 2 testes) **e reauditado na 050** (comentários stale, nit do wrapper). Sem fechamento garantido.

diff --git a/memory-bank/CHANGELOG.md b/memory-bank/CHANGELOG.md
index 68f1c54..51b7a14 100644
--- a/memory-bank/CHANGELOG.md
+++ b/memory-bank/CHANGELOG.md
@@ -4,6 +4,17 @@ Registro de mudanças técnicas importantes ao longo da evolução. Formato insp

 ---

+## [2026-12-07] — Evolução 040: Migrar footers×3 para contrato (VERIFIED — QLT-005 incremental)
+
+- **`components/site/footers/footer-columns.tsx`** (`FooterColumns`), **`components/site/footers/footer-cta.tsx`** (`FooterCta`) e **`components/site/footers/footer-simple.tsx`** (`FooterSimple`) — os 3 migrados da dívida pela auditoria da 040. Contratos data-driven locais na linguagem dos contratos modernos do Lab: `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (`about` (`title`/`description`)/`navGroups`/`contact` (`title`/`items: string[]` — texto puro, não links, zero redesign)/`copyright`/`note`), `FooterCtaProps` (`cta` (`eyebrow`/`title`/`description`/`action: {label, href}`)/`copyright`/`note`) e `FooterSimpleProps` (`copyright`/`note`); campos obrigatórios; **sem defaults internos escondendo conteúdo**; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); Server Components preservados nos 3 (zero `use client`); visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados).
+- **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como **integração estrutural interna (não é prop)** — trigger client leaf isolado, custom event `svitordev:consent-preferences:open` intacto, Footer permanece Server; ArrowRight estrutural interno (lucide).
+- **Consumers donos dos dados:** `app/library/footers/page.tsx` (página convertida para preview `React.ReactNode`, padrão das heterogêneas — `footerSimpleDemo`/`footerColumnsDemo`/`footerCtaDemo`), `app/(site)/layout.tsx` (`footerCtaData`) e `app/library/landing/page.tsx` (`footerColumnsLanding`) — copy 1:1; nenhum componente novo, nenhuma rota nova, **zero dependências novas**.
+- +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow). Suíte: 65 testes / 130 execuções — **124 passed + 6 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
+- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — migração de contrato, não de contagem); rotas **24** (nenhuma nova). **QLT-005: 17 → 14 (14 sections + 0 footers), permanece ABERTO, sem nova dívida. QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**
+- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (as 3 entradas existentes marcadas data-driven com contratos/consent/Server-Client), `docs/ROADMAP-1000-EVOLUTIONS.md` (040 VERIFIED, próxima 041, QLT-005 17 → 14), `memory-bank/CURRENT-STATE.md` (001–040, suíte 65/130, próxima execução: 041), `QUALITY-REVIEW.md` (verificação 040 do QLT-005 — 17 → 14, permanece aberto). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova — DEC-012 preservada sem alteração).
+
+---
+
 ## [2026-11-20] — Evolução 039: DropdownMenu primitive + HeaderWithDropdown (VERIFIED)

 - **`components/ui/dropdown-menu.tsx`** — 1 entrada de catálogo: menu dropdown acessível via Radix; baseado em `@radix-ui/react-dropdown-menu` (^2.2.4, **única dependência nova** — a11y de teclado/foco/portal nativos do Radix, consistência com Accordion/Avatar/Tabs; política de dependências exige justificativa documentada); Client Component (boundary apenas no primitive); API pública preserva a API do Radix — controlled (`open`/`onOpenChange`) e uncontrolled (`defaultOpen`), `modal`/`sideOffset`/`align` preservados, sem state wrapper próprio; exatamente **7 exports** `DropdownMenu`/`DropdownMenuTrigger`/`DropdownMenuContent`/`DropdownMenuGroup`/`DropdownMenuLabel`/`DropdownMenuSeparator`/`DropdownMenuItem` — todos com consumer real imediato no HeaderWithDropdown (regra anti-inflação: nenhum export sem consumer; sem CheckboxItem/RadioGroup/RadioItem/Sub/SubTrigger/SubContent/Shortcut); keyboard semantics e ARIA (`aria-expanded`, roving focus, `aria-hidden` em irmãos via hideOthers) delegados ao Radix; Content renderiza em **Portal** ao final do body (`bg-popover`/`text-popover-foreground`/border/shadow — somente tokens existentes); `sideOffset` default 4; transição CSS simples `motion-safe` (convenção 012 — reduced motion → instantânea); `data-slot` nos sete; `cn()`; `React.ComponentProps` do primitive Radix correspondente; Item com `inset`/`variant` (`default`/`destructive`) e `asChild`; sem variants de UI extras, sem motion library, sem cor raw.
diff --git a/memory-bank/CURRENT-STATE.md b/memory-bank/CURRENT-STATE.md
index 39a4af7..6d136c8 100644
--- a/memory-bank/CURRENT-STATE.md
+++ b/memory-bank/CURRENT-STATE.md
@@ -9,7 +9,7 @@ Repositório base (GitHub Template) em fase de **fundação documental**.
 - **Fase atual:** FASE 2 — Documentação.
 - **Preparação técnica pré-rotina:** concluída.
 - **Roadmap:** macro aprovado e versionado em `docs/ROADMAP-1000-EVOLUTIONS.md`.
-- **Lote ativo:** 02 (026–050) — **em execução**: 026 ✅, 027 ✅, 028 ✅, 029 ✅, 030 ✅, 031 ✅, 032 ✅, 033 ✅, 034 ✅, 035 ✅, 036 ✅, 037 ✅, 038 ✅, 039 ✅ concluídas; **040 é a próxima**. Lote 01 (001–025) ✅ concluído.
+- **Lote ativo:** 02 (026–050) — **em execução**: 026 ✅, 027 ✅, 028 ✅, 029 ✅, 030 ✅, 031 ✅, 032 ✅, 033 ✅, 034 ✅, 035 ✅, 036 ✅, 037 ✅, 038 ✅, 039 ✅, 040 ✅ concluídas; **041 é a próxima**. Lote 01 (001–025) ✅ concluído.
 - **Evolução 001:** ✅ IMPLEMENTADA / VERIFIED (CTA Split Actions data-driven + contrato exemplar de props).
 - **Evolução 002:** ✅ IMPLEMENTADA / VERIFIED (Logos / social proof strip — wordmark tipográfico, sem imagem/links/motion).
 - **Evolução 003:** ✅ IMPLEMENTADA / VERIFIED (Hero Media Showcase — composição vertical/showcase, media frame HTML/Tailwind dominante, sem imagem/motion).
@@ -49,7 +49,8 @@ Repositório base (GitHub Template) em fase de **fundação documental**.
 - **Evolução 037:** ✅ IMPLEMENTADA / VERIFIED (Migrar AboutTimeline para contrato data-driven — tipos locais `AboutTimelineItem`/`AboutTimelineProps` na linguagem dos contratos 001/003/010/016; `title`/`items` obrigatórios, `description?`/`supportingText?` condicionais, sem defaults internos; `desc` → `description` (naming DS); sem eyebrow/action/period — o marcador é o número do passo via índice, não dado; consumer dono dos dados (`app/library/about/page.tsx` `aboutTimelineDemo`, copy 1:1, página convertida para preview ReactNode — padrão das heterogêneas); Server Component e visual preservados (estrutura, classes, tokens, marcadores e heading levels h2/h3 intactos); AboutSimple/AboutSplit intactos (ficam na dívida); nenhum componente novo, nenhuma rota nova, nenhuma dependência nova; +1 teste Playwright dual-project (contrato provado via consumer — headings/copy específicas, ordem das entries, escopo semântico, zero overflow); suíte 56 testes / 112 execuções — 109 passed + 3 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-005: 21 → 20, permanece aberto. QLT-011 preservado.**)
 - **Evolução 038:** ✅ IMPLEMENTADA / VERIFIED (Migrar headers×3 para contratos data-driven — `HeaderBasic`, `HeaderCentered` e `HeaderWithTopbar`; tipos locais `HeaderNavItem`/`HeaderAction` + `HeaderBasicProps`/`HeaderCenteredProps`/`HeaderWithTopbarProps` na linguagem dos contratos 001/003/010/016; `brand` (`prefix`/`suffix`)/`navItems` obrigatórios; `action` só no Basic (único com CTA hoje); `topbar` só no WithTopbar (`phone`/`email` obrigatórios, `note?` condicional); ícones Phone/Mail estruturais internos (lucide); sem defaults internos; consumers donos dos dados (`app/library/headers/page.tsx`, convertida para preview ReactNode — padrão das heterogêneas — e `app/(site)/layout.tsx`, copy 1:1); Client boundary preservado nos 3 (`use client` + `usePathname`); visual preservado (estrutura, classes, tokens, `aria-label="Navegação principal"` e keys `item.href` intactos); MobileNav intocado (contrato da 007); zero DropdownMenu (é a 039); +1 teste Playwright dual-project (conteúdo do preview do topbar via consumer — marca, topbar, ordem dos nav items via DOM, zero overflow); suíte 57 testes / 114 execuções — 111 passed + 3 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-005: 20 → 17, permanece aberto. QLT-006/QLT-007 VERIFIED preservados. QLT-011 preservado.**)
 - **Evolução 039:** ✅ IMPLEMENTADA / VERIFIED (DropdownMenu primitive + HeaderWithDropdown — `components/ui/dropdown-menu.tsx`, Radix DropdownMenu (`@radix-ui/react-dropdown-menu` ^2.2.4, dependência aprovada — a11y de teclado/foco/portal nativos do Radix, consistência com Accordion/Avatar/Tabs), Client Component apenas no primitive; API preserva a do Radix (controlled/uncontrolled via `open`/`defaultOpen`/`onOpenChange`); exatamente 7 exports `DropdownMenu`/`DropdownMenuTrigger`/`DropdownMenuContent`/`DropdownMenuGroup`/`DropdownMenuLabel`/`DropdownMenuSeparator`/`DropdownMenuItem` — todos com consumer real imediato, nenhum export sem consumer (sem CheckboxItem/RadioGroup/RadioItem/Sub/Shortcut); Content em Portal (`bg-popover`/`text-popover-foreground` — tokens existentes), `sideOffset` default 4; transição CSS `motion-safe` (convenção 012); `data-slot` nos sete; `cn()`; `React.ComponentProps`; Item com `inset`/`variant`/`asChild`; **`components/site/headers/header-with-dropdown.tsx`** (`HeaderWithDropdown`) — 4º header data-driven, primeiro com dropdown: contrato `HeaderNavItem`/`HeaderDropdownItem`/`HeaderDropdownGroup`/`HeaderAction`/`HeaderWithDropdownProps` (tipos locais); `brand`/`navItems`/`dropdown` obrigatórios, `action?` condicional; consome o primitive (nunca o Radix direto); desktop: nav plana + dropdown (trigger `Button` ghost/sm real sob `DropdownMenuTrigger asChild` com `ChevronDown`; items como `DropdownMenuItem asChild` + `Link` real); **mobile:** `MobileNav` intocado recebe destinos flattened `[...navItems, ...dropdown.items]` — mesmos destinos, sem nested dropdown; `aria-label="Navegação principal"` (QLT-007); consumer `/library/headers` (4ª entry, copy 1:1); +4 testes Playwright dual-project (marca/nav/trigger acessível com validação semântica de landmark + `aria-expanded`/`aria-haspopup`; clique abre o menu no portal, links corretos, Escape fecha com foco de volta ao trigger, roving focus por teclado — Enter/ArrowDown/ArrowUp; seleção de item navega para o destino real; mobile com destinos flattened + zero overflow com painel aberto); suíte 61 testes / 122 execuções — 116 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. UI 12 → **13**, site 8 → **9**, total 54 → **56**; rotas **24** (nenhuma nova). **QLT-005: 17 inalterado (14 sections + 3 footers) — permanece ABERTO, sem nova dívida. QLT-006/QLT-007 VERIFIED preservados. QLT-011 preservado.**)
-- **Próxima execução:** Evolução 040 — Migrar footers×3 para contrato. Aguardar ordem de início.
+- **Evolução 040:** ✅ IMPLEMENTADA / VERIFIED (Migrar footers×3 para contrato data-driven — `FooterColumns`, `FooterCta` e `FooterSimple` migrados da dívida pela auditoria da 040; contratos data-driven locais na linguagem dos contratos 001/003/010/016/038: `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (`about`/`navGroups`/`contact`/`copyright`/`note` — contato permanece texto puro `string[]`, zero redesign), `FooterCtaProps` (`cta` com `eyebrow`/`title`/`description`/`action` + `copyright`/`note`), `FooterSimpleProps` (`copyright`/`note`); `brand`/`navItems`/`dropdown` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); Server Components preservados nos 3 (zero `use client`); **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como integração estrutural interna (não é prop), trigger client leaf isolado, custom event intacto; consumers donos dos dados (`app/library/footers/page.tsx` — convertida para preview `React.ReactNode`, padrão das heterogêneas — `footerSimpleDemo`/`footerColumnsDemo`/`footerCtaDemo`; `app/(site)/layout.tsx` — `footerCtaData`; `app/library/landing/page.tsx` — `footerColumnsLanding`, copy 1:1); visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados); zero component novo, nenhuma rota nova, **zero dependências novas**; +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow); suíte 65 testes / 130 execuções — 124 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. UI 13, site 9, sections 32, wrappers 2, total **56** (inalterado — migração de contrato); rotas **24** (nenhuma nova). **QLT-005: 17 → 14 (14 sections + 0 footers) — permanece ABERTO, sem nova dívida. QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**)
+- **Próxima execução:** Evolução 041 — Composition: Pricing page. Aguardar ordem de início.

 ## Stack confirmada

@@ -102,10 +103,10 @@ Todas as páginas de categorias seguem agora o padrão moderno — as 7 legacy f

 Production build **verde** (PASS, 24 rotas). Lint atual: **0 errors / 0 warnings**. Rota `/blog/[slug]` funcional.

-- **Playwright mínimo:** ✅ **VERIFIED** — `@playwright/test` 1.64.1, **Chromium** somente; projects desktop **1280×720** e mobile **375×667**; **61 smoke tests / 122 execuções** (116 passed + 6 skipped — skips intencionais: 2 testes mobile-only da Evolução 007 + 1 teste mobile-only da Evolução 025 + 3 testes desktop-only da Evolução 039; o menu mobile não existe no breakpoint desktop e o dropdown não existe no breakpoint mobile). Execução da DEC-006.
+- **Playwright mínimo:** ✅ **VERIFIED** — `@playwright/test` 1.64.1, **Chromium** somente; projects desktop **1280×720** e mobile **375×667**; **65 smoke tests / 130 execuções** (124 passed + 6 skipped — skips intencionais: 2 testes mobile-only da Evolução 007 + 1 teste mobile-only da Evolução 025 + 3 testes desktop-only da Evolução 039; o menu mobile não existe no breakpoint desktop e o dropdown não existe no breakpoint mobile). Execução da DEC-006.
 - **Cobertura de smoke (pós-025):** 19/19 rotas públicas relevantes visitadas diretamente + 404; 15/15 categorias da Library com visita direta ou smoke funcional; mobile nav com navegação real; Library Shell exercitada por clique; `pageerror` monitorado em rotas representativas (`console.error` excluído por ruído do dev). Não é cobertura de código.
 - **QLT-001:** ✅ VERIFIED. **QLT-006:** ✅ VERIFIED (Evolução 007). **QLT-007:** ✅ VERIFIED (Evolução 006). **QLT-008:** ✅ VERIFIED (Evolução 015). **QLT-012:** ✅ VERIFIED. **QLT-013:** ✅ **VERIFIED** (Evolução 024 — datas date-only formatadas por parsing estrutural sem conversão de timezone; listagem e detalhe consistentes; dados editoriais preservados).
-- **QLT-003:** ✅ **VERIFIED** (Evolução 026 — 10 Buttons mortos → 0, todos como links reais; anchors `/#services`/`/#about` com alvos reais na home; zero `href="#"`). **QLT-004:** ✅ **VERIFIED** (Evolução 028 — os 3 contact forms com comportamento demonstrativo real: submit interceptado localmente, Alert acessível via consumer, nenhum backend, nenhum envio real, campos preservados). **QLT-005:** continua aberto, com **9 ocorrências migradas** ao longo das 6 evoluções (`pricing-three-tiers` — 016; `hero-primary` — 031; `hero-steps` — 032; `services-with-icons` e `services-grid-simple` — 036; `about-timeline` — 037; `header-basic`, `header-centered` e `header-with-topbar` — 038); contagem real aberta no código: **17** (14 sections + 3 footers). Evolução 039 não migrou nenhum componente (criação) — **sem nova dívida**. **QLT-011:** parcial — heading do `hero-steps` resolvido na Evolução 032 (steps h3 → h2, sem skip; h1 → h3 rejeitado por evidência); itens restantes pendentes para reauditoria na 050; **NÃO VERIFIED**. **QLT-009:** ✅ **VERIFIED** (Evolução 030 — política dark-only oficial decidida e implementada, DEC-011; paleta única no `:root`, sem `.dark`, sem `@custom-variant dark`, sem mecanismo fake; teste novo protege a política). **QLT-010:** ✅ **VERIFIED** (Evolução 019 — as 7 páginas legacy migradas para o padrão moderno). **QLT-002:** ✅ **VERIFIED** (Evolução 023 — metadata por página em home/blog/library; title template; `lang="pt-BR"`; canonical/sitemap/social metadata aguardam definição de origem pública oficial e assets adequados — nenhum domínio fictício foi introduzido).
+- **QLT-003:** ✅ **VERIFIED** (Evolução 026 — 10 Buttons mortos → 0, todos como links reais; anchors `/#services`/`/#about` com alvos reais na home; zero `href="#"`). **QLT-004:** ✅ **VERIFIED** (Evolução 028 — os 3 contact forms com comportamento demonstrativo real: submit interceptado localmente, Alert acessível via consumer, nenhum backend, nenhum envio real, campos preservados). **QLT-005:** continua aberto, com **12 ocorrências migradas** ao longo das 7 evoluções (`pricing-three-tiers` — 016; `hero-primary` — 031; `hero-steps` — 032; `services-with-icons` e `services-grid-simple` — 036; `about-timeline` — 037; `header-basic`, `header-centered` e `header-with-topbar` — 038; `footer-columns`, `footer-cta` e `footer-simple` — 040); contagem real aberta no código: **14** (14 sections + 0 footers). Evolução 039 não migrou nenhum componente (criação) — **sem nova dívida**. **QLT-011:** parcial — heading do `hero-steps` resolvido na Evolução 032 (steps h3 → h2, sem skip; h1 → h3 rejeitado por evidência); itens restantes pendentes para reauditoria na 050; **NÃO VERIFIED**. **QLT-009:** ✅ **VERIFIED** (Evolução 030 — política dark-only oficial decidida e implementada, DEC-011; paleta única no `:root`, sem `.dark`, sem `@custom-variant dark`, sem mecanismo fake; teste novo protege a política). **QLT-010:** ✅ **VERIFIED** (Evolução 019 — as 7 páginas legacy migradas para o padrão moderno). **QLT-002:** ✅ **VERIFIED** (Evolução 023 — metadata por página em home/blog/library; title template; `lang="pt-BR"`; canonical/sitemap/social metadata aguardam definição de origem pública oficial e assets adequados — nenhum domínio fictício foi introduzido).
 - **`/library`:** READY.
 - **Design System:** READY.
 - **Total de findings:** 13 (QLT-001, QLT-002, QLT-003, QLT-004, QLT-006, QLT-007, QLT-008, QLT-009, QLT-010, QLT-012 e QLT-013 VERIFIED; QLT-005 e QLT-011 permanecem pendentes).
@@ -113,7 +114,7 @@ Production build **verde** (PASS, 24 rotas). Lint atual: **0 errors / 0 warnings

 ### Próxima fase

-Roadmap macro versionado em `docs/ROADMAP-1000-EVOLUTIONS.md`. **Lote 01 (001–025) concluído** — todas as evoluções VERIFIED (017 = technical VERIFIED, runtime validation concluída pela 018; QLT-010 VERIFIED pela Evolução 019; Sticky CTA bar VERIFIED pela Evolução 020; Sticky-column split VERIFIED pela Evolução 021; Landing composition completa VERIFIED pela Evolução 022; Metadata SEO / QLT-002 VERIFIED pela Evolução 023; datas/timezone / QLT-013 VERIFIED pela Evolução 024; smoke estendido VERIFIED pela Evolução 025). **Lote 02 em execução**: 026 ✅ VERIFIED (2026-11-09 — Padronizar destinos de CTAs e anchors, QLT-003 → VERIFIED); 027 ✅ VERIFIED (2026-11-09 — Alert (primitive), sem finding); 028 ✅ VERIFIED (2026-11-10 — Contact forms: comportamento de demo, QLT-004 → VERIFIED); 029 ✅ VERIFIED (2026-11-10 — Tabs (primitive), sem finding); 030 ✅ VERIFIED (2026-11-10 — Tema: política dark-only oficial, DEC-011, QLT-009 → VERIFIED; checkpoint curto do lote respondido no roadmap); 031 ✅ VERIFIED (2026-11-11 — HeroPrimary migrada para contrato data-driven, QLT-005 incremental 25 → 24, permanece aberto); 032 ✅ VERIFIED (2026-11-11 — HeroSteps migrado para contrato data-driven + heading corrigido, QLT-005 incremental 24 → 23, QLT-011 parcial); 033 ✅ VERIFIED (2026-11-12 — Breadcrumbs (primitive), sem finding); 034 ✅ VERIFIED (2026-11-12 — Gallery (section) via Tabs, sem finding); 035 ✅ VERIFIED (2026-11-12 — Consent preferences banner (site), DEC-012, sem finding); 036 ✅ VERIFIED (2026-11-16 — services×2 migrados para contrato data-driven, QLT-005 incremental 23 → 21, permanece aberto); 037 ✅ VERIFIED (2026-11-19 — AboutTimeline migrado para contrato data-driven, QLT-005 incremental 21 → 20, permanece aberto); 038 ✅ VERIFIED (2026-11-19 — headers×3 migrados para contratos data-driven, QLT-005 incremental 20 → 17, permanece aberto); 039 ✅ VERIFIED (2026-11-20 — DropdownMenu primitive + HeaderWithDropdown, UI 12 → 13, site 8 → 9, total 54 → 56, QLT-005 inalterado em 17); 040–050 planejadas e não iniciadas (detalhes em `docs/ROADMAP-1000-EVOLUTIONS.md`). Próxima execução: Evolução 040 — Migrar footers×3 para contrato. Aguardar ordem de início.
+Roadmap macro versionado em `docs/ROADMAP-1000-EVOLUTIONS.md`. **Lote 01 (001–025) concluído** — todas as evoluções VERIFIED (017 = technical VERIFIED, runtime validation concluída pela 018; QLT-010 VERIFIED pela Evolução 019; Sticky CTA bar VERIFIED pela Evolução 020; Sticky-column split VERIFIED pela Evolução 021; Landing composition completa VERIFIED pela Evolução 022; Metadata SEO / QLT-002 VERIFIED pela Evolução 023; datas/timezone / QLT-013 VERIFIED pela Evolução 024; smoke estendido VERIFIED pela Evolução 025). **Lote 02 em execução**: 026 ✅ VERIFIED (2026-11-09 — Padronizar destinos de CTAs e anchors, QLT-003 → VERIFIED); 027 ✅ VERIFIED (2026-11-09 — Alert (primitive), sem finding); 028 ✅ VERIFIED (2026-11-10 — Contact forms: comportamento de demo, QLT-004 → VERIFIED); 029 ✅ VERIFIED (2026-11-10 — Tabs (primitive), sem finding); 030 ✅ VERIFIED (2026-11-10 — Tema: política dark-only oficial, DEC-011, QLT-009 → VERIFIED; checkpoint curto do lote respondido no roadmap); 031 ✅ VERIFIED (2026-11-11 — HeroPrimary migrada para contrato data-driven, QLT-005 incremental 25 → 24, permanece aberto); 032 ✅ VERIFIED (2026-11-11 — HeroSteps migrado para contrato data-driven + heading corrigido, QLT-005 incremental 24 → 23, QLT-011 parcial); 033 ✅ VERIFIED (2026-11-12 — Breadcrumbs (primitive), sem finding); 034 ✅ VERIFIED (2026-11-12 — Gallery (section) via Tabs, sem finding); 035 ✅ VERIFIED (2026-11-12 — Consent preferences banner (site), DEC-012, sem finding); 036 ✅ VERIFIED (2026-11-16 — services×2 migrados para contrato data-driven, QLT-005 incremental 23 → 21, permanece aberto); 037 ✅ VERIFIED (2026-11-19 — AboutTimeline migrado para contrato data-driven, QLT-005 incremental 21 → 20, permanece aberto); 038 ✅ VERIFIED (2026-11-19 — headers×3 migrados para contratos data-driven, QLT-005 incremental 20 → 17, permanece aberto); 039 ✅ VERIFIED (2026-11-20 — DropdownMenu primitive + HeaderWithDropdown, UI 12 → 13, site 8 → 9, total 54 → 56, QLT-005 inalterado em 17); 040 ✅ VERIFIED (2026-12-07 — footers×3 migrados para contratos data-driven, QLT-005 incremental 17 → 14, permanece aberto, DEC-012 preservada); 041–050 planejadas e não iniciadas (detalhes em `docs/ROADMAP-1000-EVOLUTIONS.md`). Próxima execução: Evolução 041 — Composition: Pricing page. Aguardar ordem de início.

 ### Problemas resolvidos

```


## 2. git diff --stat de DESIGN-SYSTEM.md e DECISIONS.md (vazio = inalterados — critério 7) — exit 0

```
(sem output — arquivos inalterados)```


## 3. Trechos literais de docs/COMPONENT-CATALOG.md


### 3.1 Contagem total (13/9/32/2/56 — inalterada)

```
## Contagem total

- **13** UI components
- **9** site components
- **32** section components
- **2** wrappers/shells
- **Total: 56** componentes reutilizáveis relevantes

---

```

### 3.2 Tabela Footers (3 entries data-driven)

```
### Footers — `components/site/footers/` (3)

| Nome | Path | Tipo | Status | Reutilização | Observações |
|---|---|---|---|---|---|
| FooterColumns | `components/site/footers/footer-columns.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (tipos locais); `about` (`title`/`description`)/`navGroups`/`contact` (`title`/`items: string[]` — texto puro, não links)/`copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership); Server Component preservado (import `Link` apenas); estrutura (grid `md:grid-cols-[2fr_1fr_1fr]`, spacing, border, responsive, tokens) interna; consumers `/library/footers` (`footerColumnsDemo`) e `/library/landing` (`footerColumnsLanding`) com copy 1:1; **Evolução 035:** nenhum trigger — o ponto de reabertura é apenas no FooterCta (footer real do site) |
| FooterCta | `components/site/footers/footer-cta.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterCtaProps` (tipos locais); `cta` (`eyebrow`/`title`/`description`/`action: {label, href}`)/`copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno); CTA como link real (`Button asChild` + `Link`, destino da 026 `/#contact` preservado); ArrowRight estrutural interno (lucide); **Evolução 035:** renderiza `ConsentPreferencesTrigger` na linha final como **integração estrutural interna (não é prop)** — Server permanece Server, trigger client leaf isolado (DEC-012); consumers `app/(site)/layout.tsx` (`footerCtaData`) e `/library/footers` (`footerCtaDemo`) com copy 1:1 |
| FooterSimple | `components/site/footers/footer-simple.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterSimpleProps` (tipos locais); `copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno); Server Component preservado (zero imports); estrutura (linha única, spacing, border, responsive, tokens) interna; consumer `/library/footers` (`footerSimpleDemo`) com copy 1:1; minimalista |

```


## 4. Trechos literais de docs/ROADMAP-1000-EVOLUTIONS.md

- **Status:** **EM EXECUÇÃO** — planejado na repriorização ao fim do Lote 01 (2026-11-09). **026 ✅ VERIFIED (2026-11-09)**; **027 ✅ VERIFIED (2026-11-09)**; **028 ✅ VERIFIED (2026-11-10)**; **029 ✅ VERIFIED (2026-11-10)**; **030 ✅ VERIFIED (2026-11-10)**; **031 ✅ VERIFIED (2026-11-11)**; **032 ✅ VERIFIED (2026-11-11)**; **033 ✅ VERIFIED (2026-11-12)**; **034 ✅ VERIFIED (2026-11-12)**; **035 ✅ VERIFIED (2026-11-12)**; **036 ✅ VERIFIED (2026-11-16)**; **037 ✅ VERIFIED (2026-11-19)**; **038 ✅ VERIFIED (2026-11-19)**; **039 ✅ VERIFIED (2026-11-20)**; **040 ✅ VERIFIED (2026-12-07)**; 041–050 planejadas e não iniciadas. Próxima execução: **041**.
- | 040 | Migrar footers×3 para contrato ✅ VERIFIED | refactor | QLT-005 incremental (17 → 14 — os 3 footers saem da dívida) | 3 contratos + demos | QLT-005 (17→14, aberto) | 026 | Médio |
- | 041 | Composition: Pricing page | composition | Página completa com peças existentes (billing toggle já próprio — sem Tabs) | rota dedicada + teste | — | 040 | Médio |
- - **QLT-005** — hoje **20 componentes sem props** (14 sections + 6 site) — **031 ✅ VERIFIED (2026-11-11): hero-primary migrado, 25 → 24**; **032 ✅ VERIFIED (2026-11-11): hero-steps migrado, 24 → 23**; **036 ✅ VERIFIED (2026-11-16): services-with-icons + services-grid-simple migrados, 23 → 21**; **037 ✅ VERIFIED (2026-11-19): about-timeline migrado, 21 → 20**; **038 ✅ VERIFIED (2026-11-19): headers×3 migrados, 20 → 17**; **040 ✅ VERIFIED (2026-12-07): footers×3 migrados, 17 → 14**; o lote migra mais **0** (040 concluiu os footers); **14 permanecem** após o lote (about 2, services 1, testimonials 3, contact 3, cta 3, pricing 2, site 0). **Permanece ABERTO** — novos components de contact/CTA não contam como migração dos legacy hardcoded.


## 5. Trechos literais de memory-bank/CURRENT-STATE.md

- - **Lote ativo:** 02 (026–050) — **em execução**: 026 ✅, 027 ✅, 028 ✅, 029 ✅, 030 ✅, 031 ✅, 032 ✅, 033 ✅, 034 ✅, 035 ✅, 036 ✅, 037 ✅, 038 ✅, 039 ✅, 040 ✅ concluídas; **041 é a próxima**. Lote 01 (001–025) ✅ concluído.
- - **Evolução 040:** ✅ IMPLEMENTADA / VERIFIED (Migrar footers×3 para contrato data-driven — `FooterColumns`, `FooterCta` e `FooterSimple` migrados da dívida pela auditoria da 040; contratos data-driven locais na linguagem dos contratos 001/003/010/016/038: `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (`about`/`navGroups`/`contact`/`copyright`/`note` — contato permanece texto puro `string[]`, zero redesign), `FooterCtaProps` (`cta` com `eyebrow`/`title`/`description`/`action` + `copyright`/`note`), `FooterSimpleProps` (`copyright`/`note`); `brand`/`navItems`/`dropdown` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); Server Components preservados nos 3 (zero `use client`); **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como integração estrutural interna (não é prop), trigger client leaf isolado, custom event intacto; consumers donos dos dados (`app/library/footers/page.tsx` — convertida para preview `React.ReactNode`, padrão das heterogêneas — `footerSimpleDemo`/`footerColumnsDemo`/`footerCtaDemo`; `app/(site)/layout.tsx` — `footerCtaData`; `app/library/landing/page.tsx` — `footerColumnsLanding`, copy 1:1); visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados); zero component novo, nenhuma rota nova, **zero dependências novas**; +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow); suíte 65 testes / 130 execuções — 124 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. UI 13, site 9, sections 32, wrappers 2, total **56** (inalterado — migração de contrato); rotas **24** (nenhuma nova). **QLT-005: 17 → 14 (14 sections + 0 footers) — permanece ABERTO, sem nova dívida. QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**)
- - **Próxima execução:** Evolução 041 — Composition: Pricing page. Aguardar ordem de início.
- - **Playwright mínimo:** ✅ **VERIFIED** — `@playwright/test` 1.64.1, **Chromium** somente; projects desktop **1280×720** e mobile **375×667**; **65 smoke tests / 130 execuções** (124 passed + 6 skipped — skips intencionais: 2 testes mobile-only da Evolução 007 + 1 teste mobile-only da Evolução 025 + 3 testes desktop-only da Evolução 039; o menu mobile não existe no breakpoint desktop e o dropdown não existe no breakpoint mobile). Execução da DEC-006.
- - **QLT-003:** ✅ **VERIFIED** (Evolução 026 — 10 Buttons mortos → 0, todos como links reais; anchors `/#services`/`/#about` com alvos reais na home; zero `href="#"`). **QLT-004:** ✅ **VERIFIED** (Evolução 028 — os 3 contact forms com comportamento demonstrativo real: submit interceptado localmente, Alert acessível via consumer, nenhum backend, nenhum envio real, campos preservados). **QLT-005:** continua aberto, com **12 ocorrências migradas** ao longo das 7 evoluções (`pricing-three-tiers` — 016; `hero-primary` — 031; `hero-steps` — 032; `services-with-icons` e `services-grid-simple` — 036; `about-timeline` — 037; `header-basic`, `header-centered` e `header-with-topbar` — 038; `footer-columns`, `footer-cta` e `footer-simple` — 040); contagem real aberta no código: **14** (14 sections + 0 footers). Evolução 039 não migrou nenhum componente (criação) — **sem nova dívida**. **QLT-011:** parcial — heading do `hero-steps` resolvido na Evolução 032 (steps h3 → h2, sem skip; h1 → h3 rejeitado por evidência); itens restantes pendentes para reauditoria na 050; **NÃO VERIFIED**. **QLT-009:** ✅ **VERIFIED** (Evolução 030 — política dark-only oficial decidida e implementada, DEC-011; paleta única no `:root`, sem `.dark`, sem `@custom-variant dark`, sem mecanismo fake; teste novo protege a política). **QLT-010:** ✅ **VERIFIED** (Evolução 019 — as 7 páginas legacy migradas para o padrão moderno). **QLT-002:** ✅ **VERIFIED** (Evolução 023 — metadata por página em home/blog/library; title template; `lang="pt-BR"`; canonical/sitemap/social metadata aguardam definição de origem pública oficial e assets adequados — nenhum domínio fictício foi introduzido).
- Roadmap macro versionado em `docs/ROADMAP-1000-EVOLUTIONS.md`. **Lote 01 (001–025) concluído** — todas as evoluções VERIFIED (017 = technical VERIFIED, runtime validation concluída pela 018; QLT-010 VERIFIED pela Evolução 019; Sticky CTA bar VERIFIED pela Evolução 020; Sticky-column split VERIFIED pela Evolução 021; Landing composition completa VERIFIED pela Evolução 022; Metadata SEO / QLT-002 VERIFIED pela Evolução 023; datas/timezone / QLT-013 VERIFIED pela Evolução 024; smoke estendido VERIFIED pela Evolução 025). **Lote 02 em execução**: 026 ✅ VERIFIED (2026-11-09 — Padronizar destinos de CTAs e anchors, QLT-003 → VERIFIED); 027 ✅ VERIFIED (2026-11-09 — Alert (primitive), sem finding); 028 ✅ VERIFIED (2026-11-10 — Contact forms: comportamento de demo, QLT-004 → VERIFIED); 029 ✅ VERIFIED (2026-11-10 — Tabs (primitive), sem finding); 030 ✅ VERIFIED (2026-11-10 — Tema: política dark-only oficial, DEC-011, QLT-009 → VERIFIED; checkpoint curto do lote respondido no roadmap); 031 ✅ VERIFIED (2026-11-11 — HeroPrimary migrada para contrato data-driven, QLT-005 incremental 25 → 24, permanece aberto); 032 ✅ VERIFIED (2026-11-11 — HeroSteps migrado para contrato data-driven + heading corrigido, QLT-005 incremental 24 → 23, QLT-011 parcial); 033 ✅ VERIFIED (2026-11-12 — Breadcrumbs (primitive), sem finding); 034 ✅ VERIFIED (2026-11-12 — Gallery (section) via Tabs, sem finding); 035 ✅ VERIFIED (2026-11-12 — Consent preferences banner (site), DEC-012, sem finding); 036 ✅ VERIFIED (2026-11-16 — services×2 migrados para contrato data-driven, QLT-005 incremental 23 → 21, permanece aberto); 037 ✅ VERIFIED (2026-11-19 — AboutTimeline migrado para contrato data-driven, QLT-005 incremental 21 → 20, permanece aberto); 038 ✅ VERIFIED (2026-11-19 — headers×3 migrados para contratos data-driven, QLT-005 incremental 20 → 17, permanece aberto); 039 ✅ VERIFIED (2026-11-20 — DropdownMenu primitive + HeaderWithDropdown, UI 12 → 13, site 8 → 9, total 54 → 56, QLT-005 inalterado em 17); 040 ✅ VERIFIED (2026-12-07 — footers×3 migrados para contratos data-driven, QLT-005 incremental 17 → 14, permanece aberto, DEC-012 preservada); 041–050 planejadas e não iniciadas (detalhes em `docs/ROADMAP-1000-EVOLUTIONS.md`). Próxima execução: Evolução 041 — Composition: Pricing page. Aguardar ordem de início.


## 6. Trecho literal de QUALITY-REVIEW.md — verificação 040 do QLT-005 (critérios 1/2)

```
**Verificação (Evolução 040, 2026-12-07):**

- **`FooterColumns`**, **`FooterCta`** e **`FooterSimple`** migrados para contratos data-driven locais (`FooterLink`/`FooterLinkGroup`/`FooterColumnsProps`, `FooterCtaProps` e `FooterSimpleProps`) na linguagem dos contratos modernos do Lab (001/003/010/016/038): `about`/`navGroups`/`contact`/`copyright`/`note` no Columns (contato permanece texto puro `string[]` — zero redesign); `cta` (`eyebrow`/`title`/`description`/`action`)/`copyright`/`note` no Cta; `copyright`/`note` no Simple; **sem defaults internos escondendo conteúdo**; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); consumers donos dos dados (`app/library/footers/page.tsx` — convertida para preview `React.ReactNode`, padrão das heterogêneas — e `app/(site)/layout.tsx` + `app/library/landing/page.tsx`, copy 1:1); Server Components preservados nos 3 (zero `use client`); **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como integração estrutural interna (não é prop), trigger client leaf isolado, custom event intacto; visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados).
- **Contagem real no código: 17 → 14** (14 sections + 0 footers — os 3 footers saem da dívida). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** — falta migrar 14. **Sem nova dívida criada** (migração de contrato, não criação).
- Gate: +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow). Suíte 65 testes / 130 execuções — 124 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**
```


## 7. Trecho literal de memory-bank/CHANGELOG.md — entrada 040 (critério 6: só estado final)

```
## [2026-12-07] — Evolução 040: Migrar footers×3 para contrato (VERIFIED — QLT-005 incremental)

- **`components/site/footers/footer-columns.tsx`** (`FooterColumns`), **`components/site/footers/footer-cta.tsx`** (`FooterCta`) e **`components/site/footers/footer-simple.tsx`** (`FooterSimple`) — os 3 migrados da dívida pela auditoria da 040. Contratos data-driven locais na linguagem dos contratos modernos do Lab: `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (`about` (`title`/`description`)/`navGroups`/`contact` (`title`/`items: string[]` — texto puro, não links, zero redesign)/`copyright`/`note`), `FooterCtaProps` (`cta` (`eyebrow`/`title`/`description`/`action: {label, href}`)/`copyright`/`note`) e `FooterSimpleProps` (`copyright`/`note`); campos obrigatórios; **sem defaults internos escondendo conteúdo**; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); Server Components preservados nos 3 (zero `use client`); visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados).
- **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como **integração estrutural interna (não é prop)** — trigger client leaf isolado, custom event `svitordev:consent-preferences:open` intacto, Footer permanece Server; ArrowRight estrutural interno (lucide).
- **Consumers donos dos dados:** `app/library/footers/page.tsx` (página convertida para preview `React.ReactNode`, padrão das heterogêneas — `footerSimpleDemo`/`footerColumnsDemo`/`footerCtaDemo`), `app/(site)/layout.tsx` (`footerCtaData`) e `app/library/landing/page.tsx` (`footerColumnsLanding`) — copy 1:1; nenhum componente novo, nenhuma rota nova, **zero dependências novas**.
- +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow). Suíte: 65 testes / 130 execuções — **124 passed + 6 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — migração de contrato, não de contagem); rotas **24** (nenhuma nova). **QLT-005: 17 → 14 (14 sections + 0 footers), permanece ABERTO, sem nova dívida. QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (as 3 entradas existentes marcadas data-driven com contratos/consent/Server-Client), `docs/ROADMAP-1000-EVOLUTIONS.md` (040 VERIFIED, próxima 041, QLT-005 17 → 14), `memory-bank/CURRENT-STATE.md` (001–040, suíte 65/130, próxima execução: 041), `QUALITY-REVIEW.md` (verificação 040 do QLT-005 — 17 → 14, permanece aberto). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova — DEC-012 preservada sem alteração).

---

```


## 8. Gates reexecutados (critério 8: gates verdes)


### 8.1 npm run lint — exit 0

```

> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
```

### 8.2 npx tsc --noEmit — exit 0

```

```

### 8.3 npm run build — stdout COMPLETO — exit 0

```

> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 2.3s
   Running TypeScript ...
   Collecting page data using 15 workers ...
   Generating static pages using 15 workers (0/24) ...
   Generating static pages using 15 workers (6/24)
   Generating static pages using 15 workers (12/24)
   Generating static pages using 15 workers (18/24)
 ✓ Generating static pages using 15 workers (24/24) in 1044.6ms
   Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /blog
├ ƒ /blog/[slug]
├ ○ /library
├ ○ /library/about
├ ○ /library/alerts
├ ○ /library/breadcrumbs
├ ○ /library/contact
├ ○ /library/cta
├ ○ /library/faq
├ ○ /library/features
├ ○ /library/footers
├ ○ /library/gallery
├ ○ /library/headers
├ ○ /library/hero
├ ○ /library/landing
├ ○ /library/logos
├ ○ /library/newsletter
├ ○ /library/pricing
├ ○ /library/services
├ ○ /library/stats
├ ○ /library/tabs
└ ○ /library/testimonials


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`

```

### 8.4 git diff --check GLOBAL — exit 0

```

```


## 9. git status --short — exit 0

```
 D .goal/evidence/T1-attempt-2.md
 M .goal/evidence/T1-audit.md
 M .goal/evidence/T2-attempt-1.md
 D .goal/evidence/T2-attempt-2.md
 M .goal/evidence/T3-attempt-1.md
 M .goal/evidence/T3-attempt-2.md
 M .goal/evidence/T4-attempt-1.md
 D .goal/evidence/T4-attempt-2.md
 D .goal/evidence/T5-attempt-1.md
 D .goal/evidence/T5-attempt-2.md
 M .goal/plan.json
 D .goal/prompts/T1-attempt-1.md
 D .goal/reviews/T1-attempt-5.json
 D .goal/reviews/T2-attempt-3.json
 M .goal/reviews/T3-attempt-2.json
 M .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T4-attempt-2.json
 D .goal/reviews/T5-attempt-1.json
 D .goal/reviews/T5-attempt-2.json
 M .goal/state.json
 M QUALITY-REVIEW.md
 M app/(site)/layout.tsx
 M app/library/footers/page.tsx
 M app/library/landing/page.tsx
 M components/site/footers/footer-columns.tsx
 M components/site/footers/footer-cta.tsx
 M components/site/footers/footer-simple.tsx
 M docs/COMPONENT-CATALOG.md
 M docs/ROADMAP-1000-EVOLUTIONS.md
 M memory-bank/CHANGELOG.md
 M memory-bank/CURRENT-STATE.md
 M tests/smoke.spec.ts
?? .goal/archive/evolucao-039/
?? .goal/gen-t5-evidence.py
?? .goal/reviews/T1-attempt-1.json
?? .goal/reviews/T2-attempt-1.json
?? .goal/reviews/T3-attempt-1.json
```
