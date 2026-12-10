# CHANGELOG — Svitordev UI Lab

Registro de mudanças técnicas importantes ao longo da evolução. Formato inspirado em Keep a Changelog.

---

## [2026-12-10] — Evolução 045: Blog: article layout (VERIFIED)

- **`app/(site)/blog/[slug]/page.tsx`** — article layout implementado com Breadcrumbs (033) + Avatar (008) consumidos com consumer real: **Breadcrumbs** Home → Blog → BreadcrumbPage(título) com `aria-current="page"` (primeiro consumer real do primitive fora da demo); **semântica de artigo** `<article><header>` com `<time dateTime={post.date}>` (atributo DATE-ONLY bruto, texto via `formatDateOnly` — consistência 024) + h1 único preservado + excerpt renderizado **UMA única vez** (fonte sem `body` — nenhuma seção vazia, nenhum body inventado); **identidade editorial neutra** da marca (Avatar fallback tipográfico "SL" + rótulo institucional visível "Svitordev UI Lab", container `role="group" aria-label="Publicação Svitordev UI Lab"` — sem `AvatarImage` com src inventado, sem alegação de autor pessoal, sem `rel="author"`/`itemProp`/Schema.org — restrição do roadmap: "sem author/schema sem contrato"); **posts relacionados** seção `aria-labelledby="related-posts"` com `h2` "Posts relacionados", cards `article > h3 > Link` reais derivados da fonte existente (`posts.filter(p => p.slug !== post.slug)` — com 2 posts na fonte → exatamente 1 relacionado, escala naturalmente se a fonte crescer); **sem paginação artificial**; Server Component preservado (client boundary apenas dentro do primitive Avatar — importado diretamente, sem wrapper novo); metadata inalterada (já correta — 023); **zero primitive novo, zero section nova, zero refatoração fora do escopo, zero migração QLT-005 (14 permanece), zero novas dependências**.
- **`tests/smoke.spec.ts`** — +1 teste Playwright dual-project "blog article layout: breadcrumbs, artigo, avatar e relacionados" (breadcrumbs com 3 níveis — links Home/Blog visíveis + `BreadcrumbPage` span com `aria-current="page"` e texto do título; semântica `article` + `heading level 1` + `locator('time')`; Avatar fallback "SL" + rótulo "Svitordev UI Lab" visíveis; post relacionado com `heading level 2 name 'Posts relacionados'` + link real ao outro post; zero overflow). Os 3 testes de blog baseline (linhas 12–38) + navegação home→blog (linha 195) continuam passando sem alteração. Suíte: 70 testes / 140 execuções — **134 passed + 6 skipped**. Lint **0/0**; build **PASS** (28 rotas); `git diff --check` limpo.
- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — article layout é evolução do blog existente, não component novo); rotas **28** (inalterado — `/blog/[slug]` já existia). **QLT-005: 14 → 14, permanece ABERTO, sem nova dívida** — a 045 não é migração: Breadcrumbs (033) e Avatar (008) já são primitives maduros; o article layout é composição sem migração de contrato. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**
- Documentação atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (045 VERIFIED, próxima 046), `memory-bank/CURRENT-STATE.md` (001–045, suíte 70/140, 28 rotas, próxima execução: 046), `QUALITY-REVIEW.md` (verificação 045 do QLT-005 — 14 inalterado, sem nova dívida), `docs/COMPONENT-CATALOG.md` (Breadcrumbs: consumer planejado 045 → consumido por `/blog/[slug]`; Avatar: consumer adicional registrado). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova).

---

## [2026-12-10] — Evolução 044: Composition Services page (VERIFIED)

- **`app/library/services-page/page.tsx`** — quinta composition completa do Lab (precedente: `/library/landing`, `/library/pricing-page`, `/library/contact-page` e `/library/about-page`), montada exclusivamente com peças existentes e maduras: **page direta** (default export `LibraryServicesPagePage`, sem wrapper/abstração), Server Component, metadata `Library · Services Page`. Ordem fechada da auditoria T1: `HeaderBasic` (data-driven pos-038, contrato não modificado — nav local `#services` + action "Solicitar orçamento" → `#services`) → `HeroPrimary` (h1 "Soluções completas para o crescimento do seu negócio.") → wrapper `<div id="services">` criado **na page** (decisão fechada na T1: nenhum component Services/Gallery/Testimonials/FAQ renderiza ID nativo — diferente do ContactSplit da 042) envolvendo `ServicesGridSimple` (036 — "Como sua empresa ajuda os clientes") + `ServicesWithIcons` (036 — "Serviços que geram resultado para o seu negócio") → `GalleryTabs` (034 — 3 conjuntos, primeiro consumer real da section) → `TestimonialsRatingCards` (009 — 3 depoimentos: Ana Souza/Consultora/5 com avatar data URL neutro, Ricardo Almeida Albuquerque/Diretor de Operações/4 fallback "RA", Beatriz Lima/5 fallback "BL") → `FaqAccordion` (018 — 5 Q&A) → `CtaSplitActions` (`mailto:contato@suaempresa.com` + `/blog`) → `FooterColumns` (data-driven 040, destinos da 026). Dados: constantes locais tipadas no consumer; âncora local única `#services` com consumers reais (navItem + action do HeaderBasic); **zero `href="#"`**; zero component novo, zero primitive novo, zero refatoração fora do escopo, **zero dependências novas**.
- **`components/sections/library-shell.tsx`** — link "Services Page" adicionado ao final de `sectionLinks` (após "About Page", sem reordenar categorias); showcases `/library/services` e `/library/gallery` **preservados** (as novas rotas não substituem). Link-active usa comparação exata (`pathname === item.href`) — sem colisão de prefixo entre `/library/services` e `/library/services-page` (verificado, sem refactor).
- +1 teste Playwright dual-project abrangente (rota abre com metadata própria; header com destinos por atributo **escopados ao `<header>` da composition** — filtrado por "SuaEmpresa" — pois a shell da Library também renderiza header próprio; shell com "Services Page" + "Services" preservado; h1 da hero; **ordem COMPLETA da composition por coordenadas verticais absolutas** — header/h1/footer da composition filtrados por conteúdo; 6 headings de services (2 por component); transição de tabs do GalleryTabs provada nos dois lados (conteúdo do Conjunto B oculto antes do clique, visível depois; painel anterior oculto); FAQ com `aria-expanded` `false`→`true` + resposta oculta→visível; 3 depoimentos reais com aspas curvas visíveis; `#services` único no DOM; **todas as âncoras `a[href^="#"]` resolvem** (zero IDs mortos); CTA **escopado à section do CtaSplitActions** (`xpath=ancestor::section[1]`) com visibilidade + href exato; footer presente; zero `href="#"`; zero overflow; sem pageerror). Sem duplicar testes profundos de GalleryTabs/FaqAccordion/TestimonialsRatingCards (cobertura própria existente nos showcases). Suíte: 69 testes / 138 execuções — **132 passed + 6 skipped**. Lint **0/0**; build **PASS** (28 rotas); `git diff --check` limpo.
- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — page direta não conta como component); rotas **27 → 28** (`/library/services-page`). **QLT-005: 14 → 14, permanece ABERTO, sem nova dívida** — a 044 é composition sem migração: `HeaderBasic` (038), `HeroPrimary` (031), `ServicesGridSimple`/`ServicesWithIcons` (036), `GalleryTabs` (034), `TestimonialsRatingCards` (009), `FaqAccordion` (018), `CtaSplitActions` (001) e `FooterColumns` (040) já são data-driven. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**
- Documentação atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (044 VERIFIED, próxima 045), `memory-bank/CURRENT-STATE.md` (001–044, suíte 69/138, 28 rotas, próxima execução: 045), `QUALITY-REVIEW.md` (verificação 044 do QLT-005 — 14 inalterado, sem nova dívida), `docs/COMPONENT-CATALOG.md` (GalleryTabs: consumer planejado 044 → consumido por `/library/services-page`). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova).

---

## [2026-12-09] — Evolução 043: Composition About page (VERIFIED)

- **`app/library/about-page/page.tsx`** — quarta composition completa do Lab (precedente: `/library/landing`, `/library/pricing-page` e `/library/contact-page`), montada exclusivamente com peças existentes e maduras: **page direta** (default export `LibraryAboutPagePage`, sem wrapper/abstração), Server Component, metadata `Library · About Page`. Ordem fechada da auditoria T1: `HeaderBasic` (data-driven pos-038, contrato não modificado — nav local `#about` + action "Falar com a equipe" → `#about`) → `HeroPrimary` (h1 + CTAs `#about`/`/blog`) → wrapper `<div id="about">` criado **na page** (decisão fechada na T1: nenhum component About/Stats renderiza ID nativo — diferente do ContactSplit da 042) envolvendo `AboutTimeline` (037 — 3 passos + supportingText) + `StatsGrid` (005 — 4 métricas) → `CtaSplitActions` (`mailto:contato@suaempresa.com` + `/blog`) → `FooterColumns` (data-driven 040, destinos da 026). Dados: constantes locais tipadas no consumer (`headerData`/`heroData`/`aboutTimelineData`/`statsData`/`ctaActions`/`footerColumnsData`); âncora local única `#about` com consumers reais (navItem + action do HeaderBasic, action da HeroPrimary); **zero `href="#"`**; zero component novo, zero primitive novo, zero refatoração fora do escopo, **zero dependências novas**.
- **`components/sections/library-shell.tsx`** — link "About Page" adicionado ao final de `sectionLinks` (após "Contact Page", sem reordenar categorias); showcase `/library/about` **preservado** (a nova rota não substitui).
- +1 teste Playwright dual-project abrangente (rota abre com metadata própria; header com destinos por atributo **escopados ao `<header>` da composition** — filtrado por "SuaEmpresa" — pois a shell da Library também renderiza header próprio; shell com "About Page" + "Abouts" preservado; h1 da hero; **ordem COMPLETA da composition por coordenadas verticais absolutas** — header/h1/footer da composition filtrados por conteúdo; 3 headings h3 + supportingText do AboutTimeline; 4 valores de métricas do StatsGrid; `#about` único no DOM; **todas as âncoras `a[href^="#"]` resolvem** (zero IDs mortos); CTA **escopado à section do CtaSplitActions** (`xpath=ancestor::section[1]`) com visibilidade + href exato; footer presente; zero `href="#"`; zero overflow; sem pageerror). Sem duplicar testes profundos de AboutTimeline/StatsGrid (cobertura própria existente nos showcases). Suíte: 68 testes / 136 execuções — **130 passed + 6 skipped**. Lint **0/0**; build **PASS** (27 rotas); `git diff --check` limpo.
- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — page direta não conta como component); rotas **26 → 27** (`/library/about-page`). **QLT-005: 14 → 14, permanece ABERTO, sem nova dívida** — a 043 é composition sem migração: `HeaderBasic` (038), `HeroPrimary` (031), `AboutTimeline` (037), `StatsGrid` (005), `CtaSplitActions` (001) e `FooterColumns` (040) já são data-driven. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**
- Documentação atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (043 VERIFIED, próxima 044), `memory-bank/CURRENT-STATE.md` (001–043, suíte 68/136, 27 rotas, próxima execução: 044), `QUALITY-REVIEW.md` (verificação 043 do QLT-005 — 14 inalterado, sem nova dívida). `docs/COMPONENT-CATALOG.md` inalterado (composition é apenas route/page — o catálogo não contabiliza pages). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova).

---

## [2026-12-09] — Evolução 042: Composition Contact page (VERIFIED)

- **`app/library/contact-page/page.tsx`** — terceira composition completa do Lab (precedente: `/library/landing` e `/library/pricing-page`), montada exclusivamente com peças existentes e maduras: **page direta** (default export `LibraryContactPagePage`, sem wrapper/abstração), Server Component, metadata `Library · Contact Page`. Ordem fechada da auditoria T1: `HeaderBasic` (data-driven pos-038, contrato não modificado — nav local `#contact` + action "Falar com a equipe" → `#contact`) → `HeroPrimary` (h1 + CTAs `#contact`/`/blog`) → `ContactSplit` (028 — único form escolhido pela auditoria: o mais rico, 4 campos, já usado na home; traz `id="contact"` **nativo** — nenhum wrapper `id="contact"` criado, decisão fechada na T1 para evitar ID duplicado; ContactSimple/ContactDetails descartados por redundância e canais hardcoded duplicando o footer) → `CtaSplitActions` (`mailto:contato@suaempresa.com` + `/blog`) → `FooterColumns` (data-driven 040, destinos da 026). Dados: constantes locais tipadas no consumer (`headerData`/`heroData`/`ctaActions`/`footerColumnsData`); âncora local única `#contact` com consumers reais (navItem + action do HeaderBasic, action da HeroPrimary); **zero `href="#"`**; zero component novo, zero primitive novo, zero refatoração fora do escopo, **zero dependências novas**.
- **`components/sections/library-shell.tsx`** — link "Contact Page" adicionado ao final de `sectionLinks` (após "Pricing Page", sem reordenar categorias); showcase `/library/contact` **preservado** (a nova rota não substitui).
- +1 teste Playwright dual-project abrangente (rota abre com metadata própria; header com destinos por atributo; shell com "Contact Page" + "Contacts" preservado; h1 da hero; **ordem COMPLETA da composition por coordenadas verticais absolutas** — header/h1 da composition filtrados por conteúdo pois a shell da Library também renderiza header/h1 próprios; form com 4 campos + submit demonstrativo → Alert `role="status"`; `#contact` único no DOM; **todas as âncoras `a[href^="#"]` resolvem** (zero IDs mortos); CTA com destinos reais; footer presente; zero `href="#"`; zero overflow; sem pageerror). Sem duplicar testes profundos dos forms de contato (cobertura própria existente). Suíte: 67 testes / 134 execuções — **128 passed + 6 skipped**. Lint **0/0**; build **PASS** (26 rotas); `git diff --check` limpo.
- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — page direta não conta como component); rotas **25 → 26** (`/library/contact-page`). **QLT-005: 14 → 14, permanece ABERTO, sem nova dívida** — a 042 é composition sem migração: `HeaderBasic` (038), `HeroPrimary` (031), `CtaSplitActions` (001) e `FooterColumns` (040) já são data-driven; `ContactSplit` (028) é reutilizado sem modificação de contrato e permanece hardcoded, integrando as 14 sections abertas do QLT-005. **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**
- Documentação atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (042 VERIFIED, próxima 043), `memory-bank/CURRENT-STATE.md` (001–042, suíte 67/134, 26 rotas, próxima execução: 043), `QUALITY-REVIEW.md` (verificação 042 do QLT-005 — 14 inalterado, sem nova dívida). `docs/COMPONENT-CATALOG.md` inalterado (composition é apenas route/page — o catálogo não contabiliza pages). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova).

---

## [2026-12-08] — Evolução 041: Composition Pricing page (VERIFIED)

- **`app/library/pricing-page/page.tsx`** — segunda composition completa do Lab (precedente: `/library/landing`), montada exclusivamente com peças existentes e maduras: **page direta** (default export `LibraryPricingPagePage`, sem wrapper/abstração), Server Component, metadata `Library · Pricing Page`. Ordem fechada da auditoria T1: `HeaderBasic` (data-driven pos-038, contrato não modificado — nav local `#pricing`/`#faq`/`#contact` + action "Ver planos" → `#pricing`) → `HeroPrimary` (h1 + CTAs `#pricing`/`#contact`) → `PricingThreeTiers` (`id="pricing"`, única tabela — planos Essencial/Profissional/Completo com toggle mensal/anual próprio) → `FeatureComparison` (mesmos planos — coerência semântica) → `FaqAccordion` (`id="faq"`) → `CtaSplitActions` (`id="contact"` — `mailto:` + `/blog`) → `FooterColumns` (data-driven 040, destinos da 026). Dados: constantes locais tipadas no consumer (`headerData`/`heroData`/`pricingPlans`/`comparisonOptions`/`comparisonFeatures`/`faqItems`/`ctaActions`/`footerColumnsData`); âncoras fechadas com consumers reais (zero IDs mortos — `#faq` consumido pelo navItem do HeaderBasic); **zero `href="#"`**; zero component novo, zero primitive novo, zero refatoração fora do escopo, **zero dependências novas**.
- **`components/sections/library-shell.tsx`** — link "Pricing Page" adicionado ao final de `sectionLinks` (após "Landing", sem reordenar categorias); showcase `/library/pricing` **preservado** (a nova rota não substitui).
- +1 teste Playwright dual-project abrangente (rota abre com metadata própria; header com destinos por atributo; h1 da hero; ordem das sections por bounding box; preços dos 3 planos; CTA com destino real; FAQ interativo; footer presente; anchors `#pricing`/`#faq`/`#contact` no DOM; zero `href="#"`; zero overflow; sem pageerror). Sem duplicar testes profundos de Accordion/toggle/Header/Footer (cobertura própria existente). Suíte: 66 testes / 132 execuções — **126 passed + 6 skipped**. Lint **0/0**; build **PASS** (25 rotas); `git diff --check` limpo.
- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — page direta não conta como component); rotas **24 → 25** (`/library/pricing-page`). **QLT-005: 14 → 14, permanece ABERTO, sem nova dívida** (não é migração — todos os componentes usados já são data-driven). **QLT-003/006/007 VERIFIED preservados. QLT-011 preservado.**
- Documentação atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (041 VERIFIED, próxima 042), `memory-bank/CURRENT-STATE.md` (001–041, suíte 66/132, 25 rotas, próxima execução: 042), `QUALITY-REVIEW.md` (verificação 041 do QLT-005 — 14 inalterado, sem nova dívida). `docs/COMPONENT-CATALOG.md` inalterado (composition é apenas route/page — o catálogo não contabiliza pages; contagens sem razão para mudar). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova).

---

## [2026-12-07] — Evolução 040: Migrar footers×3 para contrato (VERIFIED — QLT-005 incremental)

- **`components/site/footers/footer-columns.tsx`** (`FooterColumns`), **`components/site/footers/footer-cta.tsx`** (`FooterCta`) e **`components/site/footers/footer-simple.tsx`** (`FooterSimple`) — os 3 migrados da dívida pela auditoria da 040. Contratos data-driven locais na linguagem dos contratos modernos do Lab: `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (`about` (`title`/`description`)/`navGroups`/`contact` (`title`/`items: string[]` — texto puro, não links, zero redesign)/`copyright`/`note`), `FooterCtaProps` (`cta` (`eyebrow`/`title`/`description`/`action: {label, href}`)/`copyright`/`note`) e `FooterSimpleProps` (`copyright`/`note`); campos obrigatórios; **sem defaults internos escondendo conteúdo**; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership, decisão da auditoria T1); Server Components preservados nos 3 (zero `use client`); visual preservado (estrutura, classes, tokens, heading levels, ordem e links reais intactos — destinos da 026 `/#services`/`/#contact` preservados).
- **Consent Preferences (DEC-012) preservado:** `ConsentPreferencesTrigger` permanece no FooterCta como **integração estrutural interna (não é prop)** — trigger client leaf isolado, custom event `svitordev:consent-preferences:open` intacto, Footer permanece Server; ArrowRight estrutural interno (lucide).
- **Consumers donos dos dados:** `app/library/footers/page.tsx` (página convertida para preview `React.ReactNode`, padrão das heterogêneas — `footerSimpleDemo`/`footerColumnsDemo`/`footerCtaDemo`), `app/(site)/layout.tsx` (`footerCtaData`) e `app/library/landing/page.tsx` (`footerColumnsLanding`) — copy 1:1; nenhum componente novo, nenhuma rota nova, **zero dependências novas**.
- +4 testes Playwright dual-project (FooterColumns — conteúdo dos dados do consumer, grupo de navegação com ordem + 4 links reais, contato texto puro, copyright/note; FooterCta — conteúdo dos dados, CTA link real `/#contact`, consent trigger intacto, copyright/note; FooterSimple — copyright/note dos dados; regressão integrada — home/landing/library com zero overflow). Suíte: 65 testes / 130 execuções — **124 passed + 6 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
- Contagens: catálogo **13 UI / 9 site / 32 sections / 2 wrappers / total 56** (inalterado — migração de contrato, não de contagem); rotas **24** (nenhuma nova). **QLT-005: 17 → 14 (14 sections + 0 footers), permanece ABERTO, sem nova dívida. QLT-003/006/007 VERIFIED preservados. QLT-011 preservado. DEC-012 preservada.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (as 3 entradas existentes marcadas data-driven com contratos/consent/Server-Client), `docs/ROADMAP-1000-EVOLUTIONS.md` (040 VERIFIED, próxima 041, QLT-005 17 → 14), `memory-bank/CURRENT-STATE.md` (001–040, suíte 65/130, próxima execução: 041), `QUALITY-REVIEW.md` (verificação 040 do QLT-005 — 17 → 14, permanece aberto). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova — DEC-012 preservada sem alteração).

---

## [2026-11-20] — Evolução 039: DropdownMenu primitive + HeaderWithDropdown (VERIFIED)

- **`components/ui/dropdown-menu.tsx`** — 1 entrada de catálogo: menu dropdown acessível via Radix; baseado em `@radix-ui/react-dropdown-menu` (^2.2.4, **única dependência nova** — a11y de teclado/foco/portal nativos do Radix, consistência com Accordion/Avatar/Tabs; política de dependências exige justificativa documentada); Client Component (boundary apenas no primitive); API pública preserva a API do Radix — controlled (`open`/`onOpenChange`) e uncontrolled (`defaultOpen`), `modal`/`sideOffset`/`align` preservados, sem state wrapper próprio; exatamente **7 exports** `DropdownMenu`/`DropdownMenuTrigger`/`DropdownMenuContent`/`DropdownMenuGroup`/`DropdownMenuLabel`/`DropdownMenuSeparator`/`DropdownMenuItem` — todos com consumer real imediato no HeaderWithDropdown (regra anti-inflação: nenhum export sem consumer; sem CheckboxItem/RadioGroup/RadioItem/Sub/SubTrigger/SubContent/Shortcut); keyboard semantics e ARIA (`aria-expanded`, roving focus, `aria-hidden` em irmãos via hideOthers) delegados ao Radix; Content renderiza em **Portal** ao final do body (`bg-popover`/`text-popover-foreground`/border/shadow — somente tokens existentes); `sideOffset` default 4; transição CSS simples `motion-safe` (convenção 012 — reduced motion → instantânea); `data-slot` nos sete; `cn()`; `React.ComponentProps` do primitive Radix correspondente; Item com `inset`/`variant` (`default`/`destructive`) e `asChild`; sem variants de UI extras, sem motion library, sem cor raw.
- **`components/site/headers/header-with-dropdown.tsx`** (`HeaderWithDropdown`) — 4º header data-driven, primeiro com menu dropdown; contrato `HeaderNavItem`/`HeaderDropdownItem`/`HeaderDropdownGroup`/`HeaderAction`/`HeaderWithDropdownProps` (tipos locais); `brand` (`prefix`/`suffix`)/`navItems`/`dropdown` obrigatórios; `action?` opcional com renderização condicional (zero default); sem defaults internos; Client boundary (`use client` + `usePathname` — destaque de rota ativa); **consome o primitive DropdownMenu — nunca o Radix direto**; desktop: nav plana + dropdown (trigger `Button` ghost/sm real sob `DropdownMenuTrigger asChild` com `ChevronDown`; conteúdo com `DropdownMenuLabel` do grupo, `DropdownMenuSeparator` e items como `DropdownMenuItem asChild` + `Link` real); **mobile behavior:** `MobileNav` intocado (contrato da 007) recebe os destinos flattened `[...navItems, ...dropdown.items]` — mesmos destinos, nenhuma informação perdida, sem nested dropdown; `aria-label="Navegação principal"` (QLT-007); keys `item.href`; marca em dois tons (linguagem da 038).
- **Consumer:** `app/library/headers/page.tsx` — 4ª entry `header-with-dropdown` **apêndica ao final** do array (preserva os índices `.first()`/`.nth(1)` dos testes existentes); navItems `/`, `/#services`, `/#contact`; dropdown "Recursos" com Blog → `/blog` e Sobre → `/#about`; action "Entrar em contato" → `/#contact`; copy 1:1; nenhuma rota nova.
- +4 testes Playwright dual-project (marca/nav/trigger acessível com validação semântica de landmark `navigation` + `aria-expanded`/`aria-haspopup` e zero overflow; clique abre o menu no portal com links corretos, Escape fecha com foco de volta ao trigger, roving focus por teclado — Enter abre com foco no 1º item, ArrowDown/ArrowUp movem o foco; seleção de item navega para o destino real `/blog`; mobile-only: destinos flattened no painel do MobileNav + zero overflow com painel aberto). Suíte: 61 testes / 122 execuções — **116 passed + 6 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
- Contagens: UI 12 → **13**, site 8 → **9**, sections 32, wrappers 2, **total 54 → 56**; rotas **24** (nenhuma nova). **QLT-005: 17 inalterado (14 sections + 3 footers) — permanece ABERTO, sem nova dívida** (HeaderWithDropdown nasce data-driven por contrato). **QLT-006/QLT-007 VERIFIED preservados. QLT-011 preservado.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entradas DropdownMenu + HeaderWithDropdown + contratos + contagens 13/9/32/2/56), `docs/ROADMAP-1000-EVOLUTIONS.md` (038/039 VERIFIED, próxima 040, paths reais), `memory-bank/CURRENT-STATE.md` (001–039, inventário 13/9/32/2/56, suíte 61/122, próxima execução: 040), `QUALITY-REVIEW.md` (verificação 039 do QLT-005 — 17 inalterado, sem nova dívida). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção visual nova, nenhuma decisão nova — dependência Radix aprovada com justificativa documentada aqui e no roadmap).

---

## [2026-11-19] — Evolução 038: Migrar headers×3 para contrato (VERIFIED — QLT-005 incremental)

- **`components/site/headers/header-basic.tsx`** (`HeaderBasic`), **`components/site/headers/header-centered.tsx`** (`HeaderCentered`) e **`components/site/headers/header-with-topbar.tsx`** (`HeaderWithTopbar`) — os 3 migrados da dívida pela auditoria da 038. Contratos data-driven locais na linguagem dos contratos modernos do Lab: `HeaderNavItem`/`HeaderAction`/`HeaderBasicProps`, `HeaderNavItem`/`HeaderCenteredProps` e `HeaderNavItem`/`HeaderWithTopbarProps`; `brand` (`prefix`/`suffix` — marca em dois tons) e `navItems` obrigatórios nos 3; `action` só no Basic (único com CTA hoje); `topbar` só no WithTopbar (`phone`/`email` obrigatórios, `note?` condicional); ícones Phone/Mail estruturais internos (lucide-react, dependência real); sem defaults internos; Client boundary preservado nos 3 (`use client` + `usePathname` — destaque de rota ativa); visual preservado (estrutura, classes, tokens e `aria-label="Navegação principal"` intactos); keys `item.href`; zero DropdownMenu (é a 039).
- **Consumers donos dos dados:** `app/library/headers/page.tsx` (página convertida para preview `React.ReactNode`, padrão das páginas heterogêneas; ordem basic→centered→topbar preservada) e `app/(site)/layout.tsx` (Server Component passando os dados 1:1) — copy 1:1; **MobileNav intocado** (contrato da 007); nenhum componente novo, nenhuma rota nova, **zero dependências novas**.
- +1 teste Playwright dual-project (conteúdo do preview do HeaderWithTopbar renderizado a partir dos dados do consumer — marca, topbar, ordem dos nav items via DOM, escopo semântico, zero overflow). Suíte: 57 testes / 114 execuções — **111 passed + 3 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
- Contagens: catálogo **32 sections / 12 UI / 8 site / total 54** (inalterado — migração de contrato, não de contagem); rotas **24** (nenhuma nova). **QLT-005: 20 → 17 (14 sections + 3 site), permanece ABERTO. QLT-006/QLT-007 VERIFIED preservados. QLT-011 preservado.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (as 3 entradas existentes marcadas data-driven), `docs/ROADMAP-1000-EVOLUTIONS.md` (038 VERIFIED, próxima 039), `memory-bank/CURRENT-STATE.md` (001–038, próxima execução: 039). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova — migração para props já é política conhecida).

---

## [2026-11-19] — Evolução 037: Migrar AboutTimeline para contrato (VERIFIED — QLT-005 incremental)

- **`components/sections/about/about-timeline.tsx`** (`AboutTimeline`) — migrado da dívida pela auditoria da 037 (AboutSimple e AboutSplit permanecem hardcoded). Contrato data-driven local na linguagem dos contratos modernos do Lab: `AboutTimelineItem`/`AboutTimelineProps` (tipos locais); `title`/`items` obrigatórios; `description?`/`supportingText?` opcionais com renderização condicional; sem defaults internos; sem eyebrow/action/period (não existem no componente — o marcador é o número do passo via índice, não dado); `desc` → `description` (naming do DS); Server Component e visual preservados (estrutura, classes, tokens, marcadores e heading levels h2/h3 intactos); keys `item.title`.
- **Consumer dono dos dados:** `app/library/about/page.tsx` (`aboutTimelineDemo` — página convertida para preview `React.ReactNode`, padrão das páginas heterogêneas) com copy 1:1; ids/ordem/labels das entries preservados; AboutSimple/AboutSplit intactos; nenhum componente novo, nenhuma rota nova, **zero dependências novas**.
- +1 teste Playwright dual-project (contrato provado via consumer real: headings/copy específicas dos data objects, ordem das entries, escopo semântico, zero overflow). Suíte: 56 testes / 112 execuções — **109 passed + 3 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
- Contagens: catálogo **32 sections / 12 UI / 8 site / total 54** (inalterado — migração de contrato, não de contagem); rotas **24** (nenhuma nova). **QLT-005: 21 → 20 (14 sections + 6 site), permanece ABERTO. QLT-011 preservado.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada existente marcada data-driven), `docs/ROADMAP-1000-EVOLUTIONS.md` (037 VERIFIED, próxima 038), `memory-bank/CURRENT-STATE.md` (001–037, próxima execução: 038). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova — migração para props já é política conhecida).

---

## [2026-11-16] — Evolução 036: Migrar services×2 para contrato (VERIFIED — QLT-005 incremental)

- **`components/sections/services/services-with-icons.tsx`** (`ServicesWithIcons`) e **`components/sections/services/services-grid-simple.tsx`** (`ServicesGridSimple`) — os 2 migrados da dívida pela auditoria da 036 (`ServicesSplitWithHighlight` permanece hardcoded na dívida). Contratos data-driven locais na linguagem dos contratos modernos do Lab: `ServiceWithIcon`/`ServicesWithIconsProps` (`icon` = componente React — lucide-react, dependência real do projeto) e `ServiceGridItem`/`ServicesGridSimpleProps` (sem icon API, sem actions — nada que o componente não tenha hoje); `title`/`services` obrigatórios; `description?` opcional com renderização condicional; sem defaults internos; `desc` → `description` (naming do DS); Server Components e visual preservados (estrutura, classes, tokens e heading levels h2/h3 intactos).
- **Consumers donos dos dados:** `app/(site)/page.tsx` (`servicesHomeData`) e `app/library/services/page.tsx` (`servicesGridSimpleDemo`/`servicesWithIconsDemo` — preview `React.ReactNode`, padrão das páginas heterogêneas) com copy 1:1; ordem e ids das entries preservados; nenhum componente novo, nenhuma rota nova, **zero dependências novas**.
- +2 testes Playwright dual-project (contratos provados via consumers reais: headings/copy específicas dos data objects, ordem dos 6 h3 na Library, ícones escopados semanticamente, Split intacto, zero overflow). Suíte: 55 testes / 110 execuções — **107 passed + 3 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
- Contagens: catálogo **32 sections / 12 UI / 8 site / total 54** (inalterado — migração de contrato, não de contagem); rotas **24** (nenhuma nova). **QLT-005: 23 → 21 (15 sections + 6 site), permanece ABERTO. QLT-011 preservado.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (as 2 entradas existentes marcadas data-driven), `docs/ROADMAP-1000-EVOLUTIONS.md` (036 VERIFIED, próxima 037), `memory-bank/CURRENT-STATE.md` (001–036, próxima execução: 037). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova, nenhuma decisão nova).

---

## [2026-11-12] — Evolução 035: Consent preferences banner (site) (VERIFIED)

- **`components/site/consent/consent-preferences.tsx`** (`ConsentPreferencesBanner` + `ConsentPreferencesTrigger` — 1 entrada de catálogo, mesmo client boundary) — Client Component justificado (localStorage + interação); modelo `{version:1, necessary:true, analytics, marketing, updatedAt?}`; storage key namespaced versionada `svitordev:consent-preferences:v1`; JSON corrompido/versão incompatível tratado como ausência (fail-safe); leitura somente pós-mount (sem mismatch de hidratação, sem suppressHydrationWarning); banner não-modal (`section` + `aria-labelledby`, tabulação natural, sem focus trap); `<details>` nativo para Personalizar; labels reais htmlFor↔id; `role="status"` somente após ação de save; anti-dark-pattern (Aceitar e Recusar com o mesmo peso; Fechar ghost); copy factual — armazenamento local, nenhum dado enviado, nenhuma integração externa ativa, nenhuma alegação jurídica; **zero dependências novas**; somente tokens; dark-only DEC-011.
- **Integração (sem rota nova):** root layout (Server) renderiza o banner como leaf, filho último do body; `FooterCta` (Server) renderiza o trigger na linha final; comunicação via custom event `svitordev:consent-preferences:open` — sem context global, sem lib de estado.
- +6 testes Playwright dual-project (primeira visita com roles reais + teclado; aceitar com persistência + reload; recusar com necessary true; personalizar por label; reabertura pelo footer por teclado com estado anterior + sobrescrita + live region; storage corrompido fail-safe + zero overflow). Helper mínimo explícito `seedConsentDecision` aplicado em exatamente 5 testes existentes com interferência real comprovada (banner cobre rodapé/clique-fora em mobile; contagem global de ids) — não global. Suíte: 53 testes / 106 execuções — **103 passed + 3 skipped**. Lint **0/0**; build **PASS** (24 rotas); `git diff --check` limpo.
- Contagens: site 7 → **8**, total 53 → **54**; sections 32 (inalterado); rotas **24** (nenhuma nova). **QLT-005 e QLT-011 preservados.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (grupo Consent + entrada), `docs/ROADMAP-1000-EVOLUTIONS.md` (035 VERIFIED, próxima 036, path real), `memory-bank/CURRENT-STATE.md` (001–035, próxima execução: 036), `memory-bank/DECISIONS.md` (**DEC-012** — política duradoura: storage local apenas, zero integração fictícia, copy factual, reabertura obrigatória). `docs/DESIGN-SYSTEM.md` e `QUALITY-REVIEW.md` inalterados (nenhuma convenção visual nova, nenhum finding alterado).

---

## [2026-11-12] — Evolução 034: Gallery (section) (VERIFIED)

- **`components/sections/gallery/gallery-tabs.tsx`** (`GalleryTabs`) — 1 entrada de catálogo: grid de mídia data-driven usando o primitive Tabs (029) como parte funcional — cada aba alterna um conjunto real de itens; contrato `GalleryTabsProps` (`eyebrow?`/`title`/`description?`/`sets`; `GallerySet` com `items: GalleryItem[]` — tipos locais); Server Component (client boundary apenas no primitive Tabs; estado é do Radix — uncontrolled, nenhum estado manual no Builder); mídia = placeholder estrutural HTML/Tailwind (padrão do projeto — sem `<img>`, sem asset externo, sem `next/image`, sem CMS); cards `article`/`h3`; header `h2`; somente tokens existentes; sem motion; **zero dependências novas**; Tabs intacto (nenhum finding que o justificasse).
- **Demo:** nova rota `/library/gallery` no padrão moderno (metadata, page header, entry tipada, preview box, label Componente) — 3 conjuntos (3/2/2 itens, um item sem descrição para provar a renderização condicional do contrato); conteúdo neutro e genérico; link "Gallery" adicionado na Library Shell antes de Landing (Landing permanece a última; nada reordenado).
- +1 teste Playwright dual-project (section + h2 da section, tablist com os 3 triggers dos dados, estado inicial correto, troca por clique, `ArrowRight` no consumer, painel inativo fora da árvore, 1 painel visível por vez, zero overflow). Suíte: 47 testes / 94 execuções — **91 passed + 3 skipped**. Lint **0/0**; build **PASS** (24 rotas, `/library/gallery` presente); `git diff --check` limpo.
- Contagens: sections 31 → **32**, total 52 → **53**; UI 12 (inalterado); rotas 23 → **24**. **QLT-005 e QLT-011 preservados** (componente data-driven — nenhuma dívida nova; contagens inalteradas). Consumers planejados (044 — Composition: Services page; 046 — SaaS landing) não antecipados.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (grupo Gallery + contrato), `docs/ROADMAP-1000-EVOLUTIONS.md` (034 VERIFIED, próxima 035, path real), `memory-bank/CURRENT-STATE.md` (próxima execução: 035). `docs/DESIGN-SYSTEM.md`, `memory-bank/DECISIONS.md` e `QUALITY-REVIEW.md` inalterados (nenhuma convenção nova, nenhum finding alterado).

---

## [2026-11-12] — Evolução 033: Breadcrumbs (primitive) (VERIFIED)

- **`components/ui/breadcrumb.tsx`** (singular — convenção majoritária de nomes em `components/ui/`; o roadmap citava `breadcrumbs.tsx` e foi corrigido) — 1 entrada de catálogo com exatamente 6 exports `Breadcrumb`/`BreadcrumbList`/`BreadcrumbItem`/`BreadcrumbLink`/`BreadcrumbPage`/`BreadcrumbSeparator`; sem exports extras (sem Ellipsis/Dropdown/Menu/Icon/Provider — nenhum consumer real).
- **Semântica/a11y:** `nav` com `aria-label="breadcrumb"` default sobrescrevível; `ol`/`li`; `BreadcrumbPage` não-link com `aria-current="page"` default; separador decorativo `role="presentation"` + `aria-hidden="true"` com `ChevronRight` default (lucide-react), children sobrescrevíveis, sem prop `icon`; `asChild` via Slot somente em `BreadcrumbLink` (`@radix-ui/react-slot`, dependência existente — padrão do repo via Button).
- **Padrões:** Server Component; `data-slot` nos seis exports; `cn()`; `React.ComponentProps`; sem `forwardRef`, sem estado, sem contexto, sem motion, sem cor raw (somente tokens); **zero dependências novas**.
- **Demo:** nova rota `/library/breadcrumbs` no padrão moderno (metadata, page header, entries tipadas, preview boxes, label Componente) — 2 entries: caminho simples (`BreadcrumbLink` `<a>`) e 3 níveis com `asChild` + `next/link`; link "Breadcrumbs" adicionado na Library Shell antes de Landing (Landing permanece a última; nada reordenado).
- +4 testes Playwright dual-project (landmark nav com accessible name + lista ordenada pela árvore de acessibilidade; links + `aria-current="page"` + separadores `aria-hidden`; teclado com foco visível; zero overflow). Suíte: 46 testes / 92 execuções — **89 passed + 3 skipped**. Lint **0/0**; build **PASS** (23 rotas, `/library/breadcrumbs` presente); `git diff --check` limpo.
- Contagens: UI 11 → **12**, total 51 → **52**; rotas 22 → **23**. Consumer planejado (045 — Blog article layout) não antecipado. Nenhum finding de QUALITY-REVIEW alterado.
- **Processo (Goal Orchestrator):** T1–T5 aprovadas pelo Inspector; T4 teve um BLOCKED procedural na 1ª revisão (evidência resumida sem diff/outputs brutos), retomado por autorização explícita do operador com evidência verificável completa — nenhum código alterado na retomada; nenhuma self-approval.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada Breadcrumbs + contrato), `docs/ROADMAP-1000-EVOLUTIONS.md` (033 VERIFIED, próxima 034, path real), `memory-bank/CURRENT-STATE.md` (próxima execução: 034). `docs/DESIGN-SYSTEM.md`, `memory-bank/DECISIONS.md` e `QUALITY-REVIEW.md` inalterados (nenhuma convenção nova, nenhum finding alterado).

---

## [2026-11-11] — Evolução 032: Migrar HeroSteps para contrato + corrigir heading (VERIFIED — QLT-005 incremental, QLT-011 parcial)

- **`HeroSteps`** (`components/sections/hero/hero-steps.tsx`) migrado para contrato data-driven local — visual e Server Component preservados: tipos locais `HeroStep`/`HeroStepsAction`/`HeroStepsProps`; `title`/`steps` obrigatórios; `description?`/`action?`/`supportingText?` opcionais com renderização condicional; sem defaults internos escondendo conteúdo; campo `desc` renomeado para `description` (naming do DS); linguagem idêntica aos contratos 001/003/010/016 (union restrita `default | outline`, convenção 001 para links).
- **Heading corrigido (QLT-011, provado pelo código):** steps `h3 → h2` — elimina o skip h1 → h3. O palpite do roadmap (`h1 → h3` no heading principal) foi **rejeitado por evidência**: na home o HeroSteps é a primeira section e seu h1 é o único h1 da página (2 testes existentes o protegem). Heading principal permanece h1; visual preservado (classes explícitas nos cards).
- **Consumers donos dos dados:** `app/(site)/page.tsx` (`heroStepsHomeData`) e `app/library/hero/page.tsx` (`heroStepsDemo`) — copy preservada; CTA mantém o destino da 026 (`/#contact`) como link real. As outras 3 variants de `/library/hero` intactas.
- +2 testes Playwright dual-project (contrato provado via consumer: conteúdo vindo de dados, ordem dos steps, CTA link real, zero overflow; hierarquia de headings via `getByRole`). Suíte: 42 testes / 84 execuções — **81 passed + 3 skipped**. Lint **0/0**; build **PASS** (22 rotas); `git diff --check` limpo. Nenhuma dependência nova.
- Contagens: sections 31, UI 11, total 51 (nenhum component novo); rotas 22. **QLT-005: 24 → 23 (17 sections + 6 site) — permanece ISSUE_CONFIRMED/ABERTO.** **QLT-011: parcial** — evidência do hero-steps resolvida; itens restantes (comentários stale, nit do wrapper; item `lang` já resolvido na 023); **NÃO VERIFIED** (reaudição na 050).
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-005 incremental + QLT-011 parcial), `docs/COMPONENT-CATALOG.md` (entry HeroSteps), `docs/ROADMAP-1000-EVOLUTIONS.md` (032 VERIFIED, próxima 033), `memory-bank/CURRENT-STATE.md` (próxima execução: 033). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova — contrato segue a linguagem existente).

---

## [2026-11-11] — Evolução 031: Migrar HeroPrimary para contrato (VERIFIED — QLT-005 incremental)

- **`HeroPrimary`** (`components/sections/hero/hero-primary.tsx`) migrado para contrato data-driven local — visual e Server Component preservados: tipos locais `HeroPrimaryAction`/`HeroPrimaryProps`; `title`/`actions` obrigatórios; `eyebrow?`/`description?`/`supportingText?`/`mediaTitle?`/`mediaBadge?` opcionais com renderização condicional; sem defaults internos escondendo conteúdo; nenhuma abstração global nova; linguagem idêntica aos contratos 001/003/010/016 (union restrita `default | outline`, convenção 001 para links).
- **Consumer dono dos dados:** `app/library/hero/page.tsx` (único consumer real) possui `heroPrimaryDemo`; demo visualmente equivalente. As outras 3 variants de `/library/hero` intactas (`HeroCenterCta` já migrado na 010; `HeroSteps` — heading pertence à 032; `HeroMediaShowcase` já data-driven).
- **CTAs preservam os destinos da 026** como links reais: `Ver serviços → /#services` (default) e `Falar com a equipe → /#contact` (outline) — agora vindos do consumer.
- +1 teste Playwright dual-project (contrato provado via consumer: conteúdo vindo de props, hrefs, variantes distintas por estilo computado, rótulos do mock, zero overflow). Suíte: 40 testes / 80 execuções — **77 passed + 3 skipped**. Lint **0/0**; build **PASS** (22 rotas); `git diff --check` limpo. Nenhuma dependência nova.
- Contagens: sections 31, UI 11, total 51 (nenhum component novo); rotas 22. **QLT-005: 25 → 24 (18 sections + 6 site) — permanece ISSUE_CONFIRMED/ABERTO.** Nenhum outro finding alterado.
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-005 incremental), `docs/COMPONENT-CATALOG.md` (entry HeroPrimary), `docs/ROADMAP-1000-EVOLUTIONS.md` (031 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 032). `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` inalterados (nenhuma convenção nova — contrato segue a linguagem existente).

---

## [2026-11-10] — Evolução 030: Tema — política dark-only oficial (VERIFIED — QLT-009)

- **Política final: DARK-ONLY oficial** (Opção A da auditoria; **DEC-011**). Paleta única oficial no `:root` de `app/globals.css` com os valores dark em uso; blocos `.dark` e `@custom-variant dark` removidos; `color-scheme: dark` adicionado ao `:root` (controles nativos alinhados ao tema). Nenhum mecanismo de tema fake: sem toggle, sem provider, sem script pré-hidratação, sem persistência.
- `app/layout.tsx`: `<html lang="pt-BR">` — `className="dark"` e `suppressHydrationWarning` removidos (resquício de mecanismo inexistente).
- `components/ui/button.tsx`, `input.tsx`, `textarea.tsx`: os 8 utilitários `dark:` (defaults shadcn) resolvidos inline com os valores hoje efetivos — render preservado, nenhuma classe morta remanescente.
- +1 teste Playwright dual-project (5 rotas representativas: `/`, `/blog`, `/library/landing`, `/library/alerts`, `/library/tabs` — html sem classe `dark`, paleta oficial aplicada, h1/main presente, zero overflow). Suíte: 39 testes / 78 execuções — **75 passed + 3 skipped**. Lint **0/0**; build **PASS** (22 rotas); `git diff --check` limpo.
- Nenhuma dependência nova; nenhum component novo (contagens 31/11/51); nenhuma rota nova (22). **QLT-009 → VERIFIED.** QLT-005 e demais findings inalterados.
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-009 VERIFIED + tabela/totais), `memory-bank/DECISIONS.md` (**DEC-011** — theme policy), `docs/DESIGN-SYSTEM.md` (política final real), `docs/ROADMAP-1000-EVOLUTIONS.md` (030 VERIFIED + checkpoint curto respondido), `memory-bank/CURRENT-STATE.md` (próxima execução: 031).

---

## [2026-11-10] — Evolução 029: Tabs (primitive) (VERIFIED)

- **Novo primitive `Tabs`** (`components/ui/tabs.tsx`) — 1 entrada de catálogo (exports `Tabs`/`TabsList`/`TabsTrigger`/`TabsContent`); Client Component via `@radix-ui/react-tabs` (^1.2.1, única dependência nova — teclado/foco/ARIA nativos do Radix, consistência com Accordion/Avatar; a versão `^1.3.1` citada no plano não existe no registry); API pública preserva a API do Radix (controlled/uncontrolled, `orientation`); activation mode padrão preservado (automático); `data-slot` (`tabs`/`tabs-list`/`tabs-trigger`/`tabs-content`); `cn()`; `React.ComponentProps` do primitive Radix em cada export; visual somente tokens; transição `motion-safe`; sem variants extras.
- **Nova rota `/library/tabs`** (21 → 22) — categoria "Tabs / Abas" no padrão pós-019, demo com 3 abas neutras; Library Shell com link "Tabs" antes de Landing.
- +1 teste Playwright dual-project (clique, teclado ArrowRight/ArrowLeft/Home/End, associação `aria-controls`, foco, zero overflow). Suíte: 38 testes / 76 execuções — **73 passed + 3 skipped**. Lint **0/0**; build **PASS** (22 rotas); `git diff --check` limpo.
- **Dependência nova documentada:** `@radix-ui/react-tabs` ^1.2.1 (usada em `components/ui/tabs.tsx`). Contagens: UI 10 → **11**, total 50 → **51** (sections 31, shells 2 — inalteradas). Nenhum finding alterado. **030 não iniciada.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entry Tabs + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (029 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 030). `docs/DESIGN-SYSTEM.md` inalterado (nenhuma convenção global nova).

---

## [2026-11-10] — Evolução 028: Contact forms: comportamento de demo (VERIFIED — QLT-004)

- **Os 3 contact forms reais** (`contact-simple`, `contact-details`, `contact-split`) agora interceptam o submit localmente (`preventDefault`) e exibem o primitive `Alert` da Evolução 027 com feedback explícito: **demo local, nenhum backend, nenhum envio real, feedback acessível** (`role="status"` + `aria-live="polite"` fornecidos pelo consumer — default do primitive intacto).
- **Nenhum envio simulado:** sem API route, sem fetch, sem `setTimeout`/loading fake, sem mensagem de "enviado com sucesso"; validação nativa preservada; campos preservados após o submit demonstrativo; edição após o feedback oculta o aviso.
- **Client boundary no menor escopo:** `"use client"` exatamente nos 3 arquivos dos forms; páginas e shell permanecem Server Components.
- +1 teste Playwright abrangente cobrindo os 3 forms (preenchimento por label, submit, Alert acessível, valores preservados, zero POST, sem reload, ocultação ao editar). Suíte: 37 testes / 74 execuções — **71 passed + 3 skipped**. Lint **0/0**; build **PASS** (21 rotas); `git diff --check` limpo. Nenhuma dependência nova.
- Contagens: sections 31, UI 10, total 50 (inalterado — nenhum component novo). **QLT-004 → VERIFIED.** QLT-005 inalterado (nenhuma prop/contrato novo introduzido).
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-004 VERIFIED + tabela/totais), `docs/ROADMAP-1000-EVOLUTIONS.md` (028 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 029).

---

## [2026-11-09] — Evolução 027: Alert (primitive) (VERIFIED)

- **Novo primitive `Alert`** (`components/ui/alert.tsx`) — 1 entrada de catálogo (exports `Alert`/`AlertTitle`/`AlertDescription` + `alertVariants`); Server-compatible, sem `"use client"`; CVA; `data-slot`; sem `forwardRef`.
- **Variantes:** exatamente `default` + `destructive`, usando somente semantic tokens existentes — nenhum token global novo, nenhuma cor raw; destructive com styling contextual também na description.
- **Sem `role`/`aria-live`/live region automáticos** — o primitive aceita as props normalmente; a semântica live é responsabilidade do consumer (a 028 decidirá entre feedback informativo e erro urgente).
- **Nova rota `/library/alerts`** (20 → 21) — categoria "Alerts / Feedback" no padrão moderno, demo estática com as 2 variantes (title + description, sem interação falsa); Library Shell com link "Alerts" antes de Landing.
- +1 teste Playwright (`alerts: primitive renderiza variantes e semantica base` — desktop + mobile). Suíte: 36 testes / 72 execuções — **69 passed + 3 skipped**. Lint **0/0**; build **PASS** (21 rotas); `git diff --check` limpo. Nenhuma dependência nova.
- Contagens: UI 9 → **10**, total 49 → **50** (sections 31, shells 2 — inalteradas). Nenhum finding alterado (QLT-003 VERIFIED; QLT-004/005/009/011 abertos). **028 não implementada.**
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entry Alert + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (027 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 028).

---

## [2026-11-09] — Evolução 026: Padronizar destinos de CTAs e anchors (VERIFIED — QLT-003)

- **10 Buttons mortos eliminados** (9 arquivos) → **0**: todos os CTAs navegacionais passaram a usar links semânticos via `Button asChild` + `Link`, preservando o visual. Buttons puros permanecem somente com ação real (submit, toggle, abrir menu).
- **Destinos:** HeaderBasic/FooterCta/HeroSteps/PricingHighlight/PricingSimpleCards/CtaBanner/CtaSimple/CtaSplit → `/#contact`; HeroPrimary "Ver serviços" → `/#services`.
- **Anchors reais:** `/#services` e `/#about` agora resolvem; `/#contact` permanece válido; zero `href="#"`.
- **IDs no consumer da home:** `#services` e `#about` definidos em `app/(site)/page.tsx` (wrappers mínimos, sem redesign, sem mudança de conteúdo), não dentro dos components reutilizáveis (`ServicesWithIcons`/`AboutSplit` intactos).
- **QLT-005 intacto** — a 026 não conta como migração data-driven; nenhum contrato/props migrado. QLT-004/009/011 inalterados.
- +2 testes Playwright (contrato explícito de destinos + navegação representativa da home). Locator preexistente da 010 tornado mais específico para continuar isolando a variante `HeroCenterCta`.
- Suíte: 35 testes / 70 execuções — **67 passed + 3 skipped**. Lint **0/0**; build **PASS** (20 rotas); `git diff --check` limpo. Nenhuma dependência nova. Contagens: sections 31, UI 9, total 49 (inalterado). **QLT-003 → VERIFIED.**
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-003 VERIFIED + tabela/totais), `docs/ROADMAP-1000-EVOLUTIONS.md` (026 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 027).

---

## [2026-11-09] — Lote 02 (026–050) planejado

- **Planejamento — nenhuma evolução executada.** Reavaliação pós-Lote 01 concluída; Lote 02 gravado em `docs/ROADMAP-1000-EVOLUTIONS.md` (Status: PLANEJADO / NÃO INICIADO).
- Findings atuais verificados no código antes do planejamento: QLT-003 (10 botões mortos em 9 arquivos + 2 anchors sem alvo), QLT-004 (3 contact forms sem comportamento), QLT-005 (25 sem props), QLT-009 (dark fixo, light morto), QLT-011 (parcial). Nenhum finding alterado nesta sessão — o roadmap apenas planeja ações futuras.
- Anti-inflação aplicada: **7 componentes novos estimados** (4 UI + 2 site + 1 section), todos com consumer real nomeado dentro do lote; **11 migrações** do contrato de props; **6 compositions**; QLT-005 estimado em 25 → 14 ao fim do lote — **permanece aberto**.
- Itens adiados por falta de consumer/decisão: Pagination, Empty State, Toast, dashboard/data UI, axe/visual regression, CI.
- Checkpoints definidos: 030 (curto), 040 (intermediário), 050 (global — reauditoria, prepara o Lote 03). QLT-009 e QLT-011 são candidatos, sem fechamento automático.
- Próxima evolução: **026 — Padronizar destinos de CTAs e anchors** (não iniciada).
- `memory-bank/CURRENT-STATE.md` atualizado (lote ativo, próxima execução). Nenhum código, teste, catálogo, Design System ou Decisions alterado.

---

## [2026-11-08] — Evolução 025: Smoke Playwright estendido (VERIFIED)

- Suíte auditada antes da expansão; gaps reais eliminados: `/library/logos` e `/library/stats` passaram a ter smoke direto, a navegação do menu mobile passou a ser exercitada por clique real, e `pageerror` passou a ser monitorado em rotas representativas. Cobertura de rotas públicas relevantes: 17/19 → **19/19 + 404**; 15/15 categorias da Library com visita direta ou smoke funcional.
- +3 testes em `tests/smoke.spec.ts` (arquivo único alterado): `menu mobile do header basico abre e navega para a home pelo link do painel` (mobile-only; preview escopado semanticamente; painel real; clique em link real do painel até `/` — destino ajustado ao contrato real do `HeaderBasic`, preservando o critério "abrir menu mobile e navegar"); `library: rotas sem smoke proprio renderizam via shell com entry e zero overflow` (clique real na Library Shell → Logos e Stats; desktop + mobile); `nenhuma rota representativa lanca page error durante render` (6 rotas; `pageerror` como sinal de exceção não capturada; `console.error` excluído para evitar ruído do dev/Turbopack).
- Suíte: 33 testes / 66 execuções — **63 passed + 3 skipped** (skips intencionais: 2 mobile-only da 007 + 1 mobile-only novo da 025). Duas execuções consecutivas verdes, zero retries.
- Nenhuma alteração de produção. Nenhuma dependência nova. Lint **0/0**; build **PASS** (20 rotas); `git diff --check` limpo. Contagens: sections 31, UI 9, total 49 (inalterado). Findings: nenhum alterado (QLT-002 e QLT-013 permanecem VERIFIED).
- Documentação atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (025 VERIFIED — lote 01 concluído), `memory-bank/CURRENT-STATE.md` (próxima execução: 026, nome a definir na repriorização do lote).

---

## [2026-11-07] — Evolução 024: Corrigir datas/timezone (VERIFIED — QLT-013)

- Causa raiz: `new Date("YYYY-MM-DD")` tratava data civil DATE-ONLY como instante UTC, deslocando o dia em fusos negativos (`2025-11-01` era renderizado como `31/10/2025`).
- Criado `lib/format-date.ts` — `formatDateOnly`, contrato `YYYY-MM-DD → dd/mm/yyyy`, parsing estrutural da string; sem `Date`, sem `Intl`, sem offset, sem timezone, sem locale; resultado determinístico em qualquer ambiente.
- `lib/blog.ts` intacto — datas fonte preservadas, nenhuma compensação de bug nos dados editoriais.
- Os 2 consumers (`/blog`, `/blog/[slug]`) agora usam o mesmo helper; listagem e detalhe exibem o mesmo dia editorial (`2025-11-01` → `01/11/2025`; `2025-11-10` → `10/11/2025`).
- +1 teste Playwright (`blog: datas date-only sao renderizadas sem deslocamento` — helper direto + E2E listagem + E2E detalhe). Suíte: 30 testes / 60 execuções — **58 passed + 2 skipped**.
- Varredura final limpa: nenhum consumer DATE-ONLY vulnerável permanece em `app/**`/`lib/**`.
- Lint **0/0**; build **PASS** (20 rotas); `git diff --check` limpo. Nenhuma dependência nova. Contagens: sections 31, UI 9, total 49 (inalterado). **QLT-013 → VERIFIED.**
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-013 VERIFIED + tabela/totais), `docs/ROADMAP-1000-EVOLUTIONS.md` (024 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 025).

---

## [2026-11-07] — Evolução 023: Metadata SEO (VERIFIED — QLT-002)

- Root metadata atualizada para o nome oficial **Svitordev UI Lab** com title template `%s | Svitordev UI Lab`; description global preservada; `<html lang="pt-BR">` normalizado.
- Home com metadata própria (`Início`, description herdada conscientemente do root); `/blog` com metadata própria (description baseada na copy real da página); blog dinâmico com `generateMetadata` usando a fonte real existente (`post.title`/`post.excerpt`; slug inexistente → `notFound()`, sem metadata enganosa para 404).
- Library 15/15 auditadas (cobertas desde 019/022): title + description próprios, template aplicado sem duplicação da marca (marca exatamente 1x em cada title); `/library` (redirect) conscientemente sem metadata.
- metadataBase, canonical, sitemap, robots, Open Graph/Twitter custom e icons deliberadamente adiados — não existe origem pública oficial confiável nem assets sociais adequados no repositório; nenhuma URL fictícia introduzida.
- +2 testes Playwright. Suíte: 29 testes / 58 execuções — **56 passed + 2 skipped**.
- Lint **0/0**; build **PASS** (20 rotas); `git diff --check` limpo. Nenhuma dependência nova. Contagens: sections 31, UI 9, total 49 (inalterado). **QLT-002 → VERIFIED.**
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-002 VERIFIED + tabela/totais), `docs/ROADMAP-1000-EVOLUTIONS.md` (023 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 024).

---

## [2026-11-05] — Evolução 022: Landing composition completa (VERIFIED)

- Nova rota `/library/landing` — primeira landing completa montada apenas por composição, sem nenhum component novo. Page Server Component; demo data no consumer; narrativa brand-neutral única, coerente entre as sections (Features e Pricing usam os mesmos planos).
- Composição final: HeroMediaShowcase → LogosStrip → StatsGrid → FeatureComparison → TestimonialsRatingCards → PricingThreeTiers → FaqAccordion → CtaSplitActions → StickyCtaBar → FooterColumns.
- Header omitido após inventário real dos hrefs: os headers existentes usam links root+fragment (`/#...`) que navegam para a home — incompatíveis com navegação local desta rota. FooterColumns reutilizado como está (exigência do roadmap); seus `/#...` continuam sendo links reais para a home.
- Fragmentos locais apenas com consumer real na rota: `#services` (hero, sticky bar) e `#contact` (actions do pricing). Pricing (toggle mensal/anual, `aria-pressed`) e FAQ (accordion, `aria-expanded`) coexistem na mesma página.
- StickyCtaBar validada no document scroll real (computed `sticky`/`bottom 0`; desktop `barBottom 720 = innerHeight`, mobile `667 = 667`) com boundary antes do footer (desktop `barBottom 409 ≤ footerTop 449`; mobile `93 ≤ 133`).
- Mobile 375×667 e desktop 1280×720 validados, zero overflow. +2 testes Playwright. Suíte: 27 testes / 54 execuções — **52 passed + 2 skipped**.
- Lint **0/0**; build **PASS** (20 rotas); `git diff --check` limpo. Nenhuma dependência nova. Contagens: sections 31, UI 9, total 49 (inalterado). QLT-002, QLT-003, QLT-005 e QLT-011 inalterados.
- Documentação atualizada: `docs/ROADMAP-1000-EVOLUTIONS.md` (022 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 023).

---

## [2026-11-05] — Evolução 021: Sticky-column split (VERIFIED)

- Criado `components/sections/features/sticky-column-split.tsx` — `StickyColumnSplit`, nova section no grupo `features`; anti-duplicação confirmada por inventário (nenhuma sticky-column existente; nenhuma section legacy refatorada).
- Section editorial de duas colunas — coluna de contexto à esquerda, conteúdo detalhado à direita; responsiva: mobile em fluxo normal, `md` grid de 2 colunas ainda sem sticky, `lg+` coluna esquerda sticky (`md:self-start lg:sticky lg:top-8`) limitada pelo containing block; Server Component; CSS-only — sem JS de scroll, sem IntersectionObserver, sem scrollspy; sem z-index customizado; sem motion; nenhuma dependência nova.
- Contrato data-driven local (`StickyColumnItem`/`StickyColumnSplitProps`); items semânticos `<article>` com título `h3`; root `<section>`; eyebrow opcional em texto; título em `h2`.
- `/library/features` 1 → 2 entries (nova entry `sticky-column-split`, demo com scroll container próprio e conteúdo posterior que torna o boundary da section observável); `FeatureComparison` intacto; nenhuma rota nova.
- Runtime geométrico validado: `scrollHeight 965 > clientHeight 420`; `deltaTop` relativo ao scroll container — inicial 64px (posição natural), intermediário 32px (sticky engajado exatamente no `top-8`), final −84px (coluna liberada pelo fim do containing block). Mobile: computed `static`, coluna acompanha o scroll (breakpoint CSS), 6 items. Mobile 375×667 e desktop 1280×720, zero overflow.
- +1 teste Playwright (section pelo conteúdo, ancestral rolável, scroll real, mobile sem sticky, desktop sticky com top 32px, geometria relativa ao scroll container, boundary no final, zero overflow). Suíte: 25 testes / 50 execuções — **48 passed + 2 skipped**.
- Lint **0/0**; build **PASS** (19 rotas); `git diff --check` limpo.
- Contagens: sections 31, UI 9, total 49. Rotas: 19 → 19. QLT-002, QLT-003, QLT-005 e QLT-011 inalterados.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (StickyColumnSplit + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (021 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 022).

---

## [2026-11-05] — Evolução 020: Sticky CTA bar (VERIFIED)

- Criado `components/sections/cta/sticky-cta-bar.tsx` — `StickyCtaBar`, nova section no grupo CTA existente; anti-duplicação confirmada por inventário (nenhuma CTA sticky/fixed existente; nenhuma CTA legacy refatorada).
- `position: sticky; bottom: 0` — o comportamento fica limitado pelo containing/scroll block do consumer (não é `fixed`); Server Component; CSS-only — sem scroll listeners, sem visibility state; sem z-index customizado; sem compensação de safe-area; sem motion; nenhuma dependência nova.
- Contrato data-driven local (`StickyCtaAction`/`StickyCtaBarProps`); actions reais pela convenção 001 — interno via `next/link`, protocolo/externo via `<a>`, `Button asChild`; root `<aside>`; mobile-first, horizontal em desktop.
- `/library/cta` 4 → 5 entries (nova entry `sticky-cta-bar`, demo com scroll container próprio da página); nenhuma rota nova; home e `library-shell` intactos.
- Runtime sticky comprovado por geometria: desktop `scrollHeight 521 > clientHeight 420`, mobile `909 > 420`; delta `containerBottom − asideBottom = 0` no início, meio e final do scroll. Validação live 375×667 e 1280×720, zero overflow.
- +1 teste Playwright (aside por conteúdo, computed `sticky`/`bottom 0`, ancestral rolável, scroll real, geometria em múltiplas posições, links reais, zero overflow). Suíte: 24 testes / 48 execuções — **46 passed + 2 skipped**.
- Lint **0/0**; build **PASS** (19 rotas); `git diff --check` limpo.
- Contagens: sections 30, UI 9, total 48. Rotas: 19 → 19. QLT-003, QLT-005 e QLT-011 inalterados.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (StickyCtaBar + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (020 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 021).

---

## [2026-11-04] — Evolução 019: Standardize legacy /library pages (VERIFIED — QLT-010)

- As 7 páginas legacy (`hero`, `about`, `services`, `testimonials`, `pricing`, `contact`, `cta`) migradas para o padrão moderno consolidado da `/library`: `metadata` local, page headers modernos, entries locais tipadas, preview boxes padronizados, labels `Componente: <code>{id}</code>`.
- Tipagem preservada: páginas simples usam `Component`; páginas heterogêneas usam `preview: React.ReactNode` — zero `any`, zero `Record<string, unknown>`, nenhuma abstração global compartilhada.
- Variants, ordem e demo props preservados (Hero 4, About 3, Services 3, Testimonials 4, Pricing 3, Contact 3, CTA 4); zero component novo; components internos intactos; navigation intacta; páginas permanecem Server Components.
- Varredura final: nenhum padrão legacy restante nas 7 páginas — único resíduo (comentário em `layout.tsx`) pertence ao QLT-011, fora do escopo.
- +1 teste Playwright (teste único cobre as 7 páginas migradas: h1, primeiro component id, label `Componente:`, zero overflow). Suíte: 23 testes / 46 execuções — **44 passed + 2 skipped**.
- Validação live nas representativas (hero, testimonials, contact) em 375×667 e 1280×720 — zero overflow.
- Contagens: sections 29, UI 9, total 47 (inalterado). Rotas: 19 → 19.
- Lint **0/0**; build **PASS** (19 rotas); `git diff --check` limpo.
- Findings: **QLT-010 VERIFIED** (100% dos casos migrados). QLT-002, QLT-003, QLT-005 e QLT-011 inalterados.
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-010 VERIFIED + tabela/totais), `docs/ROADMAP-1000-EVOLUTIONS.md` (019 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 020).

---

## [2026-11-04] — Evolução 018: FAQ (VERIFIED)

- Criado `components/sections/faq/faq-accordion.tsx` — `FaqAccordion`, novo grupo `faq`; data-driven; Server Component; primeiro consumer real do Accordion (017).
- `type="single"` + `collapsible` — uma resposta por vez, item aberto pode colapsar; nenhum state wrapper próprio; nenhuma dependência nova; Accordion primitive intacto.
- Nova rota `/library/faq` (Server Component) + link "FAQ" na navegação da library; demo genérica com 6 perguntas; visual editorial neutro; sem Card por item; sem motion adicional.
- Runtime validation da Evolução 017 concluída nesta evolução (deliberadamente reservada pela 017): mouse, open/close, single, collapsible, `aria-expanded`, `aria-controls`, Enter/Space/setas/Home/End, focus-visible, Chevron, reduced motion, heading hierarchy.
- Validação live 375×667 (FAQ funcional, tap target adequado, respostas sem corte, chevron, foco, zero overflow) e 1280×720 (comportamento completo, teclado, foco, zero overflow).
- +2 testes Playwright (aria-expanded/aria-controls/painel associado/single/collapsible; Enter/Space/ArrowDown/ArrowUp/Home/End/reduced motion/Chevron-state). Suíte: 22 testes / 44 execuções — **42 passed + 2 skipped**.
- Contagens: sections 28→29, total 46→47 (UI 9 inalterado). Rotas: 18→19.
- Lint **0/0**; build **PASS** (19 rotas); `git diff --check` limpo.
- Findings: QLT-005 inalterado (nasce data-driven, não remove ocorrência legacy); QLT-010 inalterado (Evolução 019); QLT-003 n/a.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada FaqAccordion + nota do Accordion + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (018 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 019).

---

## [2026-11-04] — Evolução 017: Accessible Accordion (technical VERIFIED)

- Criado `components/ui/accordion.tsx` — novo UI primitive compound de disclosure acessível, baseado em `@radix-ui/react-accordion` (^1.3.1, dependência aprovada no Plan).
- Exatamente 4 exports públicos: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` — o `Header` do Radix permanece interno ao Trigger (sem export).
- API nativa do Radix preservada: `type="single"` (com `collapsible`) / `type="multiple"`; controlled (`value`/`onValueChange`) e uncontrolled (`defaultValue`); nenhum state wrapper próprio.
- Client Component (`"use client"` somente no primitive); keyboard semantics e ARIA (`aria-expanded`, associação Trigger/Content) fornecidos pelo Radix, sem handlers customizados; focus-visible coerente com Button.
- `ChevronDown` decorativo com `aria-hidden="true"` explícito: rotação de 180° controlada pelo `data-state` do Trigger — a rotação acontece também com reduced motion (instantânea); apenas a transição usa `motion-safe` (convenção da Evolução 012). Content sem animação, spacing neutro, `overflow-hidden`; visual propositalmente mínimo.
- `data-slot`s (`accordion`/`accordion-item`/`accordion-trigger`/`accordion-content`); `className` via `cn()` nos quatro exports.
- Nenhum consumer, nenhuma rota nova, nenhum teste Playwright novo — a validação visual e de interação em browser será realizada na Evolução 018 (FAQ), primeiro consumer real; precedente Avatar 008→009.
- Contagens: UI 8→9, total 45→46 (compound primitive = 1 unidade; sections 28 inalterado).
- Lint **0/0**; build **PASS** (18 rotas); Playwright **38 passed + 2 skipped** (20 testes / 40 execuções, inalterado); `git diff --check` limpo.
- Findings: nenhum.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada + exports + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (017 VERIFIED — technical), `memory-bank/CURRENT-STATE.md` (próxima execução: 018).

---

## [2026-11-04] — Evolução 016: Pricing com toggle (VERIFIED)

- `PricingThreeTiers` evoluído (decisão anti-inflação: nenhum componente novo, nenhuma variante nova, contagem inalterada — sections 28, UI 8, total 45).
- Contrato data-driven (`PricingInterval`/`PricingAction`/`PricingPlan`/`PricingThreeTiersProps` — tipos locais); Client Component justificado (estado do intervalo); toggle mensal/anual via `role="group"` com botões `aria-pressed` (selecionado = default, não selecionado = outline), teclado nativo, estado inicial mensal.
- Preços como strings completas fornecidas pelo consumer, sem cálculo comercial no componente; `featured` controla apenas o destaque do card; `action.variant` é a fonte da variant do CTA; CTAs como links reais (convenção 001); features `string[]`; sem Badge forçado, sem `aria-live`, sem motion novo, nenhuma dependência nova.
- Consumers: Variação 01 da `/library/pricing` e a home. A home foi identificada durante o build como segunda consumidora real; a solução final manteve o contrato obrigatório, moveu a copy/dados anteriormente internos para a home e nenhuma default data foi reintroduzida no componente; ambas as páginas continuam Server Components.
- Validação live em 4 cenários — library 375×667, library 1280×720, home 375×667, home 1280×720: toggle funcional nos dois sentidos, preços corretos por período, CTAs reais, featured preservado, cards empilhados no mobile, zero overflow nos quatro cenários.
- +1 teste Playwright (grupo por accessible name, `aria-pressed` inicial, troca mensal→anual→mensal com preços, CTA com href real). Suíte: 20 testes / 40 execuções — **38 passed + 2 skipped**.
- Lint **0/0**; build **PASS** (18 rotas); `git diff --check` limpo.
- Findings: QLT-003 contribuído (evidência recalculada: 10→9 arquivos), continua aberto; QLT-005 contribuído (componente migrou para o contrato), continua aberto; QLT-010 intocado (Evolução 019).
- Documentação atualizada: `QUALITY-REVIEW.md` (evidências de QLT-003/QLT-005), `docs/COMPONENT-CATALOG.md` (entrada do PricingThreeTiers + contrato), `docs/ROADMAP-1000-EVOLUTIONS.md` (016 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 017).

---

## [2026-11-04] — Evolução 015: Labels dos formulários existentes (VERIFIED — QLT-008)

- Corrigidos os 3 contact forms legados (`contact-simple`, `contact-split`, `contact-details`): **10 labels** agora com `<label htmlFor>` e **10 campos** com `id` correspondente — associação programática 1:1 restaurada (WCAG 3.3.2 / 1.3.1).
- IDs determinísticos e prefixados por variant (`contact-simple-*`, `contact-split-*`, `contact-details-*`), únicos entre as 3 variants na mesma página.
- Server Components preservados; nenhum `"use client"`; nenhum hook; zero mudança visual; zero comportamento novo; nenhum `name`/`required`/ARIA adicionada; placeholders e copy preservados.
- Os `<section id="contact">` duplicados são pré-existentes e continuam — fora do escopo da Evolução 015.
- +1 teste Playwright abrangente (as 10 associações via escopo semântico pelos headings, `getByLabel`, `htmlFor`/`id`, tipos de campo, foco por clique no label, unicidade dos 10 IDs). Suíte: 19 testes / 38 execuções — **36 passed + 2 skipped**.
- Validação live: 375×667 e 1280×720 — label click foca o campo correto, visual preservado, overflow 0.
- Lint **0/0**; build **PASS** (18 rotas); `git diff --check` limpo.
- Findings: **QLT-008 VERIFIED** (100% dos casos corrigidos); QLT-004 continua aberto; QLT-010 continua aberto (Evolução 019).
- Documentação atualizada: `QUALITY-REVIEW.md` (QLT-008 VERIFIED + tabela/totais), `docs/COMPONENT-CATALOG.md` (observações das 3 sections), `docs/ROADMAP-1000-EVOLUTIONS.md` (015 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 016).

---

## [2026-11-04] — Evolução 014: Newsletter com estados (VERIFIED)

- Criada `components/sections/newsletter/newsletter-form.tsx` — `NewsletterForm`, novo grupo `newsletter`, primeira section funcional de form do Lab; Client Component justificado (estado, `useId`, submit handler, callback); contrato data-driven com callback externo `onSubmit` (union `{ success: true } | { success: false; message? }`; exceções tratadas com fallback `errorMessage`, nunca `exception.message`); nenhum backend acoplado.
- Estados idle/submitting/success/error: submitting desabilita input/button, troca o label (`submittingLabel`) e marca o form com `aria-busy`; success limpa o campo; error preserva o valor; editar após success/error volta para idle; retry permitido.
- Acessibilidade: label real visível com `htmlFor`/`useId`; live region persistente única `role="status"` (`aria-live="polite"`, `aria-atomic`); `aria-invalid`/`aria-describedby` somente no erro.
- Nova rota `/library/newsletter` (Server Component) com client wrapper apenas de showcase (fora do catálogo) e link "Newsletter" na nav da library; demo determinística (delay ~400ms; `erro@*` → erro, demais válidos → sucesso); sem Skeleton/Separator forçados; sem motion novo.
- Validação live: 375×667 (form empilhado) e 1280×720 (input+button inline, feedback abaixo) — feedback quebra corretamente, overflow 0.
- +2 testes Playwright (success com submitting/disabled/label de envio/campo limpo; error com `aria-invalid`/`aria-describedby`, edição que limpa o erro e retry até success). Suíte: 18 testes / 36 execuções — **34 passed + 2 skipped**.
- Contagens: sections 27→28, total 44→45 (UI 8 inalterado).
- Lint **0/0**; build **PASS** (18 rotas); `git diff --check` limpo.
- Findings: 014 contribui para QLT-004 (comportamento mínimo de form estabelecido), que **permanece aberto** (os 3 contact forms legados seguem sem comportamento); QLT-008 **permanece aberto** (nasce correta por construção; legado destinado à 015).
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (grupo Newsletter + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (014 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 015).

---

## [2026-11-02] — Evolução 013: Separator + Skeleton (VERIFIED)

- Criado `components/ui/separator.tsx` — `Separator`, novo primitive com implementação nativa (zero dependências), Server Component, único `<div>`; orientação `horizontal` (default) / `vertical`; `decorative=true` por padrão (modo decorativo sem `role`/`aria-orientation`); modo semântico (`decorative=false`) com `role="separator"` + `aria-orientation` derivado de `orientation`; `data-slot`/`data-orientation`; `bg-border`; a precedência das props do Separator foi ajustada para preservar `decorative`/`orientation` como fonte de verdade dos atributos controlados.
- Criado `components/ui/skeleton.tsx` — `Skeleton`, novo primitive visual de loading, Server Component; `React.ComponentProps<"div">` com dimensões definidas pelo consumer via `className`; `bg-muted` + `rounded-md`; `motion-safe:animate-pulse` (reduced motion → estático, convenção Motion da 012); sem `role="status"`/`aria-live`/`aria-busy` automáticos — anunciar loading é responsabilidade do consumer/container.
- Nenhum consumer artificial, nenhuma rota nova, nenhum teste novo.
- Contagens: UI 6→8, total 42→44 (sections 27 inalterado).
- Lint **0/0**; build **PASS** (17 rotas); Playwright **30 passed + 2 skipped** (16 testes / 32 execuções, inalterado); `git diff --check` limpo.
- Findings: nenhum.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entradas Separator/Skeleton + contagens), `docs/ROADMAP-1000-EVOLUTIONS.md` (013 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 014).

---

## [2026-11-02] — Evolução 012: Motion pass (VERIFIED)

- Motion pass controlado: exatamente 2 componentes existentes alterados, nenhum componente novo, nenhuma dependência nova, nenhuma abstração de motion criada.
- `HeroMediaShowcase`: entrance discreto (fade + pequeno translate-y) via CSS/tw-animate-css já instalado, aplicado ao container principal.
- `TestimonialsRatingCards`: microinteraction de hover com translate-y mínimo + shadow discreto.
- Todo motion novo protegido por `motion-safe`; reduced motion validado — conteúdo aparece diretamente no estado final, sem animação e sem transform residual.
- Server Components preservados; nenhum Client Component novo.
- `MobileNav` deliberadamente excluído desta evolução (montagem condicional produziria animação assimétrica).
- Validação live: 375×667 e 1280×720 — entrance/hover funcionando, conteúdo íntegro, hover libera sem ficar preso, overflow 0 em todos os casos.
- Adicionado 1 teste Playwright de reduced motion (HeroMediaShowcase visível com `animationName` computado sem animação). Suíte: 16 testes / 32 execuções — **30 passed + 2 skipped** (skips intencionais mobile-only da 007).
- Lint **0/0**; build **PASS** (17 rotas); `git diff --check` limpo.
- Findings: nenhum.
- Documentação atualizada: `docs/DESIGN-SYSTEM.md` (nova seção Motion — princípio, hierarquia tecnológica, reduced motion obrigatório, durações preferenciais, propriedades, padrões que exigem justificativa, Server Components), `docs/COMPONENT-CATALOG.md` (observações de motion nas entradas alteradas — contagens inalteradas 27/6/42), `docs/ROADMAP-1000-EVOLUTIONS.md` (012 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 013).

---

## [2026-10-31] — Evolução 011: Feature Comparison (VERIFIED)

- Criado o novo grupo `components/sections/features/` — `feature-comparison.tsx` (`FeatureComparison`), Server Component, data-driven, primeiro membro do grupo.
- Contrato: `ComparisonValue = boolean | string`; `ComparisonOption {id, label}`; `ComparisonFeature {label, values: Record<string, ComparisonValue>}` com `values` keyed pelo id da opção; `FeatureComparisonProps` com `eyebrow?`/`title`/`description?`/`options`/`features` (tipos locais, sem `className` público).
- Tabela HTML semântica real: `Recurso` como primeiro column header explícito, `scope="col"`/`scope="row"`; booleanos via `Check`/`X` Lucide `aria-hidden` com textos acessíveis via sr-only (Incluído/Não incluído); strings renderizadas como dados; valor ausente com representação própria distinta de `false` (`—` + sr-only "Não informado").
- Server Component; CSS-only responsive; sem pricing, sem CTA, sem highlight, sem feature groups, sem tooltip; nenhuma dependência nova.
- Mobile com scroll horizontal interno controlado: o wrapper da tabela usa contexto posicionado (`relative`) junto ao `overflow-x-auto` para manter os elementos `sr-only` absolutamente posicionados dentro do contexto de clipping/scroll correto — o scroll permanece interno e o documento não recebe overflow horizontal (não generalizado como regra global).
- Validação live: 375×667 (page overflow 0; scroll interno testado e utilizável; label longo quebra corretamente; sem clipping indevido) e 1280×720 (page overflow 0; 3 opções alinhadas; tabela íntegra; sem scroll horizontal desnecessário).
- Nova rota `/library/features` (padrão atual do showcase, demo tipada) + link "Features" adicionado ao menu da library (após Services, antes de Logos).
- Adicionado 1 teste Playwright ao smoke (tabela semântica, header Recurso, Essencial/Profissional/Completo, valor textual, estados acessíveis Incluído/Não incluído/Não informado). Suíte: 15 testes / 30 execuções — **28 passed + 2 skipped** (skips intencionais mobile-only da 007).
- Lint **0/0**; build **PASS** (17 rotas); `git diff --check` limpo.
- Findings: nenhum — a section nova já nasce data-driven e a página já nasce no padrão atual (QLT-005 e QLT-010 não reduzem ocorrências legadas).
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (grupo Features + contagens 27/42), `docs/ROADMAP-1000-EVOLUTIONS.md` (011 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 012).

---

## [2026-10-26] — Evolução 010: HeroCenterCta data-driven (VERIFIED)

- `components/sections/hero/hero-center-cta.tsx` migrada para o contrato — mesmo componente, sem redesign; toda a copy e os CTAs hardcoded saíram do componente.
- Contrato: `HeroCenterAction`/`HeroCenterCtaProps` (tipos locais, sem shared type); `title` obrigatório; `description?`, `supportingText?` e `actions?` opcionais; sem eyebrow; sem `className` público; sem props cosméticas.
- Server Component preservado; `Button asChild` com links reais — internos via `next/link`, protocolos/externos via `<a>` (convenção 001/003); uso típico de 1–2 actions (ausente/vazio → sem bloco).
- Demo movida para `/library/hero` (consumer real, constante tipada); os dois botões falsos da Hero viraram links reais; CTA interno da demo ajustado para "Ver conteúdos" → `/blog` (coerência de destino).
- Adicionado 1 teste Playwright focado (Hero renderizada via contrato: heading + CTA `mailto:` + CTA `/blog`). Suíte: 14 testes / 28 execuções — **26 passed + 2 skipped** (skips intencionais mobile-only da 007).
- Validação live: 375×667 (title, description, 2 CTAs como links, wrapping correto, supporting text, zero elementos vazios, zero overflow) e 1280×720 (layout central, typography/spacing preservados, zero overflow).
- Lint **0/0**; build **PASS** (16 rotas); `git diff --check` limpo.
- Findings: QLT-003 recebe correção real (hero-center-cta removida da evidência — 11→10 ocorrências, permanece aberto); QLT-005 recebe mais uma contribuição (permanece aberto); QLT-010 intocado (reservado para a 019).
- Documentação atualizada: `QUALITY-REVIEW.md` (evidência do QLT-003), `docs/COMPONENT-CATALOG.md` (entrada HeroCenterCta → data-driven), `docs/ROADMAP-1000-EVOLUTIONS.md` (010 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 011).

---

## [2026-10-25] — Evolução 009: Review cards com rating (VERIFIED)

- Criado `components/sections/testimonials/testimonials-rating-cards.tsx` — `TestimonialsRatingCards`, Server Component, data-driven, quarta variante do grupo testimonials e estruturalmente distinta das três legadas (rating + avatar + review cards).
- Contrato: `ReviewItem`/`ReviewAvatar`/`TestimonialsRatingCardsProps` (tipos locais); `items` obrigatório; `avatar` obrigatório por item (`src` opcional, `fallback` obrigatório, sem geração automática de initials); `role` opcional; sem `className` público.
- Rating inteiro 1–5 com normalização defensiva; exatamente 5 estrelas Lucide; accessible name no container `N de 5 estrelas`; ícones `aria-hidden`; semântica `article`/`blockquote`/`footer`; layout 1 coluna mobile / 3 colunas desktop; sem motion; sem ações interativas.
- Primeiro consumer real do `Avatar` (008), sem alterar sua API: imagem válida (data URL SVG inline) carregou; src quebrado acionou `AvatarFallback`; sem src renderizou `AvatarFallback` direto. **Avatar 008 — validação visual image/fallback concluída pela Evolução 009.**
- Variação 04 adicionada à `/library/testimonials` no padrão atual da página (sem antecipar a migração da 019), com demo tipada na página cobrindo os três casos do Avatar.
- Adicionados 3 testes Playwright focados ao smoke (rating acessível; fallback por src quebrado; imagem válida carregada). Suíte: 13 testes / 26 execuções — **24 passed + 2 skipped** (skips intencionais mobile-only da 007), confirmado em duas execuções consecutivas.
- Validação live: 375×667 (3 cards em 1 coluna, ratings íntegros, Avatar válido, fallback por erro, fallback sem src, role opcional, zero overflow) e 1280×720 (3 colunas, cards/ratings/Avatar íntegros, zero overflow).
- Lint **0/0**; build **PASS** (16 rotas); `git diff --check` limpo.
- Findings: nenhum. 009 contribui para a estratégia de migração gradual de QLT-005 (permanece aberto); QLT-010 segue reservado para a Evolução 019.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada + contagem 41), `docs/ROADMAP-1000-EVOLUTIONS.md` (009 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 010).

---

## [2026-10-23] — Evolução 008: Avatar (VERIFIED)

- Criado `components/ui/avatar.tsx` — `Avatar`, UI primitive baseado em `@radix-ui/react-avatar` (^1.3.1, dependência nova aprovada no Plan — decisão localizada do primitive, sem DEC global), Client Component ("use client"), API composicional com exatamente 3 exports: `Avatar` (Root), `AvatarImage`, `AvatarFallback`.
- Tamanho base único (`size-10` no Root); `className` + `data-slot` (`avatar`/`avatar-image`/`avatar-fallback`) nos três — padrões reais dos primitives locais (`cn()`, tokens); sem CVA, sem size variants.
- Imagem com `object-cover`; fallback com tokens existentes (`bg-muted`, `text-muted-foreground`) — comportamento image/fallback fornecido pelo Radix (sem máquina de estado própria no projeto); conteúdo do fallback e `alt` fornecidos pelo consumer; sem geração automática de iniciais; sem status/group; sem interatividade própria.
- Sem consumer artificial — nenhuma página/demo criada; a validação visual image → fallback será realizada na Evolução 009, primeiro consumer real do Avatar.
- Lint **0/0**; build **PASS** (16 rotas); e2e **18 passed + 2 skipped**; `git diff --check` limpo.
- Findings: nenhum.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada + contagem 40), `docs/ROADMAP-1000-EVOLUTIONS.md` (008 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 009).

---

## [2026-10-20] — Evolução 007: Mobile nav acessível (VERIFIED — QLT-006)

- Criado `components/site/headers/mobile-nav.tsx` — `MobileNav`, Client Component (`useState`/`useId`/`useRef`/`useEffect` com cleanup), contrato `MobileNavLink`/`MobileNavProps` (somente `links` obrigatório) — primeiro componente interativo compartilhado do laboratório.
- Toggle: `Button` real (ghost, icon-lg) com lucide `Menu`/`X`, `aria-label` dinâmico ("Abrir menu"/"Fechar menu"), `aria-expanded`, `aria-controls` via `useId` (ids únicos por instância, sem duplicar no DOM).
- Painel: landmark `<nav aria-label="Navegação principal">` condicional com `ul[role="list"]` (decisão do Plan — painel preserva semântica de navegação); fecha pelo botão, `Escape` (devolve foco ao botão) e clique fora; sem focus trap, sem Sheet, sem portal; visível somente abaixo de `md`.
- Modificados `header-basic.tsx` (MobileNav no grupo direito, depois do CTA — hamburger é o elemento mais à direita, garantindo o painel dentro da viewport em 375px; CTA permanece fora do menu) e `header-with-topbar.tsx` (MobileNav na linha principal; topbar intacta). `header-centered` reavaliado e intencionalmente mantido (flex-wrap funciona; sem hamburger).
- Adicionados 2 testes Playwright focados ao `tests/smoke.spec.ts` (mobile-only, pulam o project desktop): abrir por teclado → `aria-expanded`/`aria-controls` → painel landmark com links → `Escape` fecha e devolve foco; abrir por clique → clique fora fecha. Suíte: 10 testes / 20 execuções.
- Validação live: 375×667 (painel dentro da viewport — left 87→right 311 no Basic, left 86→right 310 no Topbar; ids únicos; independência de estado entre instâncias; link fecha menu e navega; active state preservado; zero overflow) e 1280×720 (botão mobile invisível, painel inexistente, nav desktop preservada, zero overflow).
- Lint **0/0**; build **PASS** (16 rotas); e2e **18 passed + 2 skipped** (20 execuções; skips intencionais dos testes mobile-only no project desktop).
- **QLT-006 → VERIFIED** no `QUALITY-REVIEW.md` (seção + tabela de prioridade P2 + total).
- Documentação atualizada: `QUALITY-REVIEW.md`, `docs/ROADMAP-1000-EVOLUTIONS.md` (007 VERIFIED), `docs/COMPONENT-CATALOG.md` (MobileNav + contagem 39), `memory-bank/CURRENT-STATE.md` (próxima execução: 008).

---

## [2026-10-19] — Evolução 006: `aria-label` nas navegações (VERIFIED — QLT-007)

- `aria-label="Navegação principal"` adicionado nos `<nav>` dos 3 headers (`header-basic`, `header-centered`, `header-with-topbar`); `aria-label="Navegação da biblioteca"` no `<nav>` do `library-shell` — exatamente os 4 `<nav>` do escopo, rótulos em pt-BR aprovados no Plan.
- `<nav>` já é landmark nativo — apenas o nome acessível faltava; nenhum outro ARIA adicionado; nada visual mudou; tab order inalterado.
- Rótulos confirmados na árvore de acessibilidade em `/` (HeaderCentered ativo), `/library/headers` (os 3 previews) e `/library/stats` (shell ativo).
- Lint **0/0**; build **PASS** (16 rotas); e2e **16/16** (suíte inalterada — smoke de navegação por role/texto continua verde).
- **QLT-007 → VERIFIED** no `QUALITY-REVIEW.md` (seção + tabela de prioridade P3 + total).
- Documentação atualizada: `QUALITY-REVIEW.md`, `docs/ROADMAP-1000-EVOLUTIONS.md` (006 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 007).

---

## [2026-10-19] — Evolução 005: Stats / métricas (VERIFIED)

- Criado `components/sections/stats/stats-grid.tsx` — `StatsGrid`, Server Component (sem `"use client"`), data-driven, seguindo o contrato exemplar da Evolução 001.
- Contrato: `StatItem = { value, label, description? }` (tipo local) + `StatsGridProps = { eyebrow?, title?, description?, items }` — `items` obrigatório; sem `className` público; sem props cosméticas.
- Primeiro consumo real do `Badge` (004): `eyebrow` renderiza via `<Badge variant="secondary">` centralizado no header — requisito explícito do roadmap.
- Lista: `ul[role="list"]` em `grid grid-cols-2 gap-8 md:grid-cols-4`; `li` por item com value (`text-3xl/4xl font-bold tabular-nums`) + label + description opcional; key `value-label`; tokens apenas; sem motion (reservado para a 012).
- Criada `app/library/stats/page.tsx` no padrão atual do showcase (metadata, array tipado, preview, label code) — demo fornecida pela página com 4 métricas conceituais; inclui value longo `R$ 2 mi` para validar o grid de 2 colunas em 375px.
- Modificado `components/sections/library-shell.tsx` — link "Stats" adicionado ao menu após "Logos" (+1 linha).
- Responsivo (375×667: grid 2×2, value longo sem truncamento, gap 32px, sem overflow; 1280×720: 4 colunas, sem overflow); acessível (h2, `ul[role=list]`, Badge nativo, tokens, sem ARIA gratuito).
- Lint **0/0**; build **PASS** (16 rotas); e2e **16/16** (suíte inalterada).
- Findings: nenhum.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada + contagem 38), `docs/ROADMAP-1000-EVOLUTIONS.md` (005 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 006). `docs/DESIGN-SYSTEM.md`: não alterado.

---

## [2026-10-18] — Evolução 004: Badge (VERIFIED)

- Criado `components/ui/badge.tsx` — `Badge`, UI primitive, Server Component (sem `"use client"`), `<span>` não interativo por conceito.
- API: `React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>`; `defaultVariants: { variant: "default" }`; `data-slot="badge"`; `className` combinado via `cn()` — padrões reais dos primitives locais (button/card/input/textarea), sem cópia da web.
- Variantes (decisão do Plan): `default`, `secondary`, `outline` — somente tokens, sem cor hardcoded; sem `destructive` por enquanto.
- Sem sizes, sem `asChild`/Radix Slot, sem hover próprio, sem motion (reservado para a 012); sem dependência nova; sem shadcn CLI.
- Sem página no `/library` — igual aos demais primitives; verificação visual quando consumido pela 005/009.
- Lint **0/0**; build **PASS** (15 rotas); e2e **16/16** (suíte inalterada).
- Findings: nenhum.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada + contagem 37), `docs/ROADMAP-1000-EVOLUTIONS.md` (004 VERIFIED), `memory-bank/CURRENT-STATE.md` (próxima execução: 005). `docs/DESIGN-SYSTEM.md`: não alterado.

---

## [2026-10-17] — Evolução 003: Hero Media Showcase (VERIFIED)

- Criado `components/sections/hero/hero-media-showcase.tsx` — `HeroMediaShowcase`, Server Component (sem `"use client"`), data-driven, seguindo o contrato exemplar da Evolução 001.
- Contrato: `HeroAction` (tipo local, sem abstração compartilhada prematura com `CtaAction`) + `HeroMediaShowcaseProps` — `title` obrigatório; `eyebrow`/`description`/`actions`/`mediaCaption` opcionais; sem `className` nem props cosméticas.
- Composição **vertical/showcase** (decisão do Plan, anti-inflação com `hero-primary`): conteúdo editorial centralizado no topo (eyebrow → h1 → descrição → actions) + media frame dominante full-width abaixo + legenda opcional — nenhuma coluna lateral de mídia.
- Media frame estruturalmente fixo: mock de browser/dashboard em HTML + Tailwind + tokens (chrome com dots, sidebar, stat cards, gráfico de barras, linhas) — sem imagem, sem asset, sem vídeo, sem ReactNode/render-prop, sem texto interno, sem `aria-*`/`role` gratuitos; legenda via `figcaption` (filho direto do `figure`).
- Actions via `Button asChild`: internos via `next/link`, protocolos/externos via `<a>` (padrão 001); sem motion (reservado para a Evolução 012).
- Modificado `app/library/hero/page.tsx` — constante local tipada `heroMediaShowcaseDemo` + bloco "Variante 04 · Showcase vertical com media frame" no padrão atual da página (página não reconstruída; QLT-010 segue na 019).
- Responsivo (375×667 e 1280×720 sem overflow, ordem DOM natural; media ≈ 1,9× a altura do conteúdo no desktop); acessível (h1, links reais, `figure`/`figcaption`, tokens, foco nativo do Button).
- Lint **0/0**; build **PASS** (15 rotas); e2e **16/16** (suíte inalterada — opção A, smoke novo na 025).
- Findings: nenhum.
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada + contagem 36), `docs/ROADMAP-1000-EVOLUTIONS.md` (003 VERIFIED, renomeada para Hero Media Showcase), `memory-bank/CURRENT-STATE.md` (próxima execução: 004). `docs/DESIGN-SYSTEM.md`: não alterado (aplica o padrão já documentado).

---

## [2026-10-16] — Evolução 002: Logos / Social Proof Strip (VERIFIED)

- Criado `components/sections/logos/logos-strip.tsx` — `LogosStrip`, Server Component (sem `"use client"`), data-driven, seguindo o contrato exemplar da Evolução 001.
- Contrato mínimo: `LogoItem = { name }` via `items` obrigatório; `title` opcional; sem imagem, links, motion, `className` ou props cosméticas (suporte a imagem/links fica para evolução futura somente com demanda real).
- Wordmarks tipográficos em `<ul role="list">` com `<li>` por marca; flex-wrap centralizado; tokens apenas.
- Criada `app/library/logos/page.tsx` no padrão atual do showcase (metadata, array tipado, preview, label code) — demo fornecida pela página.
- Modificado `components/sections/library-shell.tsx` — link "Logos" adicionado ao menu (+1 linha).
- Responsivo (375 e 1280 sem overflow); acessível (h2, `ul[role=list]`, texto real, sem ARIA desnecessário).
- Lint **0/0**; build **PASS** (15 rotas); e2e **16/16** (suíte inalterada).
- Findings: nenhum (segundo caso de uso do contrato da 001).
- Documentação atualizada: `docs/COMPONENT-CATALOG.md` (entrada + contagem 35), `docs/ROADMAP-1000-EVOLUTIONS.md` (002 VERIFIED).

---

## [2026-10-15] — Evolução 001: CTA Split Actions data-driven + contrato exemplar (VERIFIED)

- Criado `components/sections/cta/cta-split-actions.tsx` — `CtaSplitActions`, Server Component (sem `"use client"`), data-driven, sem conteúdo hardcoded.
- Primeiro contrato de props do laboratório: `CtaAction` + `CtaSplitActionsProps` (`title` e `actions` obrigatórios; `eyebrow`/`description`/`supportingText` opcionais; `variant` restrito a `default | outline`; sem props cosméticas).
- Coluna editorial + painel de conversão; estruturalmente distinto do `cta-split.tsx` legado (caso de uso: decisão/conversão).
- Links internos via `next/link`; protocolos/externos via `<a>`; key das actions por `href + label`.
- Demo fornecida pela página `app/library/cta/page.tsx` (constante local tipada) — 4º bloco adicionado, página não reconstruída.
- Responsivo (1 coluna em 375, 2 colunas em 1280, sem overflow); acessível (h2, links reais, foco, tokens, sem ARIA desnecessário).
- Lint **0/0**; build **PASS**; e2e **16/16**.
- Findings: QLT-005 **PARCIAL** (início do padrão), QLT-003 **PARCIAL** (actions do exemplar).
- Documentação atualizada: `docs/DESIGN-SYSTEM.md` (padrão de contrato), `docs/COMPONENT-CATALOG.md` (entrada + contagem 34), `docs/ROADMAP-1000-EVOLUTIONS.md` (001 VERIFIED).

---

## [2026-10-15] — Roadmap oficial das 1000 evoluções (documental)

- Criado `docs/ROADMAP-1000-EVOLUTIONS.md` — fonte de verdade do roadmap evolutivo.
- Distribuição macro por áreas somando exatamente 1000 (direcional, rebalanceável entre lotes).
- Primeiro lote 001–025 detalhado; marcos 100/250/500/750/1000 descritos por maturidade.
- Estratégia de lotes de ~25 com reavaliação ao fim de cada lote e quality review maior a cada ~100 registrada no documento.
- `PROJETO.md` e `memory-bank/CURRENT-STATE.md` atualizados minimamente (referência ao roadmap oficial; lote ativo e próxima execução).
- **Nenhuma evolução implementada nesta mudança** — somente documentação.

---

## [2026-10-14] — Playwright mínimo pré-rotina (VERIFIED)

- `@playwright/test` **1.64.1** instalado (devDependency — única dependência nova).
- Navegador: **Chromium somente**.
- Criado `playwright.config.ts`: `testDir: ./tests`, `baseURL: http://localhost:3000`, `webServer` com `npm run dev` (`reuseExistingServer: !CI`, timeout 120000).
- Criado `tests/smoke.spec.ts`: **8 smoke tests** (`/`, `/blog` listagem, post de slug válido, slug inexistente/404, `/library` redirect, `/library/headers`, `/library/footers`, navegação home → blog).
- **Dois projects:** desktop (1280×720) e mobile (375×667).
- Script `npm run test:e2e` adicionado; `.gitignore` com `/test-results/` e `/playwright-report/`.
- **16/16** (8 testes × 2 projects) em **duas execuções consecutivas**, sem retries.
- Lint **0 errors / 0 warnings**; build **PASS**.
- **Infraestrutura Playwright pré-rotina VERIFIED** (DEC-006 executada).
- Não incluído (posterior): visual regression, CI, Firefox, WebKit.

---

## [0.1.0] — 2026-09-30

### Fundação

- Criada a fundação documental da FASE 2.
- Documentação criada:
  - `AGENTS.md` — ponto de entrada para Agents.
  - `.github/copilot-instructions.md` — instruções para GitHub Copilot.
  - `README.md` — reescrito para GitHub Template.
  - `PROJETO.md` — visão do produto.
  - `docs/ARQUITETURA.md` — arquitetura real atual.
  - `docs/DESIGN-SYSTEM.md` — sistema de design existente.
  - `docs/COMPONENT-CATALOG.md` — inventário de componentes (33).
  - `docs/DEFINITION-OF-DONE.md` — critérios de evolução concluída.
  - `memory-bank/CURRENT-STATE.md`, `DECISIONS.md`, `CHANGELOG.md`.
- Decisões aprovadas: DEC-001 a DEC-010.

### Conhecido (não corrigido nesta fase)

- `app/(site)/blog/[slug]/page.tsx` vazio quebra o `next build`. **RESOLVIDO** via QLT-001 (ver abaixo).

### Correções

- **QLT-001** (P0): Implementação da rota dinâmica `/blog/[slug]`
  - Criado `lib/blog.ts` com fonte de dados compartilhada
  - Implementado busca por slug com `getPostBySlug()`
  - Implementado `notFound()` para slugs inexistentes
  - Corrigido href para formato público `/blog/${slug}`
  - Listagem agora consome fonte compartilhada
  - Rota dinâmica consome mesma fonte compartilhada
  - **Testes:** lint PASS, build PASS, runtime 200/404 verificados

- **QLT-012** (P3): Removidos 5 imports não utilizados
  - `app/(site)/layout.tsx`: `FooterColumns`
  - `app/(site)/page.tsx`: `AboutTimeline`, `CtaBanner`, `HeroCenterCta`, `ServicesSplitWithHighlight`
  - 2 arquivos modificados, 5 linhas removidas, JSX preservado
  - **Testes:** ESLint 0 errors / 0 warnings, build PASS
  - **QLT-012 VERIFIED**

### Novo finding

- **QLT-013** (P2): Datas date-only podem exibir o dia anterior por conversão de timezone
  - Evidência: `2025-11-01` renderizou como `31/10/2025` durante verificação runtime
  - Causa: `new Date(post.date).toLocaleDateString("pt-BR")` interpreta date-only como UTC
  - **Não corrigido** nesta fase — registrado para tratamento futuro
