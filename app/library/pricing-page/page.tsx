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