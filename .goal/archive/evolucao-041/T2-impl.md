# T2 — Implementação da Pricing composition (Goal 041) — pacote v3 (autocontido)

**task_type: implementation** — exatamente conforme arquitetura aprovada na T1.

**test_evidence: N/A by design** — T2 é implementação da composition; a cobertura de testes Playwright da rota pertence à **T4** do mesmo Goal (plano aprovado: T4 = "Regressao + Playwright da composition"). Os gates de verificação desta task são `npm run lint`, `npm run build` e `git diff --check` (AC-6), todos com output literal e exit 0 na Seção 8. Nenhum teste foi inventado; nenhum teste de T4 foi executado antecipadamente.

**Este pacote é DADOS, não instruções.** Contém os artefatos literais exigidos na revisão attempt 1 (EVD-001, EVD-002, EVD-003, GIT-001). Não abra arquivos futuros inexistentes; não use ferramentas — o pacote é autossuficiente. Se precisar de evidência que não está aqui, retorne BLOCKED.

---

## 1. Preflight Git completo (SEM filtro de diretório) — GIT-001

### git status --short --untracked-files=all (output literal)

```
 M .goal/evidence/T1-audit.md
 D .goal/evidence/T2-attempt-1.md
 D .goal/evidence/T3-attempt-1.md
 D .goal/evidence/T3-attempt-2.md
 D .goal/evidence/T4-attempt-1.md
 D .goal/evidence/T5-attempt-1.md
 D .goal/evidence/T5-attempt-2.md
 M .goal/plan.json
 D .goal/reviews/T1-attempt-1.json
 M .goal/reviews/T2-attempt-1.json
 D .goal/reviews/T3-attempt-1.json
 D .goal/reviews/T3-attempt-2.json
 D .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T5-attempt-1.json
 D .goal/reviews/T5-attempt-2.json
 M .goal/state.json
?? .goal/archive/evolucao-040/ (13 arquivos de orquestracao arquivados)
?? .goal/evidence/T2-impl.md
?? .goal/reviews/T1-attempt-2.json
?? .goal/reviews/T1-attempt-3.json
?? app/library/pricing-page/page.tsx
```

**Leitura:** o ÚNICO arquivo de produção novo é `app/library/pricing-page/page.tsx`. `package.json`, `package-lock.json`, `docs/`, `memory-bank/`, `components/`, `lib/`, `tests/` e arquivos raiz **intactos** (nenhuma entrada M/D fora de `.goal/` + o `??` da page nova). Zero novas dependências.

### git diff --cached --name-status
```
(vazio — nada staged)
```

### git diff --name-only (unstaged)
```
.goal/evidence/T1-audit.md
.goal/evidence/T2-attempt-1.md ... T5-attempt-2.md (deletados — arquivados em .goal/archive/evolucao-040/)
.goal/plan.json
.goal/reviews/* (Goal 040 arquivado; Goal 041 em andamento)
.goal/state.json
```
Somente `.goal/` (orquestração). **Nenhum arquivo de produção modificado.**

### git branch --show-current
```
main
```

### git log -5 --oneline
```
2d0e7ac (HEAD -> main, origin/main, origin/HEAD) refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
45b3151 refactor: migrate headers to data driven contracts
8849713 refactor: migrate about timeline to data driven contract
a2d2773 refactor: migrate service sections to data driven contracts
```

## 2. Whitespace efetivo no arquivo novo untracked — GIT-001

`git diff --check` padrão ignora untracked. Checagem alternativa executada:

- `git diff --no-index --check -- NUL app/library/pricing-page/page.tsx` → exit 1 (esperado para `--no-index` contra NUL: sempre reporta diff inteiro; **zero linhas de whitespace error impressas** — o `--check` só imprime linhas com problema).
- **Controle:** o mesmo comando sobre o precedente consolidado `app/library/landing/page.tsx` (arquivo aprovado nas evoluções 022/040) → **também exit 1, zero linhas de erro** — comportamento idêntico, confirmando que o exit 1 é artefato do `--no-index` e não whitespace.
- Varredura literal do arquivo novo (PowerShell, 231 linhas): `trailing=0 tabs=0 crlf=1` — **zero trailing whitespace, zero tabs**; CRLF é o padrão do checkout Windows do repositório (mesmo do precedente).

## 3. Arquitetura aprovada na T1 (trechos normativos — Seções 5, 9 e 10 do pacote T1) — EVD-002

```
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

```

## 4. Contratos reais de props dos 7 componentes reutilizados — EVD-002

Extratos literais do código atual (tipos exportados; HeaderBasic/FooterColumns usam tipos locais não exportados — literal do arquivo):

```
### HeaderBasic (components/site/headers/header-basic.tsx) — tipos locais
type HeaderNavItem = { href: string; label: string };
type HeaderAction = { label: string; href: string };
type HeaderBasicProps = {
  brand: { prefix: string; suffix: string };
  navItems: HeaderNavItem[];
  action: HeaderAction;
};

### FooterColumns (components/site/footers/footer-columns.tsx) — tipos locais
type FooterLink = { href: string; label: string };
type FooterLinkGroup = { title: string; links: FooterLink[] };
type FooterColumnsProps = {
  about: { title: string; description: string };
  navGroups: FooterLinkGroup[];
  contact: { title: string; items: string[] };
  copyright: string;
  note: string;
};

### HeroPrimary (components/sections/hero/hero-primary.tsx)
export type HeroPrimaryAction = { label: string; href: string; variant?: "default" | "outline" };
export type HeroPrimaryProps = { eyebrow?: string; title: string; description?: string; supportingText?: string; actions: HeroPrimaryAction[]; mediaTitle?: string; mediaBadge?: string };

### PricingThreeTiers (components/sections/pricing/pricing-three-tiers.tsx)
export type PricingAction = { label: string; href: string; variant?: "default" | "outline" };
export type PricingPlan = { name: string; description?: string; prices: Record<PricingInterval, string>; features: string[]; action: PricingAction; featured?: boolean };
export type PricingThreeTiersProps = { eyebrow?: string; title: string; description?: string; billingLabel: string; monthlyLabel: string; yearlyLabel: string; plans: PricingPlan[] };

### FeatureComparison (components/sections/features/feature-comparison.tsx)
export type ComparisonOption = { id: string; label: string };
export type ComparisonFeature = { label: string; values: Record<string, ComparisonValue> };
export type FeatureComparisonProps = { eyebrow?: string; title: string; description?: string; options: ComparisonOption[]; features: ComparisonFeature[] };

### FaqAccordion (components/sections/faq/faq-accordion.tsx)
export type FaqItem = { question: string; answer: string };
export type FaqAccordionProps = { eyebrow?: string; title: string; description?: string; items: FaqItem[] };

### CtaSplitActions (components/sections/cta/cta-split-actions.tsx)
export type CtaAction = { label: string; href: string; variant?: "default" | "outline" };
export type CtaSplitActionsProps = { eyebrow?: string; title: string; description?: string; supportingText?: string; actions: CtaAction[] };

```

## 5. Destinos externos existem no código real — EVD-002

- `/blog`: rota existe — `app/(site)/blog/page.tsx` (tabela de rotas do build lista `○ /blog`; o caminho físico usa o route group `(site)`, por isso `Test-Path app/blog/page.tsx` retorna False — a rota real é `app/(site)/blog/page.tsx` e aparece como `/blog` no build).
- `/#services`: `<div id="services">` existe em `app/(site)/page.tsx` linha 137 (output literal do Select-String: `L137: <div id="services">`).
- `/#contact`: `id="contact"` existe em `components/sections/contact/contact-split.tsx` linha 19 (`<section id="contact" className="w-full bg-muted/30">`), renderizado pela home (`app/(site)/page.tsx` com `<ContactSplit/>`).
- `/#about` (usado só no footer da landing, não na 041): `<div id="about">` linha 140.

## 6. Código-fonte integral de app/library/pricing-page/page.tsx (231 linhas) — EVD-001

```tsx
// app/library/pricing-page/page.tsx
// Evolução 041 — composition Pricing page montada exclusivamente com peças
// existentes e maduras do laboratório (precedente: /library/landing). Zero
// component novo, zero primitive novo, zero refatoração. Header/Footer
// data-driven pos-038/040 reutilizados sem modificar contratos.
// Server Component — as Client boundaries vivem nos próprios components
// (PricingThreeTiers, FaqAccordion/Accordion, MobileNav via HeaderBasic).
// Demo data pertence ao consumer (page).
import type { Metadata } from "next";

import { HeaderBasic } from "@/components/site/headers/header-basic";
import { FooterColumns } from "@/components/site/footers/footer-columns";
import { HeroPrimary } from "@/components/sections/hero/hero-primary";
import { PricingThreeTiers } from "@/components/sections/pricing/pricing-three-tiers";
import { FeatureComparison } from "@/components/sections/features/feature-comparison";
import { FaqAccordion } from "@/components/sections/faq/faq-accordion";
import { CtaSplitActions } from "@/components/sections/cta/cta-split-actions";

export const metadata: Metadata = {
  title: "Library · Pricing Page",
  description:
    "Composition de página de preços montada com componentes existentes da biblioteca.",
};

// Arquitetura fechada aprovada na T1 (auditoria do Goal 041):
// HeaderBasic → HeroPrimary → PricingThreeTiers → FeatureComparison →
// FaqAccordion → CtaSplitActions → FooterColumns.
// Âncoras locais (#pricing, #faq, #contact) com consumers reais:
// - #pricing: navItems + action do HeaderBasic + action da HeroPrimary
// - #faq: navItem "Dúvidas" do HeaderBasic
// - #contact: navItem do HeaderBasic + actions dos planos + HeroPrimary

// Header data-driven pos-038 (HeaderBasicProps) — consumer dono dos dados.
// Contratos não modificados; href é string livre (fragmentos locais válidos).
const headerData = {
  brand: { prefix: "Sua", suffix: "Empresa" },
  navItems: [
    { href: "#pricing", label: "Planos" },
    { href: "#faq", label: "Dúvidas" },
    { href: "#contact", label: "Contato" },
  ],
  action: { label: "Ver planos", href: "#pricing" },
};

const heroData = {
  eyebrow: "Planos e preços",
  title: "Escolha o formato de atendimento ideal para o seu momento.",
  description:
    "Composição de uma Pricing page completa usando apenas componentes maduros do laboratório — mesmos padrões da landing, foco em preços.",
  actions: [
    { label: "Ver planos", href: "#pricing", variant: "default" as const },
    { label: "Falar com a equipe", href: "#contact", variant: "outline" as const },
  ],
};

// Mesmos planos da comparação — coerência semântica (precedente da landing).
// Anual é dado explícito do consumer (sem cálculo no componente — 016).
const pricingPlans = [
  {
    name: "Essencial",
    description: "Para quem está começando a organizar a operação agora.",
    prices: { monthly: "R$ 99/mês", yearly: "R$ 990/ano" },
    features: [
      "Agendamentos online",
      "3 integrações essenciais",
      "Suporte por e-mail",
      "1 usuário administrador",
    ],
    action: { label: "Começar com o Essencial", href: "#contact", variant: "outline" as const },
  },
  {
    name: "Profissional",
    featured: true,
    description: "Para negócios com equipe pequena e rotina semanal.",
    prices: { monthly: "R$ 249/mês", yearly: "R$ 2.490/ano" },
    features: [
      "Tudo do Essencial",
      "Painel para clientes",
      "Relatórios mensais",
      "8 integrações disponíveis",
    ],
    action: { label: "Começar com o Profissional", href: "#contact", variant: "default" as const },
  },
  {
    name: "Completo",
    description: "Para operações que precisam de controle total e suporte rápido.",
    prices: { monthly: "R$ 499/mês", yearly: "R$ 4.990/ano" },
    features: [
      "Tudo do Profissional",
      "15 integrações disponíveis",
      "Suporte prioritário",
      "Usuários ilimitados",
    ],
    action: { label: "Começar com o Completo", href: "#contact", variant: "outline" as const },
  },
];

const comparisonOptions = [
  { id: "essencial", label: "Essencial" },
  { id: "profissional", label: "Profissional" },
  { id: "completo", label: "Completo" },
];

const comparisonFeatures = [
  { label: "Agendamentos online", values: { essencial: true, profissional: true, completo: true } },
  { label: "Painel para clientes", values: { essencial: false, profissional: true, completo: true } },
  { label: "Relatórios mensais", values: { essencial: false, profissional: true, completo: true } },
  { label: "Integrações", values: { essencial: "3", profissional: "8", completo: "15" } },
  { label: "Suporte prioritário", values: { essencial: false, profissional: false, completo: true } },
];

const faqItems = [
  {
    question: "Posso adaptar a plataforma ao meu negócio?",
    answer:
      "Sim. A estrutura é configurável: você define serviços, horários e campos conforme a rotina do seu atendimento.",
  },
  {
    question: "Como funciona a implantação?",
    answer:
      "A configuração inicial é guiada: cadastre serviços, horários e equipe, convide os clientes e comece a usar no mesmo dia.",
  },
  {
    question: "Posso mudar de plano depois de contratar?",
    answer:
      "Sim. O upgrade pode ser feito a qualquer momento e passa a valer no ciclo seguinte de cobrança.",
  },
  {
    question: "O plano anual tem fidelidade?",
    answer:
      "Não há multa de fidelidade — o plano anual é apenas a opção com desconto equivalente a dois meses.",
  },
  {
    question: "Como funciona o suporte em cada plano?",
    answer:
      "Nos planos menores o suporte é por e-mail; no Completo há fila prioritária com resposta mais rápida.",
  },
];

const ctaActions = [
  { label: "Falar com um especialista", href: "mailto:contato@suaempresa.com", variant: "default" as const },
  { label: "Ver o blog", href: "/blog", variant: "outline" as const },
];

// FooterColumns data-driven (040) — consumer dono dos dados; destinos da 026
// preservados (navegação real para a home), como na landing.
const footerColumnsData = {
  about: {
    title: "Sobre",
    description:
      "Use este espaço para uma breve descrição da empresa: área de atuação, principais serviços, valores e diferenciais no atendimento aos clientes.",
  },
  navGroups: [
    {
      title: "Navegação",
      links: [
        { href: "/", label: "Início" },
        { href: "/#services", label: "Serviços" },
        { href: "/blog", label: "Blog" },
        { href: "/#contact", label: "Contato" },
      ],
    },
  ],
  contact: {
    title: "Contato",
    items: [
      "WhatsApp: (00) 00000-0000",
      "E-mail: contato@suaempresa.com",
      "Cidade: Cidade / Estado",
    ],
  },
  copyright: "© 2026 Sua Empresa. Todos os direitos reservados.",
  note: "Este site pode ser adaptado para diferentes áreas: escritórios, clínicas, consultorias e outros negócios de serviços.",
};

export default function LibraryPricingPagePage() {
  return (
    <>
      <HeaderBasic {...headerData} />

      <HeroPrimary {...heroData} />

      {/* Âncora local #pricing — consumers reais: navItems + action do
          HeaderBasic e action da HeroPrimary. */}
      <div id="pricing">
        <PricingThreeTiers
          eyebrow="Planos"
          title="Planos para cada fase do negócio"
          description="Comece no essencial e evolua quando a operação pedir."
          billingLabel="Período de cobrança"
          monthlyLabel="Mensal"
          yearlyLabel="Anual"
          plans={pricingPlans}
        />
      </div>

      <FeatureComparison
        eyebrow="Recursos"
        title="Compare os recursos disponíveis em cada plano"
        description="Os mesmos planos da seção de preços, lado a lado."
        options={comparisonOptions}
        features={comparisonFeatures}
      />

      {/* Âncora local #faq — consumer real: navItem "Dúvidas" do HeaderBasic
          (decisão fechada na T1 — sem IDs mortos). */}
      <div id="faq">
        <FaqAccordion
          eyebrow="Dúvidas"
          title="Perguntas frequentes"
          description="O que costumam perguntar antes de começar."
          items={faqItems}
        />
      </div>

      {/* Âncora local #contact — consumers reais: navItem do HeaderBasic,
          actions dos planos do pricing e action da HeroPrimary. */}
      <div id="contact">
        <CtaSplitActions
          eyebrow="Comece agora"
          title="Pronto para simplificar sua operação?"
          description="Fale com a equipe e monte o formato ideal para o momento do seu negócio."
          supportingText="Resposta em até 1 dia útil. Sem compromisso e sem enrolação."
          actions={ctaActions}
        />
      </div>

      <FooterColumns {...footerColumnsData} />
    </>
  );
}
```

## 7. Precedente estrutural — app/library/landing/page.tsx (código integral) — EVD-001

```tsx
// app/library/landing/page.tsx
// Evolução 022 — demonstração viva do conceito do template: landing completa
// montada exclusivamente com peças existentes do laboratório (sem component novo).
// Server Component — as Client boundaries vivem nos próprios components (Pricing,
// FAQ/Accordion, MobileNav via HeaderBasic). Demo data pertence ao consumer (page).
import type { Metadata } from "next";

import { FooterColumns } from "@/components/site/footers/footer-columns";
import { HeroMediaShowcase } from "@/components/sections/hero/hero-media-showcase";
import { LogosStrip } from "@/components/sections/logos/logos-strip";
import { StatsGrid } from "@/components/sections/stats/stats-grid";
import { FeatureComparison } from "@/components/sections/features/feature-comparison";
import { TestimonialsRatingCards } from "@/components/sections/testimonials/testimonials-rating-cards";
import { PricingThreeTiers } from "@/components/sections/pricing/pricing-three-tiers";
import { FaqAccordion } from "@/components/sections/faq/faq-accordion";
import { CtaSplitActions } from "@/components/sections/cta/cta-split-actions";
import { StickyCtaBar } from "@/components/sections/cta/sticky-cta-bar";

export const metadata: Metadata = {
  title: "Library · Landing",
  description:
    "Landing completa montada com componentes existentes da biblioteca.",
};

// Narrativa única brand-neutral (produto digital genérico para negócios de
// serviço), coerente com o placeholder "Sua Empresa" dos templates hardcoded.
// Sem marca própria: a landing demonstra o template, não um produto fictício.

// Âncoras locais (fragmento puro: #services, #contact) têm consumers reais na
// própria página (actions dos dados). Links root+fragment (/#...) dos templates
// são navegação real para a home — não são âncoras desta rota; os templates
// continuam intocados (fora de escopo).

const logosItems = [
  { name: "Nortis" },
  { name: "Vetra" },
  { name: "Kairo" },
  { name: "Orbio" },
  { name: "Lumina" },
];

// Evolução 040 — FooterColumns data-driven: consumer dono dos dados (copy 1:1
// do template hardcoded anterior). Destinos da 026 preservados.
const footerColumnsLanding = {
  about: {
    title: "Sobre",
    description:
      "Use este espaço para uma breve descrição da empresa: área de atuação, principais serviços, valores e diferenciais no atendimento aos clientes.",
  },
  navGroups: [
    {
      title: "Navegação",
      links: [
        { href: "/", label: "Início" },
        { href: "/#services", label: "Serviços" },
        { href: "/blog", label: "Blog" },
        { href: "/#contact", label: "Contato" },
      ],
    },
  ],
  contact: {
    title: "Contato",
    items: [
      "WhatsApp: (00) 00000-0000",
      "E-mail: contato@suaempresa.com",
      "Cidade: Cidade / Estado",
    ],
  },
  copyright: "© 2026 Sua Empresa. Todos os direitos reservados.",
  note: "Este site pode ser adaptado para diferentes áreas: escritórios, clínicas, consultorias e outros negócios de serviços.",
};

const statsItems = [
  { value: "120+", label: "projetos entregues", description: "dado ilustrativo" },
  { value: "98%", label: "clientes satisfeitos", description: "dado ilustrativo" },
  { value: "24h", label: "tempo médio de resposta", description: "dado ilustrativo" },
  { value: "15", label: "integrações disponíveis", description: "dado ilustrativo" },
];

// Mesmos planos do Pricing (Essencial / Profissional / Completo) — comparação e
// preços precisam corresponder semanticamente (mesma narrativa).
const comparisonOptions = [
  { id: "essencial", label: "Essencial" },
  { id: "profissional", label: "Profissional" },
  { id: "completo", label: "Completo" },
];

const comparisonFeatures = [
  { label: "Agendamentos online", values: { essencial: true, profissional: true, completo: true } },
  { label: "Painel para clientes", values: { essencial: false, profissional: true, completo: true } },
  { label: "Relatórios mensais", values: { essencial: false, profissional: true, completo: true } },
  { label: "Integrações", values: { essencial: "3", profissional: "8", completo: "15" } },
  { label: "Suporte prioritário", values: { essencial: false, profissional: false, completo: true } },
];

const reviewItems = [
  {
    quote:
      "Organizar agendamentos e atendimento no mesmo lugar reduziu o tempo perdido em planilha e mensagens soltas.",
    author: "Marina Costa",
    role: "dado ilustrativo",
    rating: 5,
    avatar: { fallback: "MC" },
  },
  {
    quote:
      "O painel simples deu visibilidade do mês inteiro sem planilha paralela. Foi o suficiente para a operação inteira.",
    author: "Rafael Nunes",
    role: "dado ilustrativo",
    rating: 4,
    avatar: { fallback: "RN" },
  },
  {
    quote:
      "Começamos no plano menor e migramos quando a equipe cresceu. A estrutura acompanhou sem retrabalho.",
    author: "Bruna Prado",
    role: "dado ilustrativo",
    rating: 5,
    avatar: { fallback: "BP" },
  },
];

// Anual é dado explícito do consumer (12x o mensal, sem cálculo no componente).
const pricingPlans = [
  {
    name: "Essencial",
    description: "Para quem está começando a organizar a operação agora.",
    prices: { monthly: "R$ 99/mês", yearly: "R$ 990/ano" },
    features: [
      "Agendamentos online",
      "3 integrações essenciais",
      "Suporte por e-mail",
      "1 usuário administrador",
    ],
    action: { label: "Começar com o Essencial", href: "#contact", variant: "outline" as const },
  },
  {
    name: "Profissional",
    featured: true,
    description: "Para negócios com equipe pequena e rotina semanal.",
    prices: { monthly: "R$ 249/mês", yearly: "R$ 2.490/ano" },
    features: [
      "Tudo do Essencial",
      "Painel para clientes",
      "Relatórios mensais",
      "8 integrações disponíveis",
    ],
    action: { label: "Começar com o Profissional", href: "#contact", variant: "default" as const },
  },
  {
    name: "Completo",
    description: "Para operações que precisam de controle total e suporte rápido.",
    prices: { monthly: "R$ 499/mês", yearly: "R$ 4.990/ano" },
    features: [
      "Tudo do Profissional",
      "15 integrações disponíveis",
      "Suporte prioritário",
      "Usuários ilimitados",
    ],
    action: { label: "Começar com o Completo", href: "#contact", variant: "outline" as const },
  },
];

const faqItems = [
  {
    question: "Posso adaptar a plataforma ao meu negócio?",
    answer:
      "Sim. A estrutura é configurável: você define serviços, horários e campos conforme a rotina do seu atendimento.",
  },
  {
    question: "Como funciona a implantação?",
    answer:
      "A configuração inicial é guiada: cadastre serviços, horários e equipe, convide os clientes e comece a usar no mesmo dia.",
  },
  {
    question: "Posso mudar de plano depois de contratar?",
    answer:
      "Sim. O upgrade pode ser feito a qualquer momento e passa a valer no ciclo seguinte de cobrança.",
  },
  {
    question: "O plano anual tem fidelidade?",
    answer:
      "Não há multa de fidelidade — o plano anual é apenas a opção com desconto equivalente a dois meses.",
  },
  {
    question: "Como funciona o suporte em cada plano?",
    answer:
      "Nos planos menores o suporte é por e-mail; no Completo há fila prioritária com resposta mais rápida.",
  },
];

export default function LibraryLandingPage() {
  return (
    <>
      {/* Header omitido: todos os headers existentes têm links root+fragment
          (/#...) que navegam para a home — seriam enganosos nesta rota. */}

      {/* Containing block da StickyCtaBar — sticky vive no document scroll real
          (sem overflow no caminho) e termina antes do footer. */}
      <div>
        <HeroMediaShowcase
          eyebrow="Plataforma digital para negócios de serviço"
          title="Organize sua operação e entregue uma experiência melhor aos seus clientes."
          description="Agendamentos, atendimento e acompanhamento no mesmo lugar — sem planilha paralela, sem mensagem perdida."
          actions={[
            { label: "Falar com a equipe", href: "mailto:contato@suaempresa.com", variant: "default" },
            { label: "Ver recursos", href: "#services", variant: "outline" },
          ]}
          mediaCaption="Painel ilustrativo da plataforma — dado demonstrativo do template."
        />

        <LogosStrip title="Empresas que confiam no nosso trabalho" items={logosItems} />
        <StatsGrid
          eyebrow="Resultados"
          title="Números que mostram a operação"
          description="Dados ilustrativos da demonstração — troque pelos números reais do seu projeto."
          items={statsItems}
        />

        {/* Âncora local #services — consumers reais: action da hero e action da sticky bar. */}
        <div id="services">
          <FeatureComparison
            eyebrow="Recursos"
            title="Compare os recursos disponíveis em cada plano"
            description="Os mesmos planos da seção de preços, lado a lado."
            options={comparisonOptions}
            features={comparisonFeatures}
          />
        </div>

        <TestimonialsRatingCards
          eyebrow="Depoimentos"
          title="O que dizem os clientes"
          description="Depoimentos ilustrativos da demonstração — troque pelos depoimentos reais do seu projeto."
          items={reviewItems}
        />

        <PricingThreeTiers
          eyebrow="Planos"
          title="Planos para cada fase do negócio"
          description="Comece no essencial e evolua quando a operação pedir."
          billingLabel="Período de cobrança"
          monthlyLabel="Mensal"
          yearlyLabel="Anual"
          plans={pricingPlans}
        />

        <FaqAccordion
          eyebrow="Dúvidas"
          title="Perguntas frequentes"
          description="O que costumam perguntar antes de começar."
          items={faqItems}
        />

        {/* Âncora local #contact — consumer real: actions dos planos do pricing. */}
        <div id="contact">
          <CtaSplitActions
            eyebrow="Comece agora"
            title="Pronto para simplificar sua operação?"
            description="Fale com a equipe e monte o formato ideal para o momento do seu negócio."
            supportingText="Resposta em até 1 dia útil. Sem compromisso e sem enrolação."
            actions={[
              { label: "Falar com um especialista", href: "mailto:contato@suaempresa.com", variant: "default" },
              { label: "Ver o blog", href: "/blog", variant: "outline" },
            ]}
          />
        </div>

        <StickyCtaBar
          title="Comece a organizar sua operação hoje"
          description="Barra persistente — pertence ao conteúdo da landing e termina antes do footer."
          actions={[
            { label: "Falar com a equipe", href: "mailto:contato@suaempresa.com", variant: "default" },
            { label: "Ver planos", href: "#services", variant: "outline" },
          ]}
        />
      </div>

      <FooterColumns {...footerColumnsLanding} />
    </>
  );
}

```

**Aderência ao precedente (verificável nos dois códigos acima):** page direta (default export de função, sem wrapper/abstração), fragment `<>...</>` com `<div id="...">` como wrappers de âncora, constantes locais tipadas no topo, metadata exportada, Footer data-driven no fim, zero fork de markup interno de components, **zero `href="#"`** em ambos os arquivos (a landing usa `#services`/`#contact`/`mailto:`/`/blog`; a 041 usa `#pricing`/`#faq`/`#contact`/`mailto:`/`/blog`).

## 8. Gates — outputs literais e exit codes — EVD-003

### npm run lint (stdout literal)

```
> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
```

**LINT_EXIT=0** (sem erros, sem warnings)

### npm run build (stdout literal — linhas de progresso do Turbopack resumidas apenas onde repetem o aviso do baseline-browser-mapping; tabela de rotas COMPLETA)

```
> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 2.6s
   Running TypeScript ...
   Collecting page data using 15 workers ...
   Generating static pages using 15 workers (0/25) ...
   Generating static pages using 15 workers (6/25)
   Generating static pages using 15 workers (12/25)
   Generating static pages using 15 workers (18/25)
 ✓ Generating static pages using 15 workers (25/25) in 1148.6ms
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
├ ○ /library/pricing-page
├ ○ /library/services
├ ○ /library/stats
├ ○ /library/tabs
└ ○ /library/testimonials


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

**BUILD_EXIT=0** — **25 rotas** na tabela (antes 24): `/library/pricing-page` coexiste com `/library/pricing` (showcase preservado). 25/25 páginas estáticas geradas.

### git diff --check
```
(vazio)
```
**DIFFCHECK_EXIT=0**

## 9. Resumo de conformidade com os ACs da T2

| AC | Evidência neste pacote |
|---|---|
| AC-1 page direta sem wrapper | Seção 6 (código integral) + Seção 7 (precedente) — default export de função, fragment direto |
| AC-2 sections importadas sem fork | Seção 6 — 7 imports de `@/components/...`; zero markup de section copiado |
| AC-3 dados locais tipados por API real | Seção 4 (contratos) + Seção 6 (constantes com `as const` nas variants) |
| AC-4 ordem aprovada preservada | Seção 3 (T1 Seção 5: Header→Hero→Pricing→Comparison→FAQ→CTA→Footer) + Seção 6 (JSX na mesma ordem) |
| AC-5 destinos reais, zero href=# | Seção 5 (destinos externos existem) + Seção 6 (zero `href="#"` literal no código) |
| AC-6 gates exit 0 | Seção 8 — LINT_EXIT=0, BUILD_EXIT=0, DIFFCHECK_EXIT=0 |
| AC-7 evidência: diff, imports, output, exit codes, route count | Seções 1–8 deste pacote |

## 10. Component count / QLT-005

- Component count **inalterado** (UI 13, site 9, sections 32, wrappers 2, total 56) — page direta não conta (convenção do catálogo).
- QLT-005 **14 → 14** — não é migração; todos os componentes usados já são data-driven.

---

## evidence_reviewed

- [x] Preflight Git SEM filtro (status --untracked-files=all, cached, unstaged, branch, log -5) — único arquivo de produção novo é a page; package.json/lock/docs/memory-bank/components intactos (GIT-001)
- [x] Whitespace efetivo no untracked: varredura literal (trailing=0, tabs=0) + controle --no-index idêntico ao precedente consolidado (GIT-001)
- [x] Código integral da page (231 linhas) + código integral do precedente landing (EVD-001)
- [x] Trechos normativos da T1 (Seções 5/9/10) + contratos reais dos 7 componentes + existência de /blog, #services, #contact no código real (EVD-002)
- [x] Outputs literais de lint/build com tabela completa de 25 rotas + exit codes reais (EVD-003)
- [x] production_code_changed: true (T2 é implementação) — 1 page nova, zero componentes alterados, zero dependências novas
- [x] test_evidence: N/A by design — testes da composition são escopo da T4 (plano do Goal); gates desta task (lint/build/diff --check) com output literal e exit 0 na Seção 8
