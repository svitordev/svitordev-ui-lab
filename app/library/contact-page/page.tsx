// app/library/contact-page/page.tsx
// Evolução 042 — composition Contact page montada exclusivamente com peças
// existentes e maduras do laboratório (precedente: /library/pricing-page e
// /library/landing). Zero component novo, zero primitive novo, zero
// refatoração. Header/Footer data-driven pos-038/040 reutilizados sem
// modificar contratos; ContactSplit (028, com Alert) reutilizado sem
// modificar contrato (QLT-005 permanece 14).
// Server Component — as Client boundaries vivem nos próprios components
// (ContactSplit, MobileNav via HeaderBasic).
// Demo data pertence ao consumer (page).
import type { Metadata } from "next";

import { HeaderBasic } from "@/components/site/headers/header-basic";
import { FooterColumns } from "@/components/site/footers/footer-columns";
import { HeroPrimary } from "@/components/sections/hero/hero-primary";
import { ContactSplit } from "@/components/sections/contact/contact-split";
import { CtaSplitActions } from "@/components/sections/cta/cta-split-actions";

export const metadata: Metadata = {
  title: "Library · Contact Page",
  description:
    "Composition de página de contato montada com componentes existentes da biblioteca.",
};

// Arquitetura fechada aprovada na T1 (auditoria do Goal 042):
// HeaderBasic → HeroPrimary → ContactSplit → CtaSplitActions → FooterColumns.
// Âncora local única: #contact — resolvida NATIVAMENTE pelo <section
// id="contact"> do ContactSplit (decisão fechada na T1: NÃO criar wrapper
// id="contact", que duplicaria o ID). Consumers reais: navItem + action do
// HeaderBasic e action da HeroPrimary. Zero href="#".

// Header data-driven pos-038 (HeaderBasicProps) — consumer dono dos dados.
// Contratos não modificados; href é string livre (fragmentos locais válidos).
const headerData = {
  brand: { prefix: "Sua", suffix: "Empresa" },
  navItems: [
    { href: "#contact", label: "Contato" },
  ],
  action: { label: "Falar com a equipe", href: "#contact" },
};

const heroData = {
  eyebrow: "Contato",
  title: "Fale com a equipe e conte o que o seu negócio precisa.",
  description:
    "Composição de uma Contact page completa usando apenas componentes maduros do laboratório — mesmos padrões da landing e da pricing page, foco em conversão por contato.",
  actions: [
    { label: "Ir para o formulário", href: "#contact", variant: "default" as const },
    { label: "Ver o blog", href: "/blog", variant: "outline" as const },
  ],
};

// CTA final com destinos reais (convenção 001): mailto para contato direto
// e rota interna para o blog. Sem href="#" — todo destino resolve.
const ctaActions = [
  { label: "Falar com um especialista", href: "mailto:contato@suaempresa.com", variant: "default" as const },
  { label: "Ver o blog", href: "/blog", variant: "outline" as const },
];

// FooterColumns data-driven (040) — consumer dono dos dados; destinos da 026
// preservados (navegação real para a home), como na landing e na pricing page.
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

export default function LibraryContactPagePage() {
  return (
    <>
      <HeaderBasic {...headerData} />

      <HeroPrimary {...heroData} />

      {/* Âncora local #contact é NATIVA do ContactSplit (<section id="contact">).
          Consumers reais: navItem + action do HeaderBasic e action da HeroPrimary.
          Nenhum wrapper id="contact" é criado aqui (evita ID duplicado). */}
      <ContactSplit />

      <CtaSplitActions
        eyebrow="Comece agora"
        title="Prefere contato direto? Fale com a equipe."
        description="Se já sabe o que procura, use um dos canais abaixo — respondemos em até 1 dia útil."
        supportingText="Sem compromisso e sem enrolação."
        actions={ctaActions}
      />

      <FooterColumns {...footerColumnsData} />
    </>
  );
}