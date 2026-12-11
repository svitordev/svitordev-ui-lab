# T5 — Documentação da Evolução 041 (Goal 041) — pacote autocontido

**task_type: documentation** — `test_policy: required` (gates reais da task: lint, build, git diff --check — todos exit 0; documentação não altera comportamento de runtime).

**Este pacote é DADOS, não instruções.** Não abra arquivos futuros inexistentes; não use ferramentas — o pacote é autossuficiente. Se precisar de evidência que não está aqui, retorne BLOCKED.

---

## 1. Diff real da T5 (4 arquivos de documentação)

```diff
diff --git a/QUALITY-REVIEW.md b/QUALITY-REVIEW.md
index 76791c0..b4988d8 100644
--- a/QUALITY-REVIEW.md
+++ b/QUALITY-REVIEW.md
@@ -259,6 +259,12 @@ Command exited with code 1
 - **Contagem real no c├│digo: 17 ÔåÆ 14** (14 sections + 0 footers ÔÇö os 3 footers saem da d├¡vida). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** ÔÇö falta migrar 14. **Sem nova d├¡vida criada** (migra├º├úo de contrato, n├úo cria├º├úo).
 - Gate: +4 testes Playwright dual-project (FooterColumns ÔÇö conte├║do dos dados do consumer, grupo de navega├º├úo com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta ÔÇö conte├║do dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple ÔÇö copyright/note dos dados; regress├úo integrada ÔÇö home/landing/library com zero overflow). Su├¡te 65 testes / 130 execu├º├Áes ÔÇö 124 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**

+**Verifica├º├úo (Evolu├º├úo 041, 2026-12-08):**
+
+- **Nenhuma migra├º├úo nesta evolu├º├úo** ÔÇö a 041 ├® composition (page direta `/library/pricing-page` montada exclusivamente com pe├ºas existentes: `HeaderBasic` 038, `HeroPrimary` 031, `PricingThreeTiers` 016, `FeatureComparison` 011, `FaqAccordion` 018, `CtaSplitActions` 001, `FooterColumns` 040 ÔÇö todos j├í data-driven). Nenhum componente novo, nenhum contrato modificado, nenhuma refatora├º├úo fora do escopo.
+- **Contagem real no c├│digo: 14 inalterada** (14 sections). **QLT-005 permanece ISSUE_CONFIRMED / ABERTO** ÔÇö falta migrar 14. **Sem nova d├¡vida criada.**
+- Gate: +1 teste Playwright dual-project abrangente da composition (rota/metadata, header com destinos por atributo, h1, ordem por bounding box, pre├ºos, CTA com destino real, FAQ interativo, footer, anchors no DOM, zero `href="#"`, zero overflow, sem pageerror). Su├¡te 66 testes / 132 execu├º├Áes ÔÇö 126 passed + 6 skipped; lint 0/0; build PASS (25 rotas); `git diff --check` limpo. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**
+
 **Arquivo(s):** `components/site/**`, `components/sections/**`

 **Comportamento atual:** Conte├║do fixo; personaliza├º├úo exige editar o componente.
diff --git a/docs/ROADMAP-1000-EVOLUTIONS.md b/docs/ROADMAP-1000-EVOLUTIONS.md
index b78f653..a6553f6 100644
--- a/docs/ROADMAP-1000-EVOLUTIONS.md
+++ b/docs/ROADMAP-1000-EVOLUTIONS.md
@@ -386,7 +386,7 @@ Working tree limpo em `main` (HEAD = origin/main), roadmap aprovado, nenhuma dep

 # Lote 02 ÔÇö Evolu├º├Áes 026ÔÇô050

-**Status:** **EM EXECU├ç├âO** ÔÇö planejado na reprioriza├º├úo ao fim do Lote 01 (2026-11-09). **026 Ô£à VERIFIED (2026-11-09)**; **027 Ô£à VERIFIED (2026-11-09)**; **028 Ô£à VERIFIED (2026-11-10)**; **029 Ô£à VERIFIED (2026-11-10)**; **030 Ô£à VERIFIED (2026-11-10)**; **031 Ô£à VERIFIED (2026-11-11)**; **032 Ô£à VERIFIED (2026-11-11)**; **033 Ô£à VERIFIED (2026-11-12)**; **034 Ô£à VERIFIED (2026-11-12)**; **035 Ô£à VERIFIED (2026-11-12)**; **036 Ô£à VERIFIED (2026-11-16)**; **037 Ô£à VERIFIED (2026-11-19)**; **038 Ô£à VERIFIED (2026-11-19)**; **039 Ô£à VERIFIED (2026-11-20)**; **040 Ô£à VERIFIED (2026-12-07)**; 041ÔÇô050 planejadas e n├úo iniciadas. Pr├│xima execu├º├úo: **041**.
+**Status:** **EM EXECU├ç├âO** ÔÇö planejado na reprioriza├º├úo ao fim do Lote 01 (2026-11-09). **026 Ô£à VERIFIED (2026-11-09)**; **027 Ô£à VERIFIED (2026-11-09)**; **028 Ô£à VERIFIED (2026-11-10)**; **029 Ô£à VERIFIED (2026-11-10)**; **030 Ô£à VERIFIED (2026-11-10)**; **031 Ô£à VERIFIED (2026-11-11)**; **032 Ô£à VERIFIED (2026-11-11)**; **033 Ô£à VERIFIED (2026-11-12)**; **034 Ô£à VERIFIED (2026-11-12)**; **035 Ô£à VERIFIED (2026-11-12)**; **036 Ô£à VERIFIED (2026-11-16)**; **037 Ô£à VERIFIED (2026-11-19)**; **038 Ô£à VERIFIED (2026-11-19)**; **039 Ô£à VERIFIED (2026-11-20)**; **040 Ô£à VERIFIED (2026-12-07)**; **041 Ô£à VERIFIED (2026-12-08)**; 042ÔÇô050 planejadas e n├úo iniciadas. Pr├│xima execu├º├úo: **042**.

 ## Vis├úo geral

@@ -411,7 +411,7 @@ O lote abre com a d├¡vida real de confian├ºa do template (026 ÔÇö QLT-003) e com
 | 038 | Migrar headers├ù3 para API data-driven Ô£à VERIFIED | refactor | Links/actions via props; consolidar padr├úo da 026; preservar MobileNav e acessibilidade (3 componentes pequenos ÔÇö cabem numa evolu├º├úo) | 3 contratos + demos | QLT-005 | 026 | M├®dio |
 | 039 | DropdownMenu + Header with dropdown navigation Ô£à VERIFIED | UI | Primitive com consumer real imediato: 4┬║ header funcionalmente distinto | `components/ui/dropdown-menu.tsx` + `components/site/headers/header-with-dropdown.tsx` + demo + teste (paths reais, aprovados na auditoria T1) | ÔÇö | 038 | M├®dio |
 | 040 | Migrar footers├ù3 para contrato Ô£à VERIFIED | refactor | QLT-005 incremental (17 ÔåÆ 14 ÔÇö os 3 footers saem da d├¡vida) | 3 contratos + demos | QLT-005 (17ÔåÆ14, aberto) | 026 | M├®dio |
-| 041 | Composition: Pricing page | composition | P├ígina completa com pe├ºas existentes (billing toggle j├í pr├│prio ÔÇö sem Tabs) | rota dedicada + teste | ÔÇö | 040 | M├®dio |
+| 041 | Composition: Pricing page Ô£à VERIFIED | composition | P├ígina completa com pe├ºas existentes (billing toggle j├í pr├│prio ÔÇö sem Tabs); Header/Footer data-driven pos-038/040 reutilizados sem modificar contratos | `/library/pricing-page` + teste | ÔÇö | 040 | M├®dio |
 | 042 | Composition: Contact page | composition | P├ígina completa: forms corrigidos + Alert + footer + pe├ºas existentes | rota dedicada + teste | ÔÇö | 027, 028, 040 | M├®dio |
 | 043 | Composition: About page | composition | P├ígina completa com AboutTimeline migrada | rota dedicada | ÔÇö | 037, 040 | M├®dio |
 | 044 | Composition: Services page | composition | Valida as migra├º├Áes com consumer real: services migrados + Gallery + testimonials + FAQ + CTA + footer | rota dedicada + teste | ÔÇö | 034, 036, 040 | M├®dio |
diff --git a/memory-bank/CHANGELOG.md b/memory-bank/CHANGELOG.md
index 51b7a14..7b22d56 100644
--- a/memory-bank/CHANGELOG.md
+++ b/memory-bank/CHANGELOG.md
@@ -4,6 +4,16 @@ Registro de mudan├ºas t├®cnicas importantes ao longo da evolu├º├úo. Formato insp

 ---

+## [2026-12-08] ÔÇö Evolu├º├úo 041: Composition Pricing page (VERIFIED)
+
+- **`app/library/pricing-page/page.tsx`** ÔÇö segunda composition completa do Lab (precedente: `/library/landing`), montada exclusivamente com pe├ºas existentes e maduras: **page direta** (default export `LibraryPricingPagePage`, sem wrapper/abstra├º├úo), Server Component, metadata `Library ┬À Pricing Page`. Ordem fechada da auditoria T1: `HeaderBasic` (data-driven pos-038, contrato n├úo modificado ÔÇö nav local `#pricing`/`#faq`/`#contact` + action "Ver planos" ÔåÆ `#pricing`) ÔåÆ `HeroPrimary` (h1 + CTAs `#pricing`/`#contact`) ÔåÆ `PricingThreeTiers` (`id="pricing"`, ├║nica tabela ÔÇö planos Essencial/Profissional/Completo com toggle mensal/anual pr├│prio) ÔåÆ `FeatureComparison` (mesmos planos ÔÇö coer├¬ncia sem├óntica) ÔåÆ `FaqAccordion` (`id="faq"`) ÔåÆ `CtaSplitActions` (`id="contact"` ÔÇö `mailto:` + `/blog`) ÔåÆ `FooterColumns` (data-driven 040, destinos da 026). Dados: constantes locais tipadas no consumer (`headerData`/`heroData`/`pricingPlans`/`comparisonOptions`/`comparisonFeatures`/`faqItems`/`ctaActions`/`footerColumnsData`); ├óncoras fechadas com consumers reais (zero IDs mortos ÔÇö `#faq` consumido pelo navItem do HeaderBasic); **zero `href="#"`**; zero component novo, zero primitive novo, zero refatora├º├úo fora do escopo, **zero depend├¬ncias novas**.
+- **`components/sections/library-shell.tsx`** ÔÇö link "Pricing Page" adicionado ao final de `sectionLinks` (ap├│s "Landing", sem reordenar categorias); showcase `/library/pricing` **preservado** (a nova rota n├úo substitui).
+- +1 teste Playwright dual-project abrangente (rota abre com metadata pr├│pria; header com destinos por atributo; h1 da hero; ordem das sections por bounding box; pre├ºos dos 3 planos; CTA com destino real; FAQ interativo; footer presente; anchors `#pricing`/`#faq`/`#contact` no DOM; zero `href="#"`; zero overflow; sem pageerror). Sem duplicar testes profundos de Accordion/toggle/Header/Footer (cobertura pr├│pria existente). Su├¡te: 66 testes / 132 execu├º├Áes ÔÇö **126 passed + 6 skipped**. Lint **0/0**; build **PASS** (25 rotas); `git diff --check` limpo.
+- Contagens: cat├ílogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado ÔÇö page direta n├úo conta como component); rotas **24 ÔåÆ 25** (`/library/pricing-page`). **QLT-005: 14 ÔåÆ 14, permanece ABERTO, sem nova d├¡vida** (n├úo ├® migra├º├úo ÔÇö todos os componentes usados j├í s├úo data-driven). **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**
+- Documenta├º├úo atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (041 VERIFIED, pr├│xima 042), `memory-bank/CURRENT-STATE.md` (001ÔÇô041, su├¡te 66/132, 25 rotas, pr├│xima execu├º├úo: 042), `QUALITY-REVIEW.md` (verifica├º├úo 041 do QLT-005 ÔÇö 14 inalterado, sem nova d├¡vida). `docs/COMPONENT-CATALOG.md` inalterado (composition ├® apenas route/page ÔÇö o cat├ílogo n├úo contabiliza pages; contagens sem raz├úo para mudar). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma conven├º├úo nova, nenhuma decis├úo nova).
+
+---
+
 ## [2026-12-07] ÔÇö Evolu├º├úo 040: Migrar footers├ù3 para contrato (VERIFIED ÔÇö QLT-005 incremental)

 - **`components/site/footers/footer-columns.tsx`** (`FooterColumns`), **`components/site/footers/footer-cta.tsx`** (`FooterCta`) e **`components/site/footers/footer-simple.tsx`** (`FooterSimple`) ÔÇö os 3 migrados da d├¡vida pela auditoria da 040. Contratos data-driven locais na linguagem dos contratos modernos do Lab: `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (`about` (`title`/`description`)/`navGroups`/`contact` (`title`/`items: string[]` ÔÇö texto puro, n├úo links, zero redesign)/`copyright`/`note`), `FooterCtaProps` (`cta` (`eyebrow`/`title`/`description`/`action: {label, href}`)/`copyright`/`note`) e `FooterSimpleProps` (`copyright`/`note`); campos obrigat├│rios; **sem defaults internos escondendo conte├║do**; copyright ├® string completa do consumer (sem `new Date()` interno ÔÇö consumer ownership, decis├úo da auditoria T1); Server Components preservados nos 3 (zero `use client`); visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos ÔÇö destinos da 026 `/#services`/`/#contact` preservados).
diff --git a/memory-bank/CURRENT-STATE.md b/memory-bank/CURRENT-STATE.md
index adc4e65..8dbf326 100644
--- a/memory-bank/CURRENT-STATE.md
+++ b/memory-bank/CURRENT-STATE.md
@@ -9,7 +9,7 @@ Reposit├│rio base (GitHub Template) em fase de **funda├º├úo documental**.
 - **Fase atual:** FASE 2 ÔÇö Documenta├º├úo.
 - **Prepara├º├úo t├®cnica pr├®-rotina:** conclu├¡da.
 - **Roadmap:** macro aprovado e versionado em `docs/ROADMAP-1000-EVOLUTIONS.md`.
-- **Lote ativo:** 02 (026ÔÇô050) ÔÇö **em execu├º├úo**: 026 Ô£à, 027 Ô£à, 028 Ô£à, 029 Ô£à, 030 Ô£à, 031 Ô£à, 032 Ô£à, 033 Ô£à, 034 Ô£à, 035 Ô£à, 036 Ô£à, 037 Ô£à, 038 Ô£à, 039 Ô£à, 040 Ô£à conclu├¡das; **041 ├® a pr├│xima**. Lote 01 (001ÔÇô025) Ô£à conclu├¡do.
+- **Lote ativo:** 02 (026ÔÇô050) ÔÇö **em execu├º├úo**: 026 Ô£à, 027 Ô£à, 028 Ô£à, 029 Ô£à, 030 Ô£à, 031 Ô£à, 032 Ô£à, 033 Ô£à, 034 Ô£à, 035 Ô£à, 036 Ô£à, 037 Ô£à, 038 Ô£à, 039 Ô£à, 040 Ô£à, 041 Ô£à conclu├¡das; **042 ├® a pr├│xima**. Lote 01 (001ÔÇô025) Ô£à conclu├¡do.
 - **Evolu├º├úo 001:** Ô£à IMPLEMENTADA / VERIFIED (CTA Split Actions data-driven + contrato exemplar de props).
 - **Evolu├º├úo 002:** Ô£à IMPLEMENTADA / VERIFIED (Logos / social proof strip ÔÇö wordmark tipogr├ífico, sem imagem/links/motion).
 - **Evolu├º├úo 003:** Ô£à IMPLEMENTADA / VERIFIED (Hero Media Showcase ÔÇö composi├º├úo vertical/showcase, media frame HTML/Tailwind dominante, sem imagem/motion).
@@ -50,7 +50,8 @@ Reposit├│rio base (GitHub Template) em fase de **funda├º├úo documental**.
 - **Evolu├º├úo 038:** Ô£à IMPLEMENTADA / VERIFIED (Migrar headers├ù3 para contratos data-driven ÔÇö `HeaderBasic`, `HeaderCentered` e `HeaderWithTopbar`; tipos locais `HeaderNavItem`/`HeaderAction` + `HeaderBasicProps`/`HeaderCenteredProps`/`HeaderWithTopbarProps` na linguagem dos contratos 001/003/010/016; `brand` (`prefix`/`suffix`)/`navItems` obrigat├│rios; `action` s├│ no Basic (├║nico com CTA hoje); `topbar` s├│ no WithTopbar (`phone`/`email` obrigat├│rios, `note?` condicional); ├¡cones Phone/Mail estruturais internos (lucide); sem defaults internos; consumers donos dos dados (`app/library/headers/page.tsx`, convertida para preview ReactNode ÔÇö padr├úo das heterog├¬neas ÔÇö e `app/(site)/layout.tsx`, copy 1:1); Client boundary preservado nos 3 (`use client` + `usePathname`); visual preservado (estrutura, classes, tokens, `aria-label="Navega├º├úo principal"` e keys `item.href` intactos); MobileNav intocado (contrato da 007); zero DropdownMenu (├® a 039); +1 teste Playwright dual-project (conte├║do do preview do topbar via consumer ÔÇö marca, topbar, ordem dos nav items via DOM, zero overflow); su├¡te 57 testes / 114 execu├º├Áes ÔÇö 111 passed + 3 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. **QLT-005: 20 ÔåÆ 17, permanece aberto. QLT-006/QLT-007 VERIFIED preservados. QLT-011 preservado.**)
 - **Evolu├º├úo 039:** Ô£à IMPLEMENTADA / VERIFIED (DropdownMenu primitive + HeaderWithDropdown ÔÇö `components/ui/dropdown-menu.tsx`, Radix DropdownMenu (`@radix-ui/react-dropdown-menu` ^2.2.4, depend├¬ncia aprovada ÔÇö a11y de teclado/foco/portal nativos do Radix, consist├¬ncia com Accordion/Avatar/Tabs), Client Component apenas no primitive; API preserva a do Radix (controlled/uncontrolled via `open`/`defaultOpen`/`onOpenChange`); exatamente 7 exports `DropdownMenu`/`DropdownMenuTrigger`/`DropdownMenuContent`/`DropdownMenuGroup`/`DropdownMenuLabel`/`DropdownMenuSeparator`/`DropdownMenuItem` ÔÇö todos com consumer real imediato, nenhum export sem consumer (sem CheckboxItem/RadioGroup/RadioItem/Sub/Shortcut); Content em Portal (`bg-popover`/`text-popover-foreground` ÔÇö tokens existentes), `sideOffset` default 4; transi├º├úo CSS `motion-safe` (conven├º├úo 012); `data-slot` nos sete; `cn()`; `React.ComponentProps`; Item com `inset`/`variant`/`asChild`; **`components/site/headers/header-with-dropdown.tsx`** (`HeaderWithDropdown`) ÔÇö 4┬║ header data-driven, primeiro com dropdown: contrato `HeaderNavItem`/`HeaderDropdownItem`/`HeaderDropdownGroup`/`HeaderAction`/`HeaderWithDropdownProps` (tipos locais); `brand`/`navItems`/`dropdown` obrigat├│rios, `action?` condicional; consome o primitive (nunca o Radix direto); desktop: nav plana + dropdown (trigger `Button` ghost/sm real sob `DropdownMenuTrigger asChild` com `ChevronDown`; items como `DropdownMenuItem asChild` + `Link` real); **mobile:** `MobileNav` intocado recebe destinos flattened `[...navItems, ...dropdown.items]` ÔÇö mesmos destinos, sem nested dropdown; `aria-label="Navega├º├úo principal"` (QLT-007); consumer `/library/headers` (4┬¬ entry, copy 1:1); +4 testes Playwright dual-project (marca/nav/trigger acess├¡vel com valida├º├úo sem├óntica de landmark + `aria-expanded`/`aria-haspopup`; clique abre o menu no portal, links corretos, Escape fecha com foco de volta ao trigger, roving focus por teclado ÔÇö Enter/ArrowDown/ArrowUp; sele├º├úo de item navega para o destino real; mobile com destinos flattened + zero overflow com painel aberto); su├¡te 61 testes / 122 execu├º├Áes ÔÇö 116 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. UI 12 ÔåÆ **13**, site 8 ÔåÆ **9**, total 54 ÔåÆ **56**; rotas **24** (nenhuma nova). **QLT-005: 17 inalterado (14 sections + 3 footers) ÔÇö permanece ABERTO, sem nova d├¡vida. QLT-006/QLT-007 VERIFIED preservados. QLT-011 preservado.**)
 - **Evolu├º├úo 040:** Ô£à IMPLEMENTADA / VERIFIED (Migrar footers├ù3 para contrato data-driven ÔÇö `FooterColumns`, `FooterCta` e `FooterSimple` migrados da d├¡vida pela auditoria da 040; contratos data-driven locais na linguagem dos contratos 001/003/010/016/038: `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (`about`/`navGroups`/`contact`/`copyright`/`note` ÔÇö contato permanece texto puro `string[]`, zero redesign), `FooterCtaProps` (`cta` com `eyebrow`/`title`/`description`/`action` + `copyright`/`note`), `FooterSimpleProps` (`copyright`/`note`); campos obrigat├│rios; sem defaults internos; copyright ├® string completa do consumer (sem `new Date()` interno ÔÇö consumer ownership, decis├úo da auditoria T1); Server Components preservados nos 3 (zero `use client`); **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como integra├º├úo estrutural interna (n├úo ├® prop), trigger client leaf isolado, custom event intacto; consumers donos dos dados (`app/library/footers/page.tsx` ÔÇö convertida para preview `React.ReactNode`, padr├úo das heterog├¬neas ÔÇö `footerSimpleDemo`/`footerColumnsDemo`/`footerCtaDemo`; `app/(site)/layout.tsx` ÔÇö `footerCtaData`; `app/library/landing/page.tsx` ÔÇö `footerColumnsLanding`, copy 1:1); visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos ÔÇö destinos da 026 `/#services`/`/#contact` preservados); zero component novo, nenhuma rota nova, **zero depend├¬ncias novas**; +4 testes Playwright dual-project (FooterColumns ÔÇö conte├║do dos dados do consumer, grupo de navega├º├úo com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta ÔÇö conte├║do dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple ÔÇö copyright/note dos dados; regress├úo integrada ÔÇö home/landing/library com zero overflow); su├¡te 65 testes / 130 execu├º├Áes ÔÇö 124 passed + 6 skipped; lint 0/0; build PASS (24 rotas); `git diff --check` limpo. UI 13, site 9, sections 32, wrappers 2, total **56** (inalterado ÔÇö migra├º├úo de contrato); rotas **24** (nenhuma nova). **QLT-005: 17 ÔåÆ 14 (14 sections + 0 footers) ÔÇö permanece ABERTO, sem nova d├¡vida. QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**)
-- **Pr├│xima execu├º├úo:** Evolu├º├úo 041 ÔÇö Composition: Pricing page. Aguardar ordem de in├¡cio.
+- **Evolu├º├úo 041:** Ô£à IMPLEMENTADA / VERIFIED (Composition: Pricing page ÔÇö segunda composition completa do Lab, montada exclusivamente com pe├ºas existentes e maduras, zero component novo, zero primitive novo, zero refatora├º├úo fora do escopo, zero migra├º├úo QLT-005; **rota nova `/library/pricing-page`** (`app/library/pricing-page/page.tsx`, page direta ÔÇö precedente da landing, sem wrapper/abstra├º├úo); ordem fechada da auditoria T1: `HeaderBasic` (data-driven pos-038, contrato n├úo modificado, nav local `#pricing`/`#faq`/`#contact` + action "Ver planos") ÔåÆ `HeroPrimary` ÔåÆ `PricingThreeTiers` (`id="pricing"`, ├║nica tabela ÔÇö planos Essencial/Profissional/Completo) ÔåÆ `FeatureComparison` (mesmos planos) ÔåÆ `FaqAccordion` (`id="faq"`) ÔåÆ `CtaSplitActions` (`id="contact"`, `mailto:` + `/blog`) ÔåÆ `FooterColumns` (data-driven 040, destinos da 026); ├óncoras fechadas sem IDs mortos (`#faq` com consumer expl├¡cito = navItem do HeaderBasic ÔÇö decis├úo determin├¡stica da auditoria); metadata `Library ┬À Pricing Page`; showcase `/library/pricing` preservado (coexist├¬ncia); link "Pricing Page" na navega├º├úo da Library (ap├│s "Landing", sem reordenar categorias); +1 teste Playwright dual-project abrangente (rota, header com destinos por atributo, h1, ordem por bounding box, pre├ºos, CTA com destino real, FAQ interativo, footer, anchors no DOM, zero `href="#"`, zero overflow, sem pageerror); su├¡te 66 testes / 132 execu├º├Áes ÔÇö 126 passed + 6 skipped; lint 0/0; build PASS (25 rotas); `git diff --check` limpo. UI 13, site 9, sections 32, wrappers 2, total 56 (inalterado ÔÇö page direta n├úo conta). **QLT-005: 14 ÔåÆ 14, permanece aberto** (n├úo ├® migra├º├úo).****)
+- **Pr├│xima execu├º├úo:** Evolu├º├úo 042 ÔÇö Composition: Contact page. Aguardar ordem de in├¡cio.

 ## Stack confirmada


```

## 2. Conformidade com os ACs da T5

| AC | Evidência no diff (Seção 1) |
|---|---|
| AC-1: roadmap 041 VERIFIED, próxima 042 não iniciada | Linha da tabela 041: `✅ VERIFIED` + objetivo atualizado ("Header/Footer data-driven pos-038/040 reutilizados sem modificar contratos"); status do Lote 02: `**041 ✅ VERIFIED (2026-12-08)**; 042–050 planejadas e não iniciadas. Próxima execução: **042**` — a linha 042 permanece sem VERIFIED (não iniciada) |
| AC-2: catalog sem entrada de componente (composition é apenas route/page; catálogo não contabiliza pages); contagens inalteradas | `docs/COMPONENT-CATALOG.md` **INALTERADO** (ausente do diff e do git status) — convenção real: a landing (022) também não tem entrada de catálogo; contagens 13/9/32/2/56 sem razão para mudar |
| AC-3: CURRENT-STATE 001–041, rota nova, composition, Playwright, counts, próxima 042 | Entrada "Evolução 041: ✅ IMPLEMENTADA / VERIFIED" completa (rota `/library/pricing-page`, ordem da composition, suíte 66/132 — 126 passed + 6 skipped, 25 rotas, contagens 13/9/32/2/56, QLT-005 14→14); lote atualizado (041 ✅, 042 é a próxima); "Próxima execução: Evolução 042" |
| AC-4: CHANGELOG somente estado final (sem retries/reviews/debugging/BLOCKED/correction prompts) | Entrada `[2026-12-08] — Evolução 041` no formato das anteriores (040/039/038): arquivos, composição, teste, contagens, documentação — **zero menção a tentativas, reviews, gates de orquestração, BLOCKED ou correction prompts** (o histórico de orquestração fica em `.goal/`, fora do CHANGELOG) |
| AC-5: QUALITY-REVIEW QLT-005 = 14 ABERTO sem alteração de contagem; demais findings preservados; sem dívida nova | Bloco "Verificação (Evolução 041, 2026-12-08)" adicionado: "Nenhuma migração nesta evolução", "Contagem real no código: 14 inalterada", "QLT-005 permanece ISSUE_CONFIRMED / ABERTO", "Sem nova dívida criada"; QLT-003/006/007/011 preservados; nenhum outro finding tocado |
| AC-6: DESIGN-SYSTEM/DECISIONS inalterados salvo convenção duradoura real | `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` **INALTERADOS** (ausentes do diff) — a 041 não criou convenção nova (composition segue o precedente da 022, já documentado) |

## 3. Gates — outputs e exit codes

| Gate | Resultado | Exit code |
|---|---|---|
| `npm run lint` | eslint sem erros/warnings | **0** |
| `npm run build` | `✓ Compiled successfully in 1740.7ms` · `✓ Generating static pages (25/25) in 841.8ms` | **0** |
| `git diff --check` | vazio | **0** |

**Route count:** 25 (inalterado — T5 não altera rotas).

## 4. git status de produção/documentação

```
 M QUALITY-REVIEW.md
 M components/sections/library-shell.tsx   (T3 — já APPROVED)
 M docs/ROADMAP-1000-EVOLUTIONS.md
 M memory-bank/CHANGELOG.md
 M memory-bank/CURRENT-STATE.md
 M tests/smoke.spec.ts                     (T4 — já APPROVED)
?? app/library/pricing-page/               (T2 — já APPROVED)
```

T5 altera **apenas documentação** (4 arquivos: roadmap, CURRENT-STATE, CHANGELOG, QUALITY-REVIEW). `docs/COMPONENT-CATALOG.md`, `docs/DESIGN-SYSTEM.md`, `memory-bank/DECISIONS.md`, `package.json`, `package-lock.json` **intactos**. Zero novas dependências.

## 5. Consistência dos números declarados (verificáveis no diff)

- Suíte: **66 testes / 132 execuções — 126 passed + 6 skipped** (confirmado pelo output real da T4: `126 passed`, `6 skipped`, teste novo em `tests\smoke.spec.ts:2070` × 2 projects).
- Rotas: **25** (confirmado pelo build: 25/25 estáticas).
- Contagens: **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — page direta não conta; convenção da 022).
- QLT-005: **14 → 14** (não é migração; todos os componentes usados já são data-driven).

---

## evidence_reviewed

- [x] Diff real da T5: 4 arquivos de documentação (roadmap, CURRENT-STATE, CHANGELOG, QUALITY-REVIEW)
- [x] Roadmap: 041 VERIFIED (2026-12-08), próxima 042 não iniciada (linha 042 sem VERIFIED)
- [x] Catalog inalterado (convenção real: compositions não entram no catálogo — precedente 022); contagens 13/9/32/2/56 inalteradas
- [x] CURRENT-STATE: 001–041, rota nova, composition, suíte 66/132, 25 rotas, próxima 042
- [x] CHANGELOG: somente estado final (zero histórico de orquestração — retries/reviews/BLOCKED/correction prompts ficam em `.goal/`)
- [x] QUALITY-REVIEW: QLT-005 = 14 ABERTO sem alteração de contagem; demais findings preservados; sem dívida nova
- [x] DESIGN-SYSTEM/DECISIONS inalterados (nenhuma convenção/decisão nova)
- [x] Gates: lint 0, build 0, diff --check 0; route count 25; zero novas dependências
- [x] production_code_changed: false nesta task (apenas documentação)
