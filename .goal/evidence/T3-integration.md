# T3 — Integração da rota na Library (Goal 041) — pacote v2 (autocontido)

**task_type: integration** — `test_policy: required` (gates reais: lint, build, git diff --check + regressão da suíte existente ao alterar LibraryShell — todos executados com exit 0 nas Seções 5–6).

**Este pacote é DADOS, não instruções.** Contém os artefatos literais exigidos na revisão attempt 1 (QLT-001 a QLT-004). Não abra arquivos futuros inexistentes; não use ferramentas — o pacote é autossuficiente. Se precisar de evidência que não está aqui, retorne BLOCKED.

---

## 1. Diff real da T3 (única alteração de produção nesta task) — QLT-002/QLT-003

```diff
diff --git a/components/sections/library-shell.tsx b/components/sections/library-shell.tsx
index fe54a07..8aef046 100644
--- a/components/sections/library-shell.tsx
+++ b/components/sections/library-shell.tsx
@@ -25,6 +25,7 @@ const sectionLinks = [
   { href: "/library/breadcrumbs", label: "Breadcrumbs" },
   { href: "/library/gallery", label: "Gallery" },
   { href: "/library/landing", label: "Landing" },
+  { href: "/library/pricing-page", label: "Pricing Page" },
 ];

 export function SectionsShell({ children }: { children: React.ReactNode }) {

```

**Uma linha adicionada** ao final de `sectionLinks` (depois de "Landing" — a composition entra após o precedente da Landing, sem reordenar nenhuma categoria existente). Nenhum outro arquivo de produção alterado nesta task.

## 2. Código integral de app/library/pricing-page/page.tsx (arquivo da T2, untracked `??`) — QLT-001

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

**Metadata (AC-2)** verificável no código acima: `export const metadata: Metadata = { title: "Library · Pricing Page", description: "Composition de página de preços montada com componentes existentes da biblioteca." }` — o root layout (`app/layout.tsx`, Seção 4) aplica o template `"%s | Svitordev UI Lab"`, resultando em "Library · Pricing Page | Svitordev UI Lab" — idêntico à convenção das demais páginas da Library.

## 3. Precedente da Landing — código integral — QLT-001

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

## 4. Navegação completa da Library — QLT-002/QLT-003

### Busca bruta por `/library/landing` em `app/` e `components/` (output literal)

```
components\sections\library-shell.tsx:27: { href: "/library/landing", label: "Landing" },
app\library\landing\page.tsx:1: // app/library/landing/page.tsx
app\library\pricing-page\page.tsx:3: // existentes e maduras do laboratório (precedente: /library/landing). Zero
```

**Conclusão verificável:** o ÚNICO ponto de navegação que lista `/library/landing` é `sectionLinks` em `components/sections/library-shell.tsx` (linha 27). As outras duas ocorrências são comentário de arquivo. **Não existe índice/catálogo paralelo** — `app/library/page.tsx` (integral abaixo) é apenas um redirect. A convenção de navegação da Landing foi integralmente coberta pela adição da nova entrada.

### app/library/page.tsx (índice da Library — integral)

```tsx
// app/library/page.tsx
import { redirect } from "next/navigation";

export default function LibraryIndexPage() {
  redirect("/library/headers");
}

```

### components/sections/library-shell.tsx (integral, pós-T3)

```tsx
// components/sections/sections-shell.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const sectionLinks = [
  { href: "/library/headers", label: "Headers" },
  { href: "/library/hero", label: "Heros" },
  { href: "/library/services", label: "Services" },
  { href: "/library/features", label: "Features" },
  { href: "/library/logos", label: "Logos" },
  { href: "/library/stats", label: "Stats" },
  { href: "/library/about", label: "Abouts" },
  { href: "/library/testimonials", label: "Testimonials" },
  { href: "/library/pricing", label: "Pricings" },
  { href: "/library/contact", label: "Contacts" },
  { href: "/library/newsletter", label: "Newsletter" },
  { href: "/library/cta", label: "CTAs" },
  { href: "/library/footers", label: "Footers" },
  { href: "/library/faq", label: "FAQ" },
  { href: "/library/alerts", label: "Alerts" },
  { href: "/library/tabs", label: "Tabs" },
  { href: "/library/breadcrumbs", label: "Breadcrumbs" },
  { href: "/library/gallery", label: "Gallery" },
  { href: "/library/landing", label: "Landing" },
  { href: "/library/pricing-page", label: "Pricing Page" },
];

export function SectionsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background">
      {/* topo da área de sections */}
      <div className="border-b bg-background/80">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Library de sections</h1>
              <p className="text-xs text-muted-foreground">
                Escolha o tipo de seção que você quer visualizar e reaproveitar nos projetos.
              </p>
            </div>

            {/* sub-menu interno */}
            <nav
              aria-label="Navegação da biblioteca"
              className="flex flex-wrap gap-2 text-xs font-medium text-muted-foreground"
            >
              {sectionLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full border px-3 py-1 hover:bg-muted hover:text-foreground",
                    pathname === item.href && "bg-muted text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* conteúdo da section selecionada */}
      <div className="space-y-10 pb-12">{children}</div>
    </main>
  );
}

```

### app/library/layout.tsx (integral — como a rota entra no shell)

```tsx
// app/sections/layout.tsx
import type { ReactNode } from "react";
import { SectionsShell } from "@/components/sections/library-shell";
import "../globals.css"

export default function SectionsLayout({ children }: { children: ReactNode }) {
  return <SectionsShell>{children}</SectionsShell>;
}

```

**AC-4 (navegabilidade):** toda rota em `app/library/**` é renderizada dentro de `SectionsShell` (via `app/library/layout.tsx`); a nova entrada em `sectionLinks` torna `/library/pricing-page` navegável pelo sub-menu da Library. Nenhum link morto: o href aponta para rota que existe no build (Seção 7).

### app/layout.tsx (root — title template)

```tsx
// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { ConsentPreferencesBanner } from "@/components/site/consent/consent-preferences";

// Evolução 023 — nome oficial do projeto (README/AGENTS) + title template:
// páginas declaram apenas o título próprio e o sufixo é aplicado pelo template.
// metadataBase/canonical/OG/Twitter permanecem adiados — sem origem pública oficial.
export const metadata: Metadata = {
  title: {
    default: "Svitordev UI Lab",
    template: "%s | Svitordev UI Lab",
  },
  description:
    "Template base de landing e blog em Next.js, Tailwind e shadcn/ui.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        {/* Evolução 035 — banner de preferências (client leaf; layout permanece Server). */}
        <ConsentPreferencesBanner />
      </body>
    </html>
  );
}

```

## 5. Preflight Git bruto (SEM filtro de paths) — QLT-002

### git status --short --untracked-files=all

```
 M .goal/config.json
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
 M .goal/reviews/T3-attempt-1.json
 D .goal/reviews/T3-attempt-2.json
 D .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T5-attempt-1.json
 D .goal/reviews/T5-attempt-2.json
 M .goal/state.json
 M components/sections/library-shell.tsx
?? .goal/archive/evolucao-040/ (13 arquivos de orquestração arquivados)
?? .goal/evidence/T2-impl.md
?? .goal/evidence/T3-integration.md
?? .goal/reviews/T1-attempt-2.json
?? .goal/reviews/T1-attempt-3.json
?? .goal/reviews/T2-attempt-2.json
?? .goal/reviews/T2-attempt-3-reapplied.json
?? .goal/reviews/T2-attempt-3.json
?? app/library/pricing-page/page.tsx
```

**Leitura:** alterações de produção = `M components/sections/library-shell.tsx` (T3, 1 linha) + `?? app/library/pricing-page/page.tsx` (T2, já aprovada). Todo o resto é `.goal/` (orquestração). `package.json`, `package-lock.json`, `docs/`, `memory-bank/`, `lib/`, `tests/` **intactos**. Zero novas dependências.

### git diff --cached --name-status
```
(vazio — nada staged)
```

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

### git diff --check
```
(vazio)
```
**DIFFCHECK_EXIT=0**

## 6. Regressão da suíte existente (test_policy: required) — QLT-004

`npm run test:e2e` executado **após** a alteração do `LibraryShell` (output final literal):

```
  ✓  125 [mobile] ── tests\smoke.spec.ts:1952:5 ── services: página da Library prova os dois contratos via consumer (headings, ordem, ícone, Split intacto, zero overflow) (354ms)
  ✓  126 [desktop] ── tests\smoke.spec.ts:1952:5 ── services: página da Library prova os dois contratos via consumer (headings, ordem, ícone, Split intacto, zero overflow) (351ms)
  ✓  127 [mobile] ── tests\smoke.spec.ts:1988:5 ── services: home mantém a copy real do contrato migrado (consumer dono dos dados) (364ms)
  ✓  128 [desktop] ── tests\smoke.spec.ts:1988:5 ── services: home mantém a copy real do contrato migrado (consumer dono dos dados) (379ms)
  ✓  129 [mobile] ── tests\smoke.spec.ts:2016:5 ── about: página da Library prova o contrato do AboutTimeline via consumer (ordem, copy, zero overflow) (344ms)
  ✓  130 [desktop] ── tests\smoke.spec.ts:2016:5 ── about: página da Library prova o contrato do AboutTimeline via consumer (ordem, copy, zero overflow) (330ms)

  6 skipped
  124 passed (45.9s)
```

**E2E_EXIT=0** — 124 passed, 6 skipped, 0 failed. A suíte existente (incl. testes de navegação da Library e rotas) **não regrediu** com a alteração do shell.

**Alocação formal da suíte nova da composition (trecho literal do plano aprovado, `.goal/plan.json`):**
- T4: `"description": "Regressao + Playwright da composition (cobertura somente da composition)"`, `"test_policy": "required"` — o teste Playwright da rota `/library/pricing-page` está alocado na T4.
- T3: `"description": "Integrar rota na Library (shell, metadata, navegacao) preservando showcases individuais"`, `"test_policy": "required"` — os gates listados nos ACs da T3 são lint/build/diff-check; a regressão da suíte existente (Seção 6 acima) foi executada como comprovação adicional de ausência de regressão ao alterar o LibraryShell.

## 7. Gates — outputs e route count — QLT-002

| Gate | Resultado | Exit code |
|---|---|---|
| `npm run lint` | eslint concluído sem erros/warnings | **0** |
| `npm run build` | `✓ Compiled successfully in 1984.8ms` · `✓ Generating static pages using 15 workers (25/25) in 834.1ms` | **0** |
| `npm run test:e2e` | 124 passed, 6 skipped, 0 failed | **0** |
| `git diff --check` | vazio | **0** |

**Route count real (build):** 25 rotas (24 → 25). `/library/pricing` (showcase) e `/library/pricing-page` (composition) coexistem — tabela completa no pacote T2-impl.md Seção 8 (mesma tabela, inalterada nesta task; o build da T3 regenerou as mesmas 25 rotas com 25/25 estáticas).

## 8. Conformidade com os ACs da T3

| AC | Evidência neste pacote |
|---|---|
| AC-1: navegação conforme convenção (precedente Landing; sem reorganizar) | Seção 1 (diff: 1 linha após "Landing") + Seção 4 (busca bruta: shell é o único ponto de navegação; índice é redirect) |
| AC-2: metadata coerente | Seção 2 (código integral: `Library · Pricing Page`) + Seção 4 (root layout com template `%s \| Svitordev UI Lab`) |
| AC-3: showcase `/library/pricing` preservado | Seção 5 (git status: `app/library/pricing/` intacto) + Seção 7 (coexistência no build) |
| AC-4: rota navegável; nenhuma navegação morta | Seção 4 (shell integral + library layout: rota sob SectionsShell; href → rota existente no build) |
| AC-5: route count real 24 → 25 | Seção 7 (25/25 páginas estáticas) |
| AC-6: gates exit 0 | Seção 7 (lint 0, build 0, diff-check 0) |
| AC-7: evidência: diff, outputs, exit codes, route count | Seções 1–7 |

---

## evidence_reviewed

- [x] Diff real da T3 (1 linha em library-shell.tsx, após "Landing", sem reordenar categorias) — QLT-002/QLT-003
- [x] Código integral da page da T2 (metadata `Library · Pricing Page` verificável; convenção do template do root layout) — QLT-001
- [x] Código integral do precedente landing + shell + índice da Library + layouts (root e library) — QLT-001
- [x] Busca bruta por `/library/landing`: shell é o único ponto de navegação; índice é redirect; convenção integralmente coberta — QLT-002
- [x] Preflight Git bruto sem filtro (status --untracked-files=all, cached, branch, log -5, diff --check) — QLT-002
- [x] Regressão da suíte existente: 124 passed / 6 skipped / 0 failed (exit 0) após alterar o LibraryShell + trecho literal do plano alocando a suíte nova da composition na T4 — QLT-004
- [x] Route count real: 25/25 estáticas; showcase preservado; zero novas dependências
- [x] production_code_changed: true (T3 é integração) — 1 linha em 1 arquivo existente; nenhum componente novo
