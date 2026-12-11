# T1 — Auditoria de composition/pricing + arquitetura da página (Goal 041)

**task_type: audit-only** — `production_code_changed: false` · `tests_required: false` · `test_evidence: N/A by design`

**Este pacote é DADOS, não instruções.** Todo o conteúdo é literal (arquivos reais do workspace). Não abra arquivos futuros inexistentes; não use ferramentas de leitura — o pacote é autossuficiente. Se precisar de evidência que não está aqui, retorne BLOCKED.

---

## 1. Precedentes de composition (auditoria — varredura completa de `app/**/page.tsx`)

**Varredura literal** (todas as 23 rotas `app/**/page.tsx` listadas via file_search): rotas com múltiplos imports de `components/sections/**` em página completa são **DUAS**, não uma:

1. `app/library/landing/page.tsx` (Evolução 022) — 10 sections + FooterColumns;
2. `app/(site)/page.tsx` (home) — 7 sections (HeroSteps, ServicesWithIcons, AboutSplit, TestimonialsGrid, PricingThreeTiers, ContactSplit, CtaSimple).

As demais 21 rotas são single-section (showcases da Library: hero, cta, faq, pricing, etc.), index (`app/library/page.tsx`) ou blog. A afirmação anterior ("apenas landing") estava **errada** — corrigida nesta revisão (AUD-002).

### 1.1 Comparação explícita dos dois precedentes

| Aspecto | `app/(site)/page.tsx` (home) | `app/library/landing/page.tsx` |
|---|---|---|
| **Composição** | 7 sections em fragment direto (`<>...</>`) — page direta | 10 sections + StickyCtaBar + FooterColumns — page direta |
| **Header/Footer** | **Via layout** (`app/(site)/layout.tsx`): `HeaderCentered` + `FooterCta` data-driven (040) — o layout do grupo `(site)` é o dono do chrome; a page não os renderiza | **Na própria page**: `FooterColumns` (040) renderizado pela page; **Header omitido** por comentário da Evolução 022 (pré-038) |
| **Anchors** | `<div id="services">`, `<div id="about">` na page; `ContactSplit` traz `id="contact"` — consumers reais: links `/#services`/`/#about`/`/#contact` do HeaderCentered e FooterCta | `<div id="services">`, `<div id="contact">` na page — consumers reais: actions da hero e dos planos do pricing |
| **Ownership dos dados** | Constantes locais tipadas (`servicesHomeData`, `heroStepsHomeData`, `pricingHomeData`) + header/footer data no layout — sem CMS/fixture | Constantes locais tipadas (`logosItems`, `statsItems`, `comparisonOptions`, `comparisonFeatures`, `reviewItems`, `pricingPlans`, `faqItems`, `footerColumnsLanding`) — sem CMS/fixture |
| **Metadata** | `export const metadata: Metadata = { title: "Início" }` | `export const metadata: Metadata = { title: "Library · Landing", description: "..." }` |
| **Naming** | default export `SiteHomePage` | default export `LibraryLandingPage` |
| **Page direta vs component** | Page direta — sem wrapper | Page direta — sem wrapper |

### 1.2 Registro do precedente `/library/landing` (literal)

| Aspecto | Precedente (`/library/landing`) |
|---|---|
| **Naming** | `app/library/landing/page.tsx` — página direta, default export `LibraryLandingPage` |
| **Path** | `/library/landing` (dentro da Library, sob o shell) |
| **Metadata** | `export const metadata: Metadata = { title: "Library · Landing", description: "Landing completa montada com componentes existentes da biblioteca." }` |
| **Wrappers** | **Nenhum wrapper de composition** — a página é o próprio consumer; sem `PricingPageComposition.tsx` ou similar. Fragmentos `<div id="...">` apenas para anchors locais |
| **Spacing entre sections** | Cada section tem padding próprio interno (`py-12 md:py-16`); a página não adiciona spacing extra — sequenciação natural das sections |
| **Anchors** | `<div id="services">` e `<div id="contact">` na própria página, com **consumers reais** (actions dos dados que apontam para eles) |
| **Header** | **Omitido** — comentário literal da Evolução 022: "todos os headers existentes têm links root+fragment (/#...) que navegam para a home — seriam enganosos nesta rota". **Esse comentário é pré-038 e NÃO representa mais o estado atual** — ver Seção 3.1 (todos os 4 headers são data-driven e aceitam `navItems` arbitrários do consumer) |
| **Footer** | `FooterColumns` data-driven (040) com `footerColumnsLanding` (consumer dono dos dados) |
| **Dados no consumer** | Todas as constantes locais tipadas na página — sem CMS/fixture global |
| **Page direta vs component** | **Page direta** — sem component separado de composition |

### 1.3 O que a 041 herda de cada precedente

- **De `/library/landing`**: convenção da Library — page direta em `app/library/`, metadata própria, dados no consumer, âncoras locais com consumers reais, FooterColumns data-driven na page.
- **Da home (`app/(site)/page.tsx`)**: comprova que **Header/Footer data-driven (038/040) são o chrome padrão do projeto** e que anchors `id="..."` na page com consumers reais (links do header/footer) são prática estabelecida — a 041 usa Header data-driven pos-038 na própria page (não via layout, pois `/library/**` está sob o shell da Library, não sob `(site)`).

**Conclusão:** a 041 segue **page direta** em `app/library/` (convenção da Library), **com Header data-driven pos-038 renderizado na page** (Seção 3.1) e FooterColumns (Seção 10).

## 2. Variants de pricing (components/sections/pricing/**)

| Componente | Data-driven? | Interativo? | Consumer atual | Adequado para composition? |
|---|---|---|---|---|
| `PricingThreeTiers` | **Sim** (contrato `PricingThreeTiersProps` — 016) | Sim (toggle mensal/anual — Client Component) | `/library/pricing` (Variação 01) + home + `/library/landing` | **SIM — peça principal** (única data-driven; toggle funcional já validado; usada na landing como pricing principal) |
| `PricingHighlight` | **Não** (bullets hardcoded — dívida QLT-005) | Não | `/library/pricing` (Variação 02) | **NÃO** (hardcoded — migrar é fora do escopo da 041) |
| `PricingSimpleCards` | **Não** (items hardcoded — dívida QLT-005) | Não | `/library/pricing` (Variação 03) | **NÃO** (hardcoded — fora do escopo) |

**Não existe `PricingToggle`** como componente separado — o toggle é interno ao `PricingThreeTiers` (Client Component, `role="group"` + `aria-pressed`, validado na 016).

**Conclusão:** `PricingThreeTiers` é a única variant adequada (data-driven, madura, sem dívida). **Uma única tabela de preço** na composition — sem tabelas concorrentes.

## 3. Componentes complementares (auditados — preferir data-driven/estáveis/sem dívida)

| Peça | Componente | Data-driven? | Observações |
|---|---|---|---|
| Header | `HeaderBasic` (`components/site/headers/header-basic.tsx`) | **Sim** (038) | Ver Seção 3.1 — **selecionado** |
| Hero | `HeroPrimary` (`components/sections/hero/hero-primary.tsx`) | **Sim** (031) | `title`/`actions` obrigatórios; CTAs como links reais; Server Component; madura |
| Pricing principal | `PricingThreeTiers` | **Sim** (016) | Ver seção 2 |
| Comparação | `FeatureComparison` (`components/sections/features/feature-comparison.tsx`) | **Sim** (011) | Tabela semântica; usada na landing com os mesmos planos; Server Component |
| FAQ | `FaqAccordion` (`components/sections/faq/faq-accordion.tsx`) | **Sim** (018) | Accordion (Client primitive); Server Component na section; madura |
| CTA | `CtaSplitActions` (`components/sections/cta/cta-split-actions.tsx`) | **Sim** (001 — contrato exemplar) | Actions com links reais; Server Component |
| Footer | `FooterColumns` (040) | **Sim** | Consumer dono dos dados; Server |

**Todos data-driven, estáveis, sem dívida QLT-005.** Nenhum component hardcoded será usado (a 041 não migra nada).

### 3.1 Auditoria literal dos Headers pós-038 (`components/site/headers/`) — AUD-001

Os 4 headers existentes (todos migrados/criados **pós-038**, todos data-driven, todos sem dívida QLT-005 — confirmado no `docs/COMPONENT-CATALOG.md` linhas 124–127):

| Componente | Path | Contrato (literal do código) | Data-driven? | MobileNav? |
|---|---|---|---|---|
| `HeaderBasic` | `components/site/headers/header-basic.tsx` | `HeaderBasicProps = { brand: { prefix: string; suffix: string }; navItems: HeaderNavItem[]; action: HeaderAction }` — `HeaderNavItem = { href: string; label: string }`, `HeaderAction = { label: string; href: string }` | **Sim** (038) | Sim (recebe `links={navItems}`) |
| `HeaderCentered` | `components/site/headers/header-centered.tsx` | `HeaderCenteredProps = { brand: { prefix: string; suffix: string }; navItems: HeaderNavItem[] }` — sem action | **Sim** (038) | Não (flex-wrap em mobile — decisão 007) |
| `HeaderWithTopbar` | `components/site/headers/header-with-topbar.tsx` | `HeaderWithTopbarProps = { brand: {...}; navItems: HeaderNavItem[]; topbar: { phone: string; email: string; note?: string } }` | **Sim** (038) | Sim |
| `HeaderWithDropdown` | `components/site/headers/header-with-dropdown.tsx` | `HeaderWithDropdownProps = { brand: {...}; navItems: HeaderNavItem[]; dropdown: HeaderDropdownGroup; action?: HeaderAction }` | **Sim** (039) | Sim (destinos flattened) |

**Fato-chave que invalida o comentário pré-038 da landing:** os 4 headers **não têm nenhum link hardcoded** — todos renderizam `navItems.map(...)` com `href`/`label` vindos **exclusivamente do consumer**. O cálculo interno `item.href.split("#")[0]` é apenas para **destacar a rota ativa** (não reescreve nem rejeita o href). O consumer define livremente os destinos: a home (`app/(site)/layout.tsx`) passa `/#services` etc., e `/library/headers` passa os mesmos via props. **Nenhum header exige mudança de contrato para aceitar links locais da rota de composition** (`#pricing`, `#faq`, `#contact` são `href` válidos — o contrato é `href: string` sem restrição).

**Seleção: `HeaderBasic`** — critérios:
1. Data-driven pos-038, contrato completo e estável (038, VERIFIED);
2. Tem `action` (CTA "Ver planos" → `#pricing` — destino real da própria página, reforça o objetivo da composition);
3. Tem MobileNav (responsividade 375×667 com menu funcional);
4. Visual padrão institucional (border-b + backdrop-blur) coerente com o resto do projeto;
5. `HeaderCentered` descartado (sem CTA), `HeaderWithTopbar` descartado (topbar de telefone/email não faz sentido em rota de demonstração da Library), `HeaderWithDropdown` descartado (dropdown de destinos secundários desnecessário para 3 links).

**Uso na 041:** `<HeaderBasic brand={...} navItems={...} action={...} />` renderizado **na própria page** (a rota `/library/pricing-page` está sob o shell da Library, não sob `(site)` — não herda o layout da home; a landing também renderiza seu Footer na page, mesmo padrão). **Contrato não modificado; nenhum header tocado.**

### 3.2 Auditoria literal dos Footers pós-040 (`components/site/footers/`) — AC de Footer

Os 3 footers (todos migrados na 040, todos data-driven, todos sem dívida — `docs/COMPONENT-CATALOG.md` linhas 134–136):

| Componente | Path | Contrato (literal) | Observações |
|---|---|---|---|
| `FooterColumns` | `components/site/footers/footer-columns.tsx` | `FooterColumnsProps = { about: { title: string; description: string }; navGroups: FooterLinkGroup[]; contact: { title: string; items: string[] }; copyright: string; note: string }` | **Selecionado** — usado na landing com `footerColumnsLanding`; links 100% via props (`navGroups[].links[].href`) |
| `FooterCta` | `components/site/footers/footer-cta.tsx` | `FooterCtaProps = { cta: { eyebrow: string; title: string; description: string; action: { label: string; href: string } }; copyright: string; note: string }` | Usado no layout `(site)`; inclui ConsentPreferencesTrigger (client leaf interno) |
| `FooterSimple` | `components/site/footers/footer-simple.tsx` | `FooterSimpleProps = { copyright: string; note: string }` | Minimalista (linha única) |

**Seleção: `FooterColumns`** — mesmo precedente da landing (Seção 1), consumer dono dos dados, Server Component, contrato não modificado.

## 4. Regra de composition (registrada)

A 041 deve **REUTILIZAR** os componentes acima. **Não** criar primitives, **não** criar sections novas, **não** refatorar componentes fora do escopo. Se houver blocker real que torne a composition impossível: registrar e BLOCKED — não expandir escopo automaticamente. **Nenhum blocker identificado** — todos os componentes existem, são data-driven e maduros.

## 5. Objetivo da página + ordem derivada dos componentes reais

**Objetivo:** Pricing page plausível e completa — demonstrar que o catálogo compõe uma página de preços coerente reutilizando peças maduras.

**Ordem proposta** (derivada dos componentes reais — sequência fechada, sem decisões postergadas):

```
HeaderBasic (chrome — nav local #pricing/#faq/#contact + action "Ver planos" → #pricing)
→ HeroPrimary (intro — h1 + CTAs para #pricing e #contact)
→ PricingThreeTiers (peça principal — id="pricing")
→ FeatureComparison (comparação dos mesmos planos — reforço da decisão)
→ FaqAccordion (dúvidas de contratação — id="faq")
→ CtaSplitActions (CTA final — id="contact")
→ FooterColumns (footer data-driven)
```

**Sections redundantes evitadas:** LogosStrip/StatsGrid/TestimonialsRatingCards/StickyCtaBar (não são necessários para uma Pricing page focada; a landing já as demonstra). **Header INCLUÍDO** (`HeaderBasic` data-driven pos-038 — Seção 3.1; a omissão baseada no comentário pré-038 da landing está corrigida).

## 6. Pricing principal

`PricingThreeTiers` — única variant data-driven madura. Toggle mensal/anual funcional (Client Component interno, já validado na 016 e coberto por teste próprio). **Uma única tabela de preço** na página.

## 7. Dados

Constantes locais tipadas na página (precedente da landing + home): `headerData` (brand + navItems + action — consumer dono, como em `app/(site)/layout.tsx`), `heroActions`, `pricingPlans` (com `PricingThreeTiersProps`), `comparisonOptions`/`comparisonFeatures` (mesmos planos — coerência semântica), `faqItems` (com `FaqItem[]`), `ctaActions`, `footerColumnsData` (com `FooterColumnsProps`). **Sem CMS/fixture global; sem duplicação** — comparação usa os mesmos planos do pricing (mesma narrativa, como na landing).

## 8. Destinos (CTAs — todos reais)

- **Header (`HeaderBasic`)**: navItems locais `#pricing`, `#faq`, `#contact` (âncoras reais da própria página — o contrato `href: string` aceita fragmentos; o cálculo interno `split("#")[0]` só destaca rota ativa e não reescreve o href) + action "Ver planos" → `#pricing`
- Hero: `#pricing` (âncora local real da própria página) e `#contact` (âncora local real)
- Pricing plans: `#contact` (âncora local real — consumer: o `div id="contact"` da própria página)
- CTA final: `mailto:contato@suaempresa.com` (protocolo real — convenção 001) e `/blog` (rota real)
- Footer: destinos da 026 (`/`, `/#services`, `/blog`, `/#contact` — navegação real para a home, como na landing)
- **Zero `href="#"`** — todos os destinos existem ou são âncoras locais com consumer real.

## 9. Anchors (arquitetura fechada — decisão determinística, sem postergação)

| Anchor | Onde é criado | Consumers reais (fechados) |
|---|---|---|
| `id="pricing"` | `<div id="pricing">` envolvendo o `PricingThreeTiers` | navItems do HeaderBasic (`#pricing`) + action do HeaderBasic (`#pricing`) + action da HeroPrimary (`#pricing`) |
| `id="faq"` | `<div id="faq">` envolvendo o `FaqAccordion` | navItems do HeaderBasic (`#faq`) |
| `id="contact"` | `<div id="contact">` envolvendo o `CtaSplitActions` | navItems do HeaderBasic (`#contact`) + actions dos planos do PricingThreeTiers + HeroPrimary |

**Decisão `#faq` (AUD-003 — opção A, fechada):** **manter `id="faq"`** com consumer natural real e explícito — o **navItem "Dúvidas" (`#faq`) do `HeaderBasic`**. Justificativa arquitetural: (1) o Header agora faz parte da composição (Seção 3.1) e uma Pricing page com FAQ tem consumer natural de navegação para as dúvidas de contratação — exatamente o padrão da home, onde os anchors `#services`/`#about`/`#contact` existem para os links do HeaderCentered/FooterCta (Seção 1.1); (2) o contrato `HeaderNavItem.href: string` aceita fragmento puro sem mudança de contrato; (3) zero IDs mortos — cada anchor tem ≥1 consumer listado nesta tabela. **Não existe mais "a definir na implementação"**: a arquitetura entregue pela T1 é fechada para a T2.

## 10. Header / Footer

- **Header: `HeaderBasic`** (data-driven pos-038, Seção 3.1) — renderizado na própria page (rota sob o shell da Library, não sob `(site)`); contrato **não modificado**; consumer dono dos dados (`headerData`); MobileNav incluído automaticamente pelo componente.
- **Footer: `FooterColumns`** (data-driven 040, Seção 3.2) — contrato não modificado; consumer dono dos dados; mesmo precedente da landing.

## 11. Responsividade

Projects existentes: desktop **1280×720** e mobile **375×667** (DEC-006). A composition reutiliza sections com responsividade própria (grid md:, flex-wrap) — **zero overflow horizontal** esperado e testado na T4. Sem media queries novas.

## 12. Motion

Somente comportamento já existente: `HeaderBasic` (hover states CSS — já existentes), `HeroPrimary` (sem motion próprio), `PricingThreeTiers` (transições CSS do toggle — já existentes), `FaqAccordion` (Accordion primitive — motion-safe existente), `FeatureComparison`/`CtaSplitActions`/`FooterColumns` (sem motion). **Nenhum Motion/GSAP novo.**

## 13. QLT-005

A 041 **não é migração** — todos os componentes usados já são data-driven. **QLT-005 = 14 → 14** (permanece ABERTO). Nenhuma nova dívida; nenhum finding reduzido sem migrar componente real.

## 14. Component count

Composition via **page direta** (precedente da landing) — **não conta como novo UI/site/section component**. O catálogo não contabiliza pages/compositions como categoria própria (verificado: `docs/COMPONENT-CATALOG.md` conta apenas `components/ui`, `components/site`, `components/sections` + wrappers). **Esperado: UI 13, site 9, sections 32, wrappers 2, total 56** (inalterado).

## 15. Route strategy

**Rota escolhida: `/library/pricing-page`** (`app/library/pricing-page/page.tsx`).

Justificativa pela convenção real:
- O precedente da landing usa `/library/landing` (nome da composição, não `/library/compositions/landing`).
- `/library/pricing` já existe (showcase de variants) — **não pode ser substituída nem colidir**.
- `/library/pricing-page` representa claramente uma **composition** (página de pricing) sem colisão com o showcase.
- Alternativas conceituais (`/library/compositions/pricing`) não têm precedente no repositório (não existe grupo `compositions/` na Library) — não inventar arquitetura nova.
- A rota entra na navegação do shell (`library-shell.tsx` — `sectionLinks`) após "Landing" (ou em posição coerente — a definir na T3 seguindo a convenção: Landing é a última entry hoje; a composition pode ser adicionada antes ou depois — **decisão da T3** seguindo o precedente de "nenhuma categoria reordenada sem necessidade").

**Route count: 24 → 25** (uma rota nova).

## 16. Test strategy

**Cobertura existente auditada:**
- `/library/pricing` — teste próprio do toggle (linha 753) + tabela de rotas (linha 875).
- `/library/landing` — 2 testes de composition (linhas 1071 e 1135): ordem por bounding box, anchors locais, interações client, metadata.
- PricingThreeTiers/FaqAccordion/Header/Footer — cobertura própria existente.

**Plano (T4):** **1 teste abrangente dual-project** para a composition (precedente: os 2 testes da landing, mas a 041 pede "1 teste abrangente ou o mínimo necessário"). Provar: rota abre diretamente, **Header presente com nav local (links `#pricing`/`#faq`/`#contact` resolvem para elementos existentes no DOM)**, Hero/intro (h1), pricing principal presente com planos/preços, CTA principal com destino real, FAQ funciona (interativo), Footer presente, sections na ordem aprovada (bounding box), anchors usados existem no DOM, zero overflow horizontal, desktop + mobile. **Não duplicar** testes profundos de Accordion/toggle (cobertura própria existente); o teste da composition cobre a **presença e os destinos** do Header/Footer sem re-testar comportamento interno dos componentes. **Pageerror:** padrão atual da suíte (monitorar `pageerror` — a rota não pode gerar).

## 17. Riscos

1. **Header na rota da Library** — mitigado: `HeaderBasic` é puramente prop-driven (Seção 3.1); nenhum link hardcoded; fragmentos locais são `href` válidos no contrato. O comentário pré-038 da landing (que motivava omissão) foi literalmente refutado pelo código atual dos headers.
2. **`#faq`** — resolvido deterministicamente (opção A, Seção 9): consumer real = navItem do HeaderBasic. Sem IDs mortos.
3. **Posição no shell** — decisão da T3 (não reordenar categorias sem necessidade).
4. **Rota `/library/pricing-page`** — nome derivado do precedente (nome da composição); sem colisão.

## 18. Arquivos previstos (T2–T4)

- `app/library/pricing-page/page.tsx` (T2 — composition page direta; T3 — metadata já incluída; T4 — teste)
- `components/sections/library-shell.tsx` (T3 — link na navegação)
- `tests/smoke.spec.ts` (T4 — 1 teste abrangente)

**Zero component novo; zero rota além de `/library/pricing-page`; zero dependência nova.**

---

## evidence_reviewed

- [x] **Varredura completa de `app/**/page.tsx`** (23 rotas listadas literalmente) — precedentes de composition são DOIS: `app/(site)/page.tsx` (home, 7 sections) e `app/library/landing/page.tsx` (10 sections); comparação explícita entre os dois na Seção 1.1 (composição, Header/Footer, anchors, ownership dos dados, metadata, naming, page direta) — AUD-002 corrigido
- [x] **Todos os 4 Headers pós-038 auditados literalmente** (`HeaderBasic`, `HeaderCentered`, `HeaderWithTopbar`, `HeaderWithDropdown` — contratos completos na Seção 3.1; todos prop-driven, zero link hardcoded; comentário pré-038 da landing refutado pelo código atual) — AUD-001 corrigido; **`HeaderBasic` selecionado** (data-driven 038 + action CTA + MobileNav) sem modificar contrato
- [x] **Todos os 3 Footers pós-040 auditados literalmente** (`FooterColumns`, `FooterCta`, `FooterSimple` — contratos na Seção 3.2); **`FooterColumns` selecionado** (precedente da landing, contrato não modificado)
- [x] Precedente de composition auditado (`/library/landing` — page direta, sem wrapper, dados no consumer, Footer Columns; Header omitido por comentário pré-038 — decisão substituída pela Seção 3.1)
- [x] Todas as variants de pricing mapeadas (ThreeTiers data-driven = principal; Highlight/SimpleCards hardcoded = fora do escopo; não existe PricingToggle separado)
- [x] Componentes complementares auditados (HeroPrimary, FeatureComparison, FaqAccordion, CtaSplitActions, FooterColumns — todos data-driven/estáveis/sem dívida)
- [x] Regra de composition registrada (reutilizar; sem primitives/sections novos; sem refatoração; nenhum blocker)
- [x] Objetivo da página + ordem fechada derivada dos componentes reais (Header → Hero → Pricing → Comparison → FAQ → CTA → Footer; redundantes evitadas)
- [x] Pricing principal definido (PricingThreeTiers — única tabela)
- [x] Dados: constantes locais tipadas (incl. `headerData`); sem CMS/fixture; sem duplicação (comparação usa os mesmos planos)
- [x] Destinos: CTAs reais (nav local do header #pricing/#faq/#contact, #pricing, #contact, mailto, /blog, destinos da 026 no footer); zero href=#
- [x] **Decisão final de `#faq` (AUD-003): opção A — manter `id="faq"` com consumer explícito = navItem "Dúvidas" do HeaderBasic**; tabela de anchors fechada na Seção 9 (cada anchor com ≥1 consumer real; zero IDs mortos; zero "a definir na implementação")
- [x] Header `HeaderBasic` data-driven pos-038 (contrato não modificado) / Footer `FooterColumns` data-driven 040 (contrato não modificado)
- [x] Responsividade planejada (1280×720 + 375×667, zero overflow); motion somente existente
- [x] QLT-005 previsto 14 → 14 (não é migração; sem nova dívida)
- [x] Component count previsto inalterado (13/9/32/2/56 — page direta não conta; Header/Footer reutilizados não somam)
- [x] Route strategy: `/library/pricing-page` (convenção real, sem colisão, representa composition); route count 24 → 25
- [x] Test strategy: 1 teste abrangente dual-project incluindo presença/destinos do Header; sem duplicar cobertura própria; pageerror monitorado
- [x] Riscos e arquivos previstos registrados
- [x] production_code_changed: false — nenhum arquivo de produção alterado nesta T1