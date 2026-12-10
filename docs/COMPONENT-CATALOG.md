# COMPONENT-CATALOG.md — Svitordev UI Lab

Índice documental dos componentes reutilizáveis. Catálogo vivo = `/library` (visual) + este índice (documental).

## Contagem total

- **13** UI components
- **9** site components
- **32** section components
- **2** wrappers/shells
- **Total: 56** componentes reutilizáveis relevantes

---

## UI components — `components/ui/` (13)

| Nome | Path | Tipo | Status | Reutilização | Observações |
|---|---|---|---|---|---|
| Button | `components/ui/button.tsx` | Componente base shadcn/ui | Pronto | Alta | CVA variants (default, destructive, outline, secondary, ghost, link); sizes; `asChild` |
| Card | `components/ui/card.tsx` | Componente base shadcn/ui | Pronto | Alta | `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent` |
| Input | `components/ui/input.tsx` | Componente base shadcn/ui | Pronto | Alta | Sem conteúdo hardcoded |
| Textarea | `components/ui/textarea.tsx` | Componente base shadcn/ui | Pronto | Alta | Sem conteúdo hardcoded |
| Badge | `components/ui/badge.tsx` | Componente base shadcn/ui | Pronto | Alta | **Evolução 004.** `<span>` não interativo; CVA com variantes `default`/`secondary`/`outline` (tokens, sem cor hardcoded); `data-slot`; `cn()`; sem sizes, sem `asChild`, sem motion; consumido por 005 |
| Avatar | `components/ui/avatar.tsx` | Primitive de UI (Radix) | Pronto | Alta | **Evolução 008.** Baseado em `@radix-ui/react-avatar`; Client Component; API composicional `Avatar`/`AvatarImage`/`AvatarFallback`; tamanho base único; `className` + `data-slot` (`avatar`/`avatar-image`/`avatar-fallback`); imagem com `object-cover`; fallback com tokens existentes (conteúdo do consumer); `alt` controlado pelo consumer; sem geração automática de iniciais, sem size variants, sem status, sem AvatarGroup, sem interatividade própria; consumido por 009 (TestimonialsRatingCards) e 045 (Blog article layout — identidade editorial neutra) |
| Separator | `components/ui/separator.tsx` | Primitive de UI (nativo) | Pronto | Alta | **Evolução 013.** Implementação nativa, zero dependências; Server Component; único `<div>`; orientação `horizontal` (default) / `vertical`; `decorative=true` por padrão — modo decorativo sem `role`/`aria-orientation`; modo semântico (`decorative=false`) com `role="separator"` + `aria-orientation` derivado de `orientation`; `decorative`/`orientation` são fonte de verdade — consumer não sobrescreve os atributos controlados; `data-slot="separator"` + `data-orientation`; `className` via `cn()`; `bg-border`; horizontal `h-px w-full` / vertical `h-full w-px`; sem CVA, sem variants, sem sizes |
| Skeleton | `components/ui/skeleton.tsx` | Primitive de UI (nativo) | Pronto | Alta | **Evolução 013.** Primitive visual de loading; Server Component; `React.ComponentProps<"div">` — dimensões definidas pelo consumer via `className`; `data-slot="skeleton"`; `bg-muted` + `rounded-md`; `motion-safe:animate-pulse` (reduced motion → estático); sem `role="status"`/`aria-live`/`aria-busy` automáticos — anunciar loading é responsabilidade do consumer/container; sem variants, sem size API, sem composed skeletons; sem consumer ainda |
| Accordion | `components/ui/accordion.tsx` | Primitive de UI (Radix) | Pronto | Alta | **Evolução 017.** Compound primitive acessível de disclosure; baseado em `@radix-ui/react-accordion` (^1.3.1, dependência aprovada); Client Component; API nativa do Radix preservada — `type="single"` (com `collapsible`) / `type="multiple"`, controlled (`value`/`onValueChange`) e uncontrolled (`defaultValue`), sem state wrapper próprio; exatamente 4 exports públicos `Accordion`/`AccordionItem`/`AccordionTrigger`/`AccordionContent` (o `Header` do Radix é interno ao Trigger, sem export); keyboard semantics e ARIA (`aria-expanded`, associação Trigger/Content) fornecidos pelo Radix, sem handlers customizados; focus-visible coerente com Button; `ChevronDown` decorativo com `aria-hidden="true"` explícito, rotaciona 180° pelo `data-state` do Trigger — a rotação acontece também com reduced motion (instantânea), apenas a transição é `motion-safe`; Content sem animação, spacing neutro, `overflow-hidden`; `data-slot` (`accordion`/`accordion-item`/`accordion-trigger`/`accordion-content`); `className` via `cn()` nos quatro; visual neutro sem Card/shadow; primeiro consumer real: `FaqAccordion` (Evolução 018); validação runtime visual/keyboard concluída na Evolução 018 — single, collapsible, ARIA, keyboard, foco, Chevron e reduced motion confirmados |
| Alert | `components/ui/alert.tsx` | Primitive de UI (nativo) | Pronto | Alta | **Evolução 027.** Primitive estático de feedback; Server Component, zero dependências; CVA com variantes `default`/`destructive` (somente tokens existentes — nenhum token novo, nenhuma cor raw); `data-slot` (`alert`/`alert-title`/`alert-description`); `cn()`; `React.ComponentProps<"div">` nos três exports — aceita props HTML normais; NÃO impõe `role`/`aria-live` (semântica live é do consumer); destructive com styling contextual também na description; sem `forwardRef`, sem `asChild`, sem sizes, sem motion, sem ícone automático (suporta `svg` como child); exports `Alert`/`AlertTitle`/`AlertDescription` + `alertVariants` (1 entrada de catálogo); demo em `/library/alerts`; consumers: 028 — Contact forms (VERIFIED) |
| Tabs | `components/ui/tabs.tsx` | Primitive de UI (Radix) | Pronto | Alta | **Evolução 029.** Primitive de abas; baseado em `@radix-ui/react-tabs` (^1.2.1, única dependência nova — teclado/foco/ARIA nativos do Radix, consistência com Accordion/Avatar; a versão `^1.3.1` citada no plano não existe no registry); Client Component (boundary apenas no primitive); API pública preserva a API do Radix — controlled/uncontrolled via `value`/`defaultValue`/`onValueChange`, `orientation` preservada pelas props do Root; activation mode padrão do Radix preservado (automático — setas movem seleção e foco; Home/End; sem wrappers ou estado extra); `data-slot` (`tabs`/`tabs-list`/`tabs-trigger`/`tabs-content`); `cn()`; `React.ComponentProps` do primitive Radix correspondente em cada export; visual somente tokens (focus-visible `ring` do projeto, `bg-muted`, `data-[state=active]` com `bg-background`/`shadow-sm`, disabled `opacity-50`); transição CSS simples `motion-safe`; sem variants extras; exports `Tabs`/`TabsList`/`TabsTrigger`/`TabsContent` (1 entrada de catálogo); demo em `/library/tabs`; consumers: `GalleryTabs` (Evolução 034) e, indiretamente, `/library/services-page` (Evolução 044) |
| Breadcrumbs | `components/ui/breadcrumb.tsx` | Primitive de UI (nativo) | Pronto | Alta | **Evolução 033.** Navegação hierárquica semântica; Server Component; zero dependências novas (`@radix-ui/react-slot` e `lucide-react` já existentes); exatamente 6 exports `Breadcrumb`/`BreadcrumbList`/`BreadcrumbItem`/`BreadcrumbLink`/`BreadcrumbPage`/`BreadcrumbSeparator`; `nav` com `aria-label="breadcrumb"` default sobrescrevível; `ol`/`li` na semântica; `BreadcrumbPage` não-link com `aria-current="page"` default; separador decorativo `role="presentation"` + `aria-hidden="true"` com `ChevronRight` default (lucide-react), children sobrescrevível, sem prop `icon`; `asChild` via Slot somente em `BreadcrumbLink`; `data-slot` nos seis; `cn()`; `React.ComponentProps`; sem `forwardRef`, sem estado, sem contexto, sem motion, sem cor raw; demo em `/library/breadcrumbs`; consumer real: `/blog/[slug]` (Evolução 045 — article layout, primeiro consumer fora da demo) |
| DropdownMenu | `components/ui/dropdown-menu.tsx` | Primitive de UI (Radix) | Pronto | Alta | **Evolução 039.** Menu dropdown acessível; baseado em `@radix-ui/react-dropdown-menu` (^2.2.4, dependência aprovada — a11y de teclado/foco/portal nativos do Radix, consistência com Accordion/Avatar/Tabs); Client Component (boundary apenas no primitive); API pública preserva a API do Radix — controlled (`open`/`onOpenChange`) e uncontrolled (`defaultOpen`), `modal`/`sideOffset`/`align` preservados, sem state wrapper próprio; exatamente 7 exports `DropdownMenu`/`DropdownMenuTrigger`/`DropdownMenuContent`/`DropdownMenuGroup`/`DropdownMenuLabel`/`DropdownMenuSeparator`/`DropdownMenuItem` (todos com consumer real imediato no HeaderWithDropdown — nenhum export sem consumer; sem CheckboxItem/RadioGroup/RadioItem/Sub/SubTrigger/SubContent/Shortcut); keyboard semantics e ARIA (`aria-expanded`, roving focus, `aria-hidden` em irmãos via hideOthers) fornecidos pelo Radix; Content renderiza em **Portal** ao final do body (`bg-popover`/`text-popover-foreground`/border/shadow — tokens existentes); transição CSS simples `motion-safe` (convenção 012 — reduced motion → instantânea); `data-slot` nos sete; `cn()`; `React.ComponentProps` do primitive Radix correspondente em cada export; Item com `inset`/`variant` (`default`/`destructive`) e `asChild`; sem variants de UI extras, sem motion library, sem cor raw; consumer real imediato: `HeaderWithDropdown` (Evolução 039); mobile behavior: o primitive não tem mobile próprio — o consumer achata os destinos no MobileNav |

Contrato do Separator (resumo):

```ts
type SeparatorProps = React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
}
```

Exports públicos do Accordion (resumo — API nativa do Radix preservada):

```tsx
<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>...</AccordionTrigger>
    <AccordionContent>...</AccordionContent>
  </AccordionItem>
</Accordion>

<Accordion type="multiple">...</Accordion>
```

Exports: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`. Controlled/uncontrolled via `value`/`defaultValue`/`onValueChange` do Radix. `AccordionHeader` não é export público.

Contrato do Alert (resumo):

```tsx
<Alert variant="default | destructive">
  <AlertTitle>...</AlertTitle>
  <AlertDescription>...</AlertDescription>
</Alert>
```

`React.ComponentProps<"div">` + `VariantProps` da CVA; container estático Server-compatible; `data-slot` em todos; o primitive NÃO impõe `role="alert"`/`role="status"`/`aria-live` — o consumer fornece quando necessário. Exports: `Alert`, `AlertTitle`, `AlertDescription`, `alertVariants`.

Contrato do Tabs (resumo — API nativa do Radix preservada):

```tsx
<Tabs defaultValue="...">
  <TabsList>
    <TabsTrigger value="...">...</TabsTrigger>
  </TabsList>
  <TabsContent value="...">...</TabsContent>
</Tabs>
```

Exports: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`. Controlled/uncontrolled via `value`/`defaultValue`/`onValueChange` do Radix; `orientation` do Radix preservada; activation mode padrão (automático) sem wrappers.

Contrato do Breadcrumbs (resumo):

```tsx
<Breadcrumb> {/* nav, aria-label="breadcrumb" default */}
  <BreadcrumbList> {/* ol */}
    <BreadcrumbItem> {/* li */}
      <BreadcrumbLink href="...">...</BreadcrumbLink> {/* a; asChild via Slot */}
    </BreadcrumbItem>
    <BreadcrumbSeparator /> {/* li decorativo, aria-hidden, ChevronRight default */}
    <BreadcrumbItem>
      <BreadcrumbPage>...</BreadcrumbPage> {/* span não-link, aria-current="page" */}
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

`React.ComponentProps` do elemento nativo correspondente em cada export; `asChild` apenas em `BreadcrumbLink` (`@radix-ui/react-slot`, dependência existente); `data-slot` nos seis exports; separador decorativo com children sobrescrevíveis e sem prop `icon`; `BreadcrumbPage` não-link com `aria-current="page"` default. Server-compatible, sem estado, sem contexto, sem motion. Exports: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`.

Contrato do DropdownMenu (resumo — API nativa do Radix preservada):

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>...</DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuGroup>
      <DropdownMenuLabel>...</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem asChild>
        <Link href="...">...</Link>
      </DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>
```

Exports: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuItem`. Controlled/uncontrolled via `open`/`defaultOpen`/`onOpenChange` do Radix; Content em Portal com `sideOffset` default 4; Item com `inset`/`variant`/`asChild`; teclado/foco/ARIA delegados ao Radix.

## Site components — `components/site/` (9)

### Headers — `components/site/headers/` (5)

| Nome | Path | Tipo | Status | Reutilização | Observações |
|---|---|---|---|---|---|
| HeaderBasic | `components/site/headers/header-basic.tsx` | Header | Pronto | Alta | **Data-driven** (Evolução 038, migração — visual preservado). Contrato `HeaderNavItem`/`HeaderAction`/`HeaderBasicProps` (tipos locais); `brand` (`prefix`/`suffix`)/`navItems`/`action` obrigatórios; sem defaults internos; Client boundary preservado (`use client` + `usePathname` — destaque de rota ativa); consumers `/library/headers` (preview) com copy 1:1; **Evolução 007:** `MobileNav` no grupo direito (após o CTA) |
| HeaderCentered | `components/site/headers/header-centered.tsx` | Header | Pronto | Alta | **Data-driven** (Evolução 038, migração — visual preservado). Contrato `HeaderNavItem`/`HeaderCenteredProps` (tipos locais); `brand`/`navItems` obrigatórios; sem action (componente não tem CTA hoje); sem defaults internos; Client boundary preservado; consumers `/library/headers` (preview) e `app/(site)/layout.tsx` com copy 1:1; sem MobileNav — decisão Evolução 007 (flex-wrap funciona em mobile) |
| HeaderWithTopbar | `components/site/headers/header-with-topbar.tsx` | Header | Pronto | Alta | **Data-driven** (Evolução 038, migração — visual preservado). Contrato `HeaderNavItem`/`HeaderWithTopbarProps` (tipos locais); `brand`/`navItems`/`topbar` obrigatórios (`topbar.phone`/`email` obrigatórios, `note?` condicional); ícones Phone/Mail estruturais internos (lucide); sem defaults internos; Client boundary preservado; consumer `/library/headers` (preview) com copy 1:1; **Evolução 007:** `MobileNav` na linha principal |
| HeaderWithDropdown | `components/site/headers/header-with-dropdown.tsx` | Header | Pronto | Alta | **Evolução 039.** 4º header data-driven — primeiro com menu dropdown. Contrato `HeaderNavItem`/`HeaderDropdownItem`/`HeaderDropdownGroup`/`HeaderAction`/`HeaderWithDropdownProps` (tipos locais); `brand` (`prefix`/`suffix`)/`navItems`/`dropdown` obrigatórios; `action?` opcional com renderização condicional (zero default); sem defaults internos; Client boundary (`use client` + `usePathname` — destaque de rota ativa); **consome o primitive DropdownMenu (039) — nunca o Radix direto**; desktop: nav plana + dropdown (trigger `Button` ghost/sm real sob `DropdownMenuTrigger asChild` com `ChevronDown`; conteúdo com `DropdownMenuLabel` do grupo, `DropdownMenuSeparator` e items como `DropdownMenuItem asChild` + `Link` real); **mobile behavior:** `MobileNav` intocado (contrato da 007) recebe os destinos flattened `[...navItems, ...dropdown.items]` — mesmos destinos, nenhuma informação perdida, sem nested dropdown; `aria-label="Navegação principal"` (QLT-007); keys `item.href`; consumer `/library/headers` (preview, 4ª entry) com copy 1:1; dependência: `@radix-ui/react-dropdown-menu` via primitive |
| MobileNav | `components/site/headers/mobile-nav.tsx` | Componente interativo compartilhado (Client) | Pronto | Alta | **Evolução 007.** Contrato `MobileNavLink`/`MobileNavProps` (somente `links`); `Button` ghost/icon-lg (Menu/X) com `aria-label` dinâmico, `aria-expanded`, `aria-controls` via `useId`; painel condicional `<nav aria-label="Navegação principal">` com `ul[role=list]`; fecha por botão/Escape (devolve foco)/clique fora; sem Sheet/portal/focus trap; visível só abaixo de `md`; usado por HeaderBasic, HeaderWithTopbar e HeaderWithDropdown |

### Footers — `components/site/footers/` (3)

| Nome | Path | Tipo | Status | Reutilização | Observações |
|---|---|---|---|---|---|
| FooterColumns | `components/site/footers/footer-columns.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterLink`/`FooterLinkGroup`/`FooterColumnsProps` (tipos locais); `about` (`title`/`description`)/`navGroups`/`contact` (`title`/`items: string[]` — texto puro, não links)/`copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno — consumer ownership); Server Component preservado (import `Link` apenas); estrutura (grid `md:grid-cols-[2fr_1fr_1fr]`, spacing, border, responsive, tokens) interna; consumers `/library/footers` (`footerColumnsDemo`) e `/library/landing` (`footerColumnsLanding`) com copy 1:1; **Evolução 035:** nenhum trigger — o ponto de reabertura é apenas no FooterCta (footer real do site) |
| FooterCta | `components/site/footers/footer-cta.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterCtaProps` (tipos locais); `cta` (`eyebrow`/`title`/`description`/`action: {label, href}`)/`copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno); CTA como link real (`Button asChild` + `Link`, destino da 026 `/#contact` preservado); ArrowRight estrutural interno (lucide); **Evolução 035:** renderiza `ConsentPreferencesTrigger` na linha final como **integração estrutural interna (não é prop)** — Server permanece Server, trigger client leaf isolado (DEC-012); consumers `app/(site)/layout.tsx` (`footerCtaData`) e `/library/footers` (`footerCtaDemo`) com copy 1:1 |
| FooterSimple | `components/site/footers/footer-simple.tsx` | Footer | Pronto | Alta | **Data-driven** (Evolução 040, migração — visual preservado). Contrato `FooterSimpleProps` (tipos locais); `copyright`/`note` obrigatórios; sem defaults internos; copyright é string completa do consumer (sem `new Date()` interno); Server Component preservado (zero imports); estrutura (linha única, spacing, border, responsive, tokens) interna; consumer `/library/footers` (`footerSimpleDemo`) com copy 1:1; minimalista |

### Consent — `components/site/consent/` (1)

| Nome | Path | Tipo | Status | Reutilização | Observações |
|---|---|---|---|---|---|
| ConsentPreferences | `components/site/consent/consent-preferences.tsx` | Componente de comportamento (Client) | Pronto | Alta | **Evolução 035.** 1 entrada de catálogo com exports `ConsentPreferencesBanner` + `ConsentPreferencesTrigger` (mesmo client boundary); Client Component justificado (localStorage + interação); modelo `{version:1, necessary:true, analytics, marketing, updatedAt?}`; storage key namespaced versionada `svitordev:consent-preferences:v1`; JSON corrompido/versão incompatível tratado como ausência (fail-safe); leitura somente pós-mount (sem mismatch de hidratação, sem suppressHydrationWarning); banner não-modal (`section` + `aria-labelledby`, tabulação natural, sem focus trap); `<details>` nativo para Personalizar; labels reais htmlFor↔id; `role="status"` somente após ação de save; anti-dark-pattern (Aceitar e Recusar com o mesmo peso; Fechar ghost); copy factual — nenhuma integração externa ativa, nenhuma alegação jurídica; comunicação trigger→banner via custom event `svitordev:consent-preferences:open` (sem context global, sem lib de estado); DEC-012; integrado ao root layout (banner, filho último do body) e ao FooterCta (trigger); zero dependências novas; somente tokens; dark-only DEC-011 |

## Section components — `components/sections/` (32)

### Hero — `components/sections/hero/` (4)

| Nome | Path | Status | Observações |
|---|---|---|---|
| HeroCenterCta | `components/sections/hero/hero-center-cta.tsx` | Pronto | **Data-driven** (Evolução 010, migração — visual preservado). Contrato `HeroCenterAction`/`HeroCenterCtaProps` (tipos locais); `title` obrigatório; `description?`/`supportingText?`/`actions?`; uso típico de 1–2 actions (ausente/vazio → sem bloco de CTA); `Button asChild` — internos via `next/link`, protocolos/externos via `<a>`; sem eyebrow; sem `className` público; Server Component; demo na `/library/hero` (consumer) |
| HeroPrimary | `components/sections/hero/hero-primary.tsx` | Pronto | **Data-driven** (Evolução 031, migração — visual preservado). Contrato `HeroPrimaryAction`/`HeroPrimaryProps` (tipos locais); `title`/`actions` obrigatórios; `eyebrow?`/`description?`/`supportingText?`/`mediaTitle?`/`mediaBadge?`; sem defaults internos; `Button asChild` size lg — internos via `next/link`, protocolos/externos via `<a>` (convenção 001); media frame estrutural com rótulos vindos do consumer; Server Component; demo na `/library/hero` (consumer) |
| HeroSteps | `components/sections/hero/hero-steps.tsx` | Pronto | **Data-driven** (Evolução 032, migração — visual preservado). Tipos locais `HeroStep`/`HeroStepsAction`/`HeroStepsProps`; `title`/`steps` obrigatórios; `description?`/`action?`/`supportingText?` opcionais com renderização condicional; sem defaults internos; CTA único — internos via `next/link`, protocolos/externos via `<a>` (convenção 001); heading hierarchy sem skip (principal h1 + steps h2, Evolução 032); Server Component; consumers: home (`heroStepsHomeData`) e `/library/hero` (`heroStepsDemo`) |
| HeroMediaShowcase | `components/sections/hero/hero-media-showcase.tsx` | Pronto | **Data-driven** (Evolução 003). Composição vertical/showcase: conteúdo editorial centralizado no topo + media frame dominante full-width (mock HTML/Tailwind, sem imagem) + `figcaption` opcional; Server Component; entrance discreto via CSS/tw-animate-css — fade + pequeno translate-y, `motion-safe` (Evolução 012), estado final visível com reduced motion; demo na `/library/hero` |

### About — `components/sections/about/` (3)

| Nome | Path | Status | Observações |
|---|---|---|---|
| AboutSimple | `components/sections/about/about-simple.tsx` | Template | Layout simples |
| AboutSplit | `components/sections/about/about-split.tsx` | Template | Layout dividido |
| AboutTimeline | `components/sections/about/about-timeline.tsx` | Pronto | **Data-driven** (Evolução 037, migração — visual preservado). Contrato `AboutTimelineItem`/`AboutTimelineProps` (tipos locais); `title`/`items` obrigatórios; `description?`/`supportingText?` opcionais com renderização condicional; sem defaults internos; sem eyebrow/action/period (marcador = número do passo via índice); `desc` → `description` (naming do DS); Server Component; consumer `/library/about` (`aboutTimelineDemo`) com copy 1:1 |

### Services — `components/sections/services/` (3)

| Nome | Path | Status | Observações |
|---|---|---|---|
| ServicesGridSimple | `components/sections/services/services-grid-simple.tsx` | Pronto | **Data-driven** (Evolução 036, migração — visual preservado). Contrato `ServiceGridItem`/`ServicesGridSimpleProps` (tipos locais); `title`/`services` obrigatórios; `description?` opcional com renderização condicional; sem defaults internos; sem icon API e sem actions (componente não tem ícones nem CTA hoje); `desc` → `description` (naming do DS); Server Component; consumer `/library/services` (`servicesGridSimpleDemo`) com copy 1:1 |
| ServicesSplitWithHighlight | `components/sections/services/services-split-with-highlight.tsx` | Template | Dividido com destaque |
| ServicesWithIcons | `components/sections/services/services-with-icons.tsx` | Pronto | **Data-driven** (Evolução 036, migração — visual preservado). Contrato `ServiceWithIcon`/`ServicesWithIconsProps` (tipos locais); `title`/`services` obrigatórios; `description?` opcional com renderização condicional; sem defaults internos; `icon` = componente React (`React.ComponentType<{ className?: string }>` — lucide-react, dependência real do projeto); sem actions (nenhum CTA hoje); `desc` → `description` (naming do DS); Server Component; consumers: home (`servicesHomeData`) e `/library/services` (`servicesWithIconsDemo`) com copy 1:1 |

### Testimonials — `components/sections/testimonials/` (4)

| Nome | Path | Status | Observações |
|---|---|---|---|
| TestimonialsColumns | `components/sections/testimonials/testimonials-columns.tsx` | Template | Colunas |
| TestimonialsGrid | `components/sections/testimonials/testimonials-grid.tsx` | Template | Grade |
| TestimonialsHighlight | `components/sections/testimonials/testimonials-highlight.tsx` | Template | Destaque |
| TestimonialsRatingCards | `components/sections/testimonials/testimonials-rating-cards.tsx` | Pronto | **Data-driven** (Evolução 009). Rating + Avatar + review cards — quarta variante estrutural do grupo; contrato `ReviewItem`/`ReviewAvatar`/`TestimonialsRatingCardsProps` (tipos locais); rating inteiro 1–5 com normalização defensiva; exatamente 5 estrelas Lucide, accessible name `N de 5 estrelas`, ícones `aria-hidden`; semântica `article`/`blockquote`/`footer`; `avatar` obrigatório por item (`src` opcional, `fallback` obrigatório, sem geração automática de initials); `role` opcional; sem `className` público; Server Component consumindo o Avatar (client); layout 1 coluna mobile / 3 desktop; microinteraction de hover — translate-y mínimo + shadow discreto, protegida por `motion-safe`, estático com reduced motion (Evolução 012); sem ações interativas; demo na `/library/testimonials` (Variação 04) |

### Pricing — `components/sections/pricing/` (3)

| Nome | Path | Status | Observações |
|---|---|---|---|
| PricingHighlight | `components/sections/pricing/pricing-highlight.tsx` | Template | Destaque |
| PricingSimpleCards | `components/sections/pricing/pricing-simple-cards.tsx` | Template | Cards simples |
| PricingThreeTiers | `components/sections/pricing/pricing-three-tiers.tsx` | Pronto | **Data-driven** (Evolução 016, migração — visual preservado). Client Component justificado (estado do intervalo); toggle mensal/anual como grupo acessível `role="group"` com dois botões `aria-pressed` (selecionado = `default`, não selecionado = `outline`); teclado nativo; estado inicial `monthly`; preços como strings completas fornecidas pelo consumer (sem cálculo comercial); `featured` controla apenas o destaque do card; `action.variant` controla a variant do CTA; CTAs como links reais (convenção 001); features `string[]`; sem Badge forçado, sem `aria-live`, sem motion novo, sem dependência nova; consumers: `/library/pricing` (Variação 01) e home |

Contrato (resumo):

```ts
PricingInterval = "monthly" | "yearly"

PricingAction {
  label: string
  href: string
  variant?: "default" | "outline"
}

PricingPlan {
  name: string
  description?: string
  prices: Record<PricingInterval, string>
  features: string[]
  action: PricingAction
  featured?: boolean
}

PricingThreeTiersProps {
  eyebrow?: string
  title: string
  description?: string
  billingLabel: string
  monthlyLabel: string
  yearlyLabel: string
  plans: PricingPlan[]
}
```

### Contact — `components/sections/contact/` (3)

| Nome | Path | Status | Observações |
|---|---|---|---|
| ContactDetails | `components/sections/contact/contact-details.tsx` | Template | Detalhes + form; labels associados programaticamente (`htmlFor` + ids exclusivos — Evolução 015); 2 campos corretamente nomeados |
| ContactSimple | `components/sections/contact/contact-simple.tsx` | Template | Form simples; labels associados programaticamente (`htmlFor` + ids exclusivos — Evolução 015); 4 campos corretamente nomeados |
| ContactSplit | `components/sections/contact/contact-split.tsx` | Template | Dividido; labels associados programaticamente (`htmlFor` + ids exclusivos — Evolução 015); 4 campos corretamente nomeados |

### Newsletter — `components/sections/newsletter/` (1)

| Nome | Path | Status | Observações |
|---|---|---|---|
| NewsletterForm | `components/sections/newsletter/newsletter-form.tsx` | Pronto | **Data-driven — primeiro form funcional do Lab** (Evolução 014). Client Component justificado (estado, `useId`, submit); callback externo `onSubmit` — sem backend acoplado; estados idle/submitting/success/error; email controlado; `type="email"` + `required` + `autoComplete="email"`; label real com `htmlFor`/`useId`; input/button disabled em submitting; `aria-busy` no form; live region persistente única (`role="status"`, `aria-live="polite"`, `aria-atomic`); erro com `aria-invalid` + `aria-describedby`; success limpa o campo e remove o estado de erro; editar após success/error volta para idle; retry permitido; mobile stack / desktop inline; sem motion, sem dependência nova; demo na `/library/newsletter` |

Contrato (resumo):

```ts
NewsletterSubmitResult =
  | { success: true }
  | { success: false; message?: string }

NewsletterFormProps {
  eyebrow?: string
  title: string
  description?: string
  label: string
  placeholder?: string
  buttonLabel: string
  submittingLabel: string
  successMessage: string
  errorMessage: string
  onSubmit: (email: string) => Promise<NewsletterSubmitResult> | NewsletterSubmitResult
}
```

Estados: `idle → submitting → success | error`. Submitting desabilita input/button; success limpa o input; error preserva o input; editar após success/error volta para idle; retry permitido.

Acessibilidade: `<label htmlFor>` + `useId`; `aria-busy` durante submitting; live region persistente única `role="status"` (`aria-live="polite"`, `aria-atomic`); erro com `aria-invalid` + `aria-describedby`; success remove o estado de erro.

### CTA — `components/sections/cta/` (5)

| Nome | Path | Status | Observações |
|---|---|---|---|
| CtaBanner | `components/sections/cta/cta-banner.tsx` | Template | Banner |
| CtaSimple | `components/sections/cta/cta-simple.tsx` | Template | CTA simples |
| CtaSplit | `components/sections/cta/cta-split.tsx` | Template | Dividido |
| CtaSplitActions | `components/sections/cta/cta-split-actions.tsx` | Pronto | **Data-driven — contrato exemplar** (Evolução 001). Coluna editorial + painel de conversão; Server Component; links internos via `next/link`, protocolos/externos via `<a>` |
| StickyCtaBar | `components/sections/cta/sticky-cta-bar.tsx` | Pronto | **Data-driven** (Evolução 020). CTA compacta e persistente; `position: sticky; bottom: 0` — o comportamento sticky fica limitado pelo containing/scroll block no qual o componente é inserido (não é `fixed`, não gruda no viewport global); Server Component; CSS-only — sem scroll listeners, sem state; actions reais via `Button asChild` — internos via `next/link`, protocolos/externos via `<a>`; mobile-first (copy + actions empilhadas), horizontal em desktop; root `<aside>`; sem motion, sem z-index customizado, sem compensação de safe-area; sem dependência nova; demo na `/library/cta` (scroll container próprio da página) |

Contrato do StickyCtaBar (resumo):

```ts
export type StickyCtaAction = {
  label: string
  href: string
  variant?: "default" | "outline"
}

export type StickyCtaBarProps = {
  title: string
  description?: string
  actions: StickyCtaAction[]
}
```

### Logos — `components/sections/logos/` (1)

| Nome | Path | Status | Observações |
|---|---|---|---|
| LogosStrip | `components/sections/logos/logos-strip.tsx` | Pronto | **Data-driven** (Evolução 002). Faixa de wordmarks tipográficos; Server Component; sem imagem/links/motion; demo na `/library/logos` |

### Stats — `components/sections/stats/` (1)

| Nome | Path | Status | Observações |
|---|---|---|---|
| StatsGrid | `components/sections/stats/stats-grid.tsx` | Pronto | **Data-driven** (Evolução 005). Grid de números de destaque (`value` + `label` + `description` opcional) com badge de contexto via `Badge` (004); Server Component; `ul[role=list]` 2 colunas no mobile / 4 no desktop; sem motion; demo na `/library/stats` |

### Features — `components/sections/features/` (2)

| Nome | Path | Status | Observações |
|---|---|---|---|
| FeatureComparison | `components/sections/features/feature-comparison.tsx` | Pronto | **Data-driven** (Evolução 011). Tabela HTML semântica real de recursos entre opções dinâmicas; `values` keyed por `ComparisonOption.id`; `boolean \| string`; fallback defensivo para valor ausente (distinto de `false`); `Recurso` como primeiro column header; `scope="col"`/`scope="row"`; Check/X Lucide `aria-hidden` com textos acessíveis via sr-only (Incluído/Não incluído/Não informado); Server Component; mobile com scroll horizontal interno controlado; sem pricing, sem CTA, sem highlight, sem grupos, sem JS responsivo; demo na `/library/features` |
| StickyColumnSplit | `components/sections/features/sticky-column-split.tsx` | Pronto | **Data-driven** (Evolução 021). Section editorial de duas colunas — coluna de contexto à esquerda, conteúdo detalhado à direita; responsiva: mobile em fluxo normal, `md` grid de 2 colunas ainda sem sticky, `lg+` coluna esquerda sticky (`md:self-start lg:sticky lg:top-8`) limitada pelo containing block; Server Component; CSS-only — sem JS de scroll, sem scrollspy; items semânticos `<article>` (título `h3` + descrição); root `<section>`; sem z-index customizado, sem motion, sem dependência nova; demo na `/library/features` |

Contrato do StickyColumnSplit (resumo):

```ts
export type StickyColumnItem = {
  title: string
  description: string
}

export type StickyColumnSplitProps = {
  eyebrow?: string
  title: string
  description?: string
  items: StickyColumnItem[]
}
```

Contrato (resumo):

```ts
ComparisonValue = boolean | string

ComparisonOption {
  id: string
  label: string
}

ComparisonFeature {
  label: string
  values: Record<string, ComparisonValue>
}

FeatureComparisonProps {
  eyebrow?: string
  title: string
  description?: string
  options: ComparisonOption[]
  features: ComparisonFeature[]
}
```

### FAQ — `components/sections/faq/` (1)

| Nome | Path | Status | Observações |
|---|---|---|---|
| FaqAccordion | `components/sections/faq/faq-accordion.tsx` | Pronto | **Data-driven** (Evolução 018). FAQ reutilizável — primeiro consumer real do Accordion (017); contrato simples (`FaqItem`/`FaqAccordionProps` — tipos locais); Server Component (sem `"use client"`); `answer: string`; `type="single"` + `collapsible` — uma resposta por vez, item aberto pode colapsar; nenhum state wrapper próprio (o estado vive no primitive Client); visual editorial/neutro; sem Card por item; sem motion adicional; nenhuma dependência nova; demo na `/library/faq` |

Contrato (resumo):

```ts
export type FaqItem = {
  question: string
  answer: string
}

export type FaqAccordionProps = {
  eyebrow?: string
  title: string
  description?: string
  items: FaqItem[]
}
```

Server/Client boundary: `FaqAccordion` = Server Component; Accordion primitive = Client Component. A página `/library/faq` também é Server Component.

Modo: `<Accordion type="single" collapsible>`, sem wrapper de estado próprio.

Semântica: título da section em `h2`; perguntas usam o Header interno do Radix; Trigger permanece o `button` real do Radix; nenhum heading manual duplicado; ARIA de disclosure fornecida pelo Radix.

### Gallery — `components/sections/gallery/` (1)

| Nome | Path | Status | Observações |
|---|---|---|---|
| GalleryTabs | `components/sections/gallery/gallery-tabs.tsx` | Pronto | **Data-driven** (Evolução 034). Grid de mídia usando o primitive Tabs (029) como parte funcional — cada aba alterna um conjunto real de itens; contrato `GalleryTabsProps` (`eyebrow?`/`title`/`description?`/`sets`; `GallerySet` com `items: GalleryItem[]` — tipos locais); Server Component (client boundary apenas no primitive Tabs; estado é do Radix — uncontrolled, sem state wrapper próprio); mídia = placeholder estrutural HTML/Tailwind (padrão do projeto — sem `<img>`, sem asset externo, sem `next/image`); cards `article`/`h3`; header `h2`; somente tokens existentes; sem motion; nenhuma dependência nova; demo na `/library/gallery`; consumers: `/library/gallery` e `/library/services-page` (Evolução 044 — Composition: Services page) |

Contrato (resumo):

```ts
export type GalleryItem = {
  id: string
  title: string
  description?: string
}

export type GallerySet = {
  id: string
  label: string
  items: GalleryItem[]
}

export type GalleryTabsProps = {
  eyebrow?: string
  title: string
  description?: string
  sets: GallerySet[]
}
```

Server/Client boundary: `GalleryTabs` = Server Component; Tabs primitive = Client Component. A página `/library/gallery` também é Server Component. Estado das tabs é do Radix (uncontrolled via `defaultValue`) — nenhum estado manual no Builder.

Semântica: título da section em `h2`; cards `article` com `h3`; placeholder de mídia decorativo (`aria-hidden`, sem `<img>`); teclado/ARIA das tabs fornecidos pelo Radix (tablist/tab/tabpanel, setas, Home/End, `aria-selected`, `aria-controls`); painel inativo desmontado pelo Radix; sem links falsos.

## Wrappers / shells (2)

| Nome | Path | Finalidade |
|---|---|---|
| SectionsShell | `components/sections/library-shell.tsx` | Wrapper de navegação do `/library` |
| Library layout | `app/library/layout.tsx` | Wrapper que aplica `SectionsShell` |

---

## Compositions (pages — não contam no catálogo de componentes)

Pages diretas montadas exclusivamente por composição de componentes existentes (precedente: Evolução 022). Não são componentes reutilizáveis — não entram na contagem total acima.

| Rota | Evolução | Composição |
|---|---|---|
| `/library/landing` | 022 | HeroMediaShowcase → LogosStrip → StatsGrid → FeatureComparison → TestimonialsRatingCards → PricingThreeTiers → FaqAccordion → CtaSplitActions → StickyCtaBar → FooterColumns |
| `/library/pricing-page` | 041 | HeaderBasic → HeroPrimary → PricingThreeTiers → FeatureComparison → FaqAccordion → CtaSplitActions → FooterColumns |
| `/library/contact-page` | 042 | HeaderBasic → HeroPrimary → ContactSplit → CtaSplitActions → FooterColumns |
| `/library/about-page` | 043 | HeaderBasic → HeroPrimary → (AboutTimeline + StatsGrid) → CtaSplitActions → FooterColumns |
| `/library/services-page` | 044 | HeaderBasic → HeroPrimary → (ServicesGridSimple + ServicesWithIcons) → GalleryTabs → TestimonialsRatingCards → FaqAccordion → CtaSplitActions → FooterColumns |

## Observações de reutilização

- Componentes `ui/` são base e sem conteúdo hardcoded (prontos para reutilização direta).
- Componentes `site/` e `sections/` são **templates** — estrutura reutilizável, mas com conteúdo hardcoded que deve ser substituído por dados do projeto.
- Catálogo vivo (preview visual) = `/library`.
