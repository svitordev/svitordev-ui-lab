# T1 — Auditoria (audit-only) — Goal 044: Composition Services page

TASK TYPE: AUDIT-ONLY. Nenhum codigo de producao foi alterado nesta tarefa. Testes de runtime sao N/A por design. Esta auditoria usa exclusivamente os arquivos listados abaixo como ja revisados. Nao abrir arquivos futuros inexistentes (app/library/services-page/page.tsx ainda nao existe — e a implementacao da T2).

## 1. Preflight git (read-only, 2026-12-09)

```
$ git status --short --untracked-files=all | Select-String -NotMatch '\.goal'
(sem saida — working tree limpo fora de .goal/)
$ git log --oneline -1
cf35fd9 (HEAD -> main) feat: add about composition page
$ git rev-parse HEAD
cf35fd99a13bb42f6cb23b4649f1635ab621752c
```

Conclusao: nenhum arquivo de codigo alterado (audit-only confirmado). HEAD = cf35fd9 (checkpoint 043).

## 2. Contratos reais transcritos integralmente (9 componentes)

### 2.1 ServicesGridSimple — components/sections/services/services-grid-simple.tsx (036)

```ts
export type ServiceGridItem = {
  title: string;
  description: string;
};

export type ServicesGridSimpleProps = {
  title: string;
  description?: string;
  services: ServiceGridItem[];
};
```

- Server Component (sem "use client"). Grid `md:grid-cols-3`, `key={service.title}`.
- Sem icon API, sem actions. `description` opcional com renderizacao condicional.
- Renderiza `<section>` + `<h2>` (title) + `<h3>` por servico.

### 2.2 ServicesWithIcons — components/sections/services/services-with-icons.tsx (036)

```ts
export type ServiceWithIcon = {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type ServicesWithIconsProps = {
  title: string;
  description?: string;
  services: ServiceWithIcon[];
};
```

- Server Component. Grid `md:grid-cols-3`, `key={itemTitle}`. Icon = componente React (lucide-react e dependencia real do projeto — ja usado em `app/library/services/page.tsx` com Globe2/LayoutDashboard/Workflow).
- Renderiza `<section>` + `<h2>` + `<h3>` por servico.

### 2.3 GalleryTabs — components/sections/gallery/gallery-tabs.tsx (034)

```ts
export type GalleryItem = {
  id: string;
  title: string;
  description?: string;
};

export type GallerySet = {
  id: string;
  label: string;
  items: GalleryItem[];
};

export type GalleryTabsProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  sets: GallerySet[];
};
```

- Server Component; client boundary minimo apenas no primitive Tabs (Radix). Estado uncontrolled: `defaultValue={sets[0]?.id}`.
- DATA-DRIVEN COMPROVADO: todo conteudo (eyebrow/title/description/sets/labels/items) vem de props. Sem hardcode interno.
- Midia = placeholder estrutural `aria-hidden` (sem `<img>`) — padrao do projeto.
- Renderiza `<section>` + `<h2>` (title) + TabsList/TabsTrigger por set + TabsContent com `<article>`/`<h3>` por item.
- IMPORTANTE PARA T4: Radix Tabs so renderiza/exibe o conteudo do tab ATIVO — assercoes de itens do gallery devem considerar isso (clicar tabs ou asserir apenas o conjunto ativo).

### 2.4 TestimonialsRatingCards — components/sections/testimonials/testimonials-rating-cards.tsx

```ts
export type ReviewAvatar = {
  src?: string;
  alt?: string;
  fallback: string;
};

export type ReviewItem = {
  quote: string;
  author: string;
  role?: string;
  rating: number;
  avatar: ReviewAvatar;
};

export type TestimonialsRatingCardsProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  items: ReviewItem[];
};
```

- Server Component. `normalizeRating` interno (clamp 1-5, round). `key={item.author}`.
- DATA-DRIVEN COMPROVADO: quote/author/role/rating/avatar tudo via props.
- Avatar: `fallback` obrigatorio (string); `src` opcional. Radix Avatar so renderiza `<img>` quando status=loaded; src quebrado -> so fallback.
- Renderiza `<section>` + `<h2>` (title opcional) + `<article>` por item com aria-label de estrelas.

### 2.5 UNICO testimonials data-driven — comprovacao

Inventario de `components/sections/testimonials/` (4 arquivos):

| Arquivo | Props | Data-driven? |
|---|---|---|
| testimonials-grid.tsx | `TestimonialsGrid()` — zero props | NAO (hardcoded "Cliente A/B/C") |
| testimonials-columns.tsx | `TestimonialsColumns()` — zero props | NAO (hardcoded "Cliente D/E/F") |
| testimonials-highlight.tsx | `TestimonialsHighlight()` — zero props | NAO (hardcoded) |
| testimonials-rating-cards.tsx | `TestimonialsRatingCardsProps` | SIM |

DECISAO: usar apenas TestimonialsRatingCards na composition. Os 3 hardcoded estao na divida QLT-005 (14 sections) — usa-los nao migraria contrato (composition nao conta como migracao) e travaria customizacao de copy. Descarte justificado.

### 2.6 FaqAccordion — components/sections/faq/faq-accordion.tsx

```ts
export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqAccordionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: FaqItem[];
};
```

- Server Component; estado do accordion vive no primitive Client (Accordion 017, `type="single" collapsible`).
- DATA-DRIVEN COMPROVADO. `key={`item-${index + 1}`}`.
- Renderiza `<section>` + `<h2>` + AccordionTrigger (heading das perguntas via Header interno do Radix).
- Ja usado na composition 041 (pricing-page) — precedente aprovado.

### 2.7 CtaSplitActions — components/sections/cta/cta-split-actions.tsx

```ts
export type CtaAction = {
  label: string;
  href: string;
  variant?: "default" | "outline";
};

export type CtaSplitActionsProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  supportingText?: string;
  actions: CtaAction[];
};
```

- Server Component. Links internos via `startsWith("/")` (next/link); protocolo/externo (mailto:) via `<a>`.
- DATA-DRIVEN COMPROVADO. Precedente: usado nas composicoes 041/042/043.
- Renderiza `<section>` + `<h2>` (title).

### 2.8 CtaBanner — DESCARTADO (evidencia)

`components/sections/cta/cta-banner.tsx` tem ZERO props — conteudo 100% hardcoded, link fixo `/#contact`. Nao e data-driven; o precedente das composicoes 041/042/043 usa CtaSplitActions com destinos reais. Descarte justificado.

### 2.9 FooterColumns — components/site/footers/footer-columns.tsx (040)

```ts
type FooterLink = { href: string; label: string };
type FooterLinkGroup = { title: string; links: FooterLink[] };

type FooterColumnsProps = {
  about: { title: string; description: string };
  navGroups: FooterLinkGroup[];
  contact: { title: string; items: string[] };
  copyright: string;
  note: string;
};
```

- Server Component. Contato = texto puro `string[]` (nao links — zero redesign). Copyright = string completa do consumer (sem new Date() interno — consumer ownership, decisao da auditoria T1 da 040).
- DATA-DRIVEN COMPROVADO (040). Precedente: usado nas composicoes 041/042/043.
- Renderiza `<footer>` + `<h3>` por grupo.

### 2.10 HeaderBasic — components/site/headers/header-basic.tsx (038)

```ts
type HeaderNavItem = { href: string; label: string };
type HeaderAction = { label: string; href: string };

type HeaderBasicProps = {
  brand: { prefix: string; suffix: string };
  navItems: HeaderNavItem[];
  action: HeaderAction;
};
```

- "use client" (MobileNav). Nav desktop `hidden md:flex`. Active state por `pathname === baseHref` (fragmento antes do `#`).
- DATA-DRIVEN COMPROVADO (038). Precedente: usado nas composicoes 041/042/043.
- Renderiza `<header>` + Link da marca (brand.prefix + brand.suffix) + nav "Navegacao principal".

### 2.11 HeroPrimary — components/sections/hero/hero-primary.tsx (031)

```ts
export type HeroPrimaryAction = {
  label: string;
  href: string;
  variant?: "default" | "outline";
};

export type HeroPrimaryProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  supportingText?: string;
  actions: HeroPrimaryAction[];
  mediaTitle?: string;
  mediaBadge?: string;
};
```

- Server Component. Convencao 001: interno (comeca com "/" mas nao "//") -> next/link; protocolo/externo -> `<a>`.
- DATA-DRIVEN COMPROVADO. Precedente: usado nas composicoes 041/042/043.
- Renderiza `<section>` + `<h1>` (title).

## 3. Ancora #services — consumers com determinismo

Decisao (padrao 043): criar wrapper `<div id="services">` NA page (T2). Nenhum dos 9 componentes renderiza ID nativo (verificado: ServicesGridSimple/ServicesWithIcons/GalleryTabs/TestimonialsRatingCards/FaqAccordion/CtaSplitActions/FooterColumns/HeaderBasic/HeroPrimary — todos renderizam section/header/footer sem id).

Consumers reais da ancora `#services` (a definir na T2, com determinismo):
- navItem do HeaderBasic: `{ href: "#services", label: "Servicos" }` (ou multiplos)
- action do HeaderBasic: `{ label: "...", href: "#services" }`
- actions da HeroPrimary: ao menos um `{ href: "#services" }`

Regra: zero `href="#"` (dead link). Toda ancora `href="#..."` deve resolver via getElementById. Wrapper `id="services"` unico na rota.

## 4. Ordem fechada da composition

```
HeaderBasic (brand SuaEmpresa, navItems #services, action #services)
  -> HeroPrimary (h1 + actions: #services e /blog)
  -> wrapper <div id="services">
       -> ServicesGridSimple (dados locais tipados)
       -> ServicesWithIcons (dados locais tipados, icon lucide-react)
     </div>
  -> GalleryTabs (sets locais tipados)
  -> TestimonialsRatingCards (items locais tipados com avatar fallback)
  -> FaqAccordion (items locais tipados)
  -> CtaSplitActions (mailto:contato@suaempresa.com + /blog)
  -> FooterColumns (destinos da 026, copyright string completa do consumer)
```

Justificativa da ordem: header/hero primeiro (identidade + conversao inicial); bloco editorial de servicos sob a ancora #services (consumida pelo header/hero); prova social (gallery + testimonials) para credibilidade; FAQ para duvidas; CTA final para conversao; footer para navegacao/contato. Consistente com o fluxo das composicoes 041/042/043.

## 5. Copy reutilizavel das demos (inventariado)

### 5.1 app/library/services/page.tsx
- `servicesGridSimpleDemo`: title "Como sua empresa ajuda os clientes"; 3 servicos: "Servicos principais", "Atendimento personalizado", "Suporte e acompanhamento".
- `servicesWithIconsDemo`: title "Servicos que geram resultado para o seu negocio"; icones Globe2, LayoutDashboard, Workflow (lucide-react); 3 servicos: "Atendimento especializado", "Gestao e organizacao", "Otimizacao de processos".

### 5.2 app/library/gallery/page.tsx
- `galleryDemo`: 3 conjuntos (conjunto-a/b/c, labels "Conjunto A/B/C"); itens a-1..a-3, b-1..b-2, c-1 (sem descricao), c-2. Titulos genericos ("Peca de destaque", "Peca secundaria", etc.).

### 5.3 app/library/testimonials/page.tsx
- `ratingCardItems`: 3 ReviewItem — Ana Souza/Consultora/5 (avatar src NEUTRAL_AVATAR_DATA_URL, alt "", fallback "AS"); Ricardo Almeida Albuquerque/Diretor de Operacoes/4 (src "/__avatar-009-missing__.svg" quebrado, fallback "RA"); Beatriz Lima/5 (sem src, fallback "BL").
- NEUTRAL_AVATAR_DATA_URL = data-URL SVG inline percent-encoded (40x40, retangulo #a78bfa + circulos #ede9fe).

### 5.4 app/library/faq/page.tsx
- `faqs`: 6 Q&A genericas ("Posso reutilizar estes componentes...", "Os componentes funcionam bem em dispositivos moveis?", "Posso personalizar cores, fontes e conteudo?", "Os componentes sao acessiveis por teclado?", "Preciso instalar dependencias adicionais?", "Como integro estas secoes no meu projeto Next.js?"); eyebrow "Duvidas frequentes", title "Perguntas frequentes".

Decisao de copy (T2): adaptar o tom neutro das demos para a composition (brand "SuaEmpresa"), mantendo a estrutura. Consumer e dono dos dados.

## 6. QLT-005 = 14 e linha do Gallery no COMPONENT-CATALOG

### 6.1 QUALITY-REVIEW.md (verificacoes 040-043)
- 040: "Contagem real no codigo: 17 -> 14 (14 sections + 0 footers)". QLT-005 permanece ABERTO — falta migrar 14.
- 041: "Contagem real no codigo: 14 inalterada (14 sections)". Sem nova divida.
- 042: "Contagem real no codigo: 14 inalterada (14 sections)". Sem nova divida.
- 043: "Contagem real no codigo: 14 inalterada (14 sections)". Sem nova divida.
- CONFIRMADO: QLT-005 = 14. A 044 e composition (nao migracao) -> permanece 14.

### 6.2 docs/COMPONENT-CATALOG.md (linha ~375, secao Gallery)
Trecho literal: "...demo na `/library/gallery`; consumer planejado (ainda nao executado): 044 — Composition: Services page".
CONFIRMADO: o catalogo ja reserva a 044 como consumer do GalleryTabs. Ao executar a T5, essa observacao deve ser atualizada para "consumido/VERIFIED".

## 7. Precedentes 041/042/043 (page direta, convencao <nome>-page, showcase preservado)

- 041: `/library/pricing-page` (page direta) + showcase `/library/pricing` preservado.
- 042: `/library/contact-page` (page direta) + showcase `/library/contact` preservado.
- 043: `/library/about-page` (page direta) + showcase `/library/about` preservado.
- Convencao: `app/library/<nome>-page/page.tsx`, Server Component, metadata `Library · <Nome> Page`, const objects de demo data por secao, wrapper `<div id="...">` para ancoras, zero "use client" na page.
- 044 segue: `app/library/services-page/page.tsx`, metadata `Library · Services Page`, showcase `/library/services` ("Services") preservado.

## 8. library-shell.tsx — ponto de insercao

`components/sections/library-shell.tsx` (array sectionLinks, linhas 8-31). A entrada "About Page" e a ultima (linha 30):
```ts
{ href: "/library/about-page", label: "About Page" },
```
"Services Page" entra logo apos (nova ultima entrada):
```ts
{ href: "/library/services-page", label: "Services Page" },
```
Showcase antigo `/library/services` ("Services", linha 10) preservado.

## 9. Conclusao da auditoria

- Todos os 9 componentes sao data-driven (contratos transcritos acima). GalleryTabs confirmado data-driven (034). TestimonialsRatingCards confirmado como UNICO testimonials data-driven.
- Descartes justificados: testimonials grid/columns/highlight (hardcoded, QLT-005), CtaBanner (hardcoded, link fixo).
- Ordem fechada declarada (secao 4).
- Ancora #services resolvida por wrapper na page (padrao 043); consumers definidos com determinismo (secao 3).
- QLT-005 = 14 confirmado; catalogo reserva 044 como consumer do GalleryTabs.
- Precedentes 041/042/043 validados; convencao <nome>-page confirmada.
- Nenhum arquivo de codigo alterado (audit-only). Preflight git limpo (HEAD cf35fd9).

## 10. Evidencia revisada (evidence_reviewed)

- components/sections/services/services-grid-simple.tsx
- components/sections/services/services-with-icons.tsx
- components/sections/gallery/gallery-tabs.tsx
- components/sections/testimonials/testimonials-rating-cards.tsx
- components/sections/testimonials/testimonials-grid.tsx (inventario — zero props)
- components/sections/testimonials/testimonials-columns.tsx (inventario — zero props)
- components/sections/testimonials/testimonials-highlight.tsx (inventario — zero props)
- components/sections/faq/faq-accordion.tsx
- components/sections/cta/cta-split-actions.tsx
- components/sections/cta/cta-banner.tsx (descartado — zero props)
- components/site/footers/footer-columns.tsx
- components/site/headers/header-basic.tsx
- components/sections/hero/hero-primary.tsx
- app/library/about-page/page.tsx (template de estrutura — 043)
- app/library/services/page.tsx (copy demo)
- app/library/gallery/page.tsx (copy demo)
- app/library/testimonials/page.tsx (copy demo)
- app/library/faq/page.tsx (copy demo)
- components/sections/library-shell.tsx (ponto de insercao)
- QUALITY-REVIEW.md (QLT-005 = 14)
- docs/COMPONENT-CATALOG.md (linha Gallery — consumer planejado 044)