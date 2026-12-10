// app/library/about-page/page.tsx
// Evolução 043 — composition About page montada exclusivamente com peças
// existentes e maduras do laboratório (precedente: /library/pricing-page,
// /library/contact-page e /library/landing). Zero component novo, zero
// primitive novo, zero refatoração. Header/Footer data-driven pos-038/040
// reutilizados sem modificar contratos; AboutTimeline (037) e StatsGrid
// (005) reutilizados sem modificar contratos (QLT-005 permanece 14).
// Server Component — as Client boundaries vivem nos próprios components
// (MobileNav via HeaderBasic).
// Demo data pertence ao consumer (page).
import type { Metadata } from "next";

import { HeaderBasic } from "@/components/site/headers/header-basic";
import { FooterColumns } from "@/components/site/footers/footer-columns";
import { HeroPrimary } from "@/components/sections/hero/hero-primary";
import { AboutTimeline } from "@/components/sections/about/about-timeline";
import { StatsGrid } from "@/components/sections/stats/stats-grid";
import { CtaSplitActions } from "@/components/sections/cta/cta-split-actions";

export const metadata: Metadata = {
  title: "Library · About Page",
  description:
    "Composition de página sobre a empresa montada com componentes existentes da biblioteca.",
};

// Arquitetura fechada aprovada na T1 (auditoria do Goal 043):
// HeaderBasic → HeroPrimary → wrapper id="about" (AboutTimeline +
// StatsGrid) → CtaSplitActions → FooterColumns.
// Âncora local única: #about — resolvida pelo wrapper <div id="about">
// criado AQUI na page (decisão fechada na T1: nenhum component About
// renderiza ID nativo, diferente do ContactSplit da 042). Consumers
// reais: navItem + action do HeaderBasic e action da HeroPrimary.
// Zero href="#".

// Header data-driven pos-038 (HeaderBasicProps) — consumer dono dos dados.
// Contratos não modificados; href é string livre (fragmentos locais válidos).
const headerData = {
  brand: { prefix: "Sua", suffix: "Empresa" },
  navItems: [
    { href: "#about", label: "Sobre" },
  ],
  action: { label: "Falar com a equipe", href: "#about" },
};

const heroData = {
  eyebrow: "Sobre nós",
  title: "Conheça a história e os números por trás do nosso trabalho.",
  description:
    "Composição de uma About page completa usando apenas componentes maduros do laboratório — mesmos padrões da landing, da pricing page e da contact page, foco em apresentação da empresa.",
  actions: [
    { label: "Conhecer a trajetória", href: "#about", variant: "default" as const },
    { label: "Ver o blog", href: "/blog", variant: "outline" as const },
  ],
};

// AboutTimeline data-driven (037) — consumer dono dos dados; copy no tom
// neutro das demais compositions do Lab.
const aboutTimelineData = {
  title: "Um pouco da nossa trajetória",
  description:
    "Uma história construída ao lado de clientes que confiam no nosso trabalho e crescem junto conosco.",
  items: [
    {
      title: "Início das atividades",
      description:
        "Primeiros atendimentos, entendendo na prática as principais necessidades dos clientes e da área de atuação.",
    },
    {
      title: "Crescimento e consolidação",
      description:
        "Ampliação da carteira de clientes, organização dos processos internos e aprofundamento em serviços especializados.",
    },
    {
      title: "Atuação atual",
      description:
        "Atendimento focado em oferecer soluções personalizadas, com acompanhamento próximo e foco em resultados concretos para cada cliente.",
    },
  ],
  supportingText:
    "Você pode adaptar os textos dessa linha do tempo para escritórios, clínicas, consultorias e outros tipos de empresas, mantendo a mesma estrutura visual.",
};

// StatsGrid data-driven (005) — consumer dono dos dados; métricas
// demonstrativas no padrão do Lab (valores textuais, sem cálculo).
const statsData = {
  eyebrow: "Em números",
  title: "Resultados que falam pelo nosso trabalho",
  description:
    "Alguns números que resumem a forma como atendemos e acompanhamos cada cliente.",
  items: [
    { value: "120+", label: "Clientes atendidos", description: "Em diferentes áreas de atuação" },
    { value: "8", label: "Anos de atuação", description: "Com processos cada vez mais maduros" },
    { value: "98%", label: "Satisfação", description: "Avaliação média dos atendimentos" },
    { value: "15", label: "Especialidades", description: "Serviços cobertos pela equipe" },
  ],
};

// CTA final com destinos reais (convenção 001): mailto para contato direto
// e rota interna para o blog. Sem href="#" — todo destino resolve.
const ctaActions = [
  { label: "Falar com um especialista", href: "mailto:contato@suaempresa.com", variant: "default" as const },
  { label: "Ver o blog", href: "/blog", variant: "outline" as const },
];

// FooterColumns data-driven (040) — consumer dono dos dados; destinos da 026
// preservados (navegação real para a home), como na landing, pricing page
// e contact page.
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

export default function LibraryAboutPagePage() {
  return (
    <>
      <HeaderBasic {...headerData} />

      <HeroPrimary {...heroData} />

      {/* Âncora local #about — wrapper da page (decisão da T1: nenhum
          component About renderiza ID nativo). Consumers reais: navItem +
          action do HeaderBasic e action da HeroPrimary. Envolve o bloco
          editorial "sobre" (timeline + métricas) — ID único na rota. */}
      <div id="about">
        <AboutTimeline {...aboutTimelineData} />

        <StatsGrid {...statsData} />
      </div>

      <CtaSplitActions
        eyebrow="Comece agora"
        title="Quer saber como podemos ajudar o seu negócio?"
        description="Fale com a equipe e descubra o formato de atendimento mais adequado para o seu momento."
        supportingText="Resposta em até 1 dia útil. Sem compromisso e sem enrolação."
        actions={ctaActions}
      />

      <FooterColumns {...footerColumnsData} />
    </>
  );
}