// app/library/services-page/page.tsx
// Evolução 044 — composition Services page montada exclusivamente com peças
// existentes e maduras do laboratório (precedente: /library/pricing-page,
// /library/contact-page e /library/about-page). Valida as migrações 034
// (GalleryTabs), 036 (ServicesGridSimple + ServicesWithIcons) e 040
// (FooterColumns) com consumer real. Zero component novo, zero primitive
// novo, zero refatoração. Header/Footer data-driven pos-038/040 reutilizados
// sem modificar contratos; GalleryTabs (034) e ServicesGridSimple/
// ServicesWithIcons (036) reutilizados sem modificar contratos (QLT-005
// permanece 14). Server Component — as Client boundaries vivem nos próprios
// components (MobileNav via HeaderBasic, Tabs via GalleryTabs, Accordion via
// FaqAccordion). Demo data pertence ao consumer (page).
import type { Metadata } from "next";
import { Globe2, LayoutDashboard, Workflow } from "lucide-react";

import { HeaderBasic } from "@/components/site/headers/header-basic";
import { FooterColumns } from "@/components/site/footers/footer-columns";
import { HeroPrimary } from "@/components/sections/hero/hero-primary";
import {
  ServicesGridSimple,
  type ServicesGridSimpleProps,
} from "@/components/sections/services/services-grid-simple";
import {
  ServicesWithIcons,
  type ServicesWithIconsProps,
} from "@/components/sections/services/services-with-icons";
import {
  GalleryTabs,
  type GallerySet,
} from "@/components/sections/gallery/gallery-tabs";
import {
  TestimonialsRatingCards,
  type ReviewItem,
} from "@/components/sections/testimonials/testimonials-rating-cards";
import {
  FaqAccordion,
  type FaqAccordionProps,
} from "@/components/sections/faq/faq-accordion";
import { CtaSplitActions } from "@/components/sections/cta/cta-split-actions";

export const metadata: Metadata = {
  title: "Library · Services Page",
  description:
    "Composition de página de serviços montada com componentes existentes da biblioteca.",
};

// Arquitetura fechada aprovada na T1 (auditoria do Goal 044):
// HeaderBasic → HeroPrimary → wrapper id="services" (ServicesGridSimple +
// ServicesWithIcons) → GalleryTabs → TestimonialsRatingCards → FaqAccordion →
// CtaSplitActions → FooterColumns.
// Âncora local única: #services — resolvida pelo wrapper <div id="services">
// criado AQUI na page (decisão fechada na T1: nenhum component Services/
// Gallery/Testimonials/FAQ renderiza ID nativo). Consumers reais: navItem +
// action do HeaderBasic e action da HeroPrimary. Zero href="#".

// Header data-driven pos-038 (HeaderBasicProps) — consumer dono dos dados.
// Contratos não modificados; href é string livre (fragmentos locais válidos).
const headerData = {
  brand: { prefix: "Sua", suffix: "Empresa" },
  navItems: [
    { href: "#services", label: "Serviços" },
  ],
  action: { label: "Solicitar orçamento", href: "#services" },
};

const heroData = {
  eyebrow: "Nossos serviços",
  title: "Soluções completas para o crescimento do seu negócio.",
  description:
    "Composição de uma Services page completa usando apenas componentes maduros do laboratório — mesmos padrões da landing, da pricing page, da contact page e da about page, foco em apresentação de serviços e prova social.",
  actions: [
    { label: "Conhecer os serviços", href: "#services", variant: "default" as const },
    { label: "Ver o blog", href: "/blog", variant: "outline" as const },
  ],
};

// ServicesGridSimple data-driven (036) — consumer dono dos dados; copy no tom
// neutro das demais compositions do Lab.
const servicesGridSimpleData: ServicesGridSimpleProps = {
  title: "Como sua empresa ajuda os clientes",
  description:
    "Uma visão geral dos principais serviços, deixando claro o que o cliente pode esperar ao escolher o seu atendimento.",
  services: [
    {
      title: "Serviços principais",
      description:
        "Destaque os serviços que são o centro do seu trabalho, explicando de forma simples o que cada um resolve.",
    },
    {
      title: "Atendimento personalizado",
      description:
        "Mostre como o atendimento é adaptado à realidade de cada cliente, reforçando proximidade, confiança e clareza.",
    },
    {
      title: "Suporte e acompanhamento",
      description:
        "Explique como funciona o acompanhamento após a contratação: canais de contato, horários e tipo de suporte oferecido.",
    },
  ],
};

// ServicesWithIcons data-driven (036) — consumer dono dos dados; ícones
// lucide-react (dependência real do projeto).
const servicesWithIconsData: ServicesWithIconsProps = {
  title: "Serviços que geram resultado para o seu negócio",
  description:
    "O foco é facilitar a rotina, dar mais segurança nas decisões e melhorar a experiência de quem é atendido pela sua empresa.",
  services: [
    {
      title: "Atendimento especializado",
      description:
        "Serviços pensados para as necessidades reais dos clientes, com foco em orientação clara e soluções práticas.",
      icon: Globe2,
    },
    {
      title: "Gestão e organização",
      description:
        "Apoio na organização de rotinas, prazos, documentos e informações, trazendo mais controle para o dia a dia.",
      icon: LayoutDashboard,
    },
    {
      title: "Otimização de processos",
      description:
        "Análise e melhoria de processos internos, reduzindo retrabalho e tornando o atendimento mais ágil e eficiente.",
      icon: Workflow,
    },
  ],
};

// GalleryTabs data-driven (034) — consumer dono dos dados; conjuntos reais
// alternados pelo primitive Tabs. Mídia = placeholder estrutural (padrão do
// projeto — nenhuma imagem real).
const gallerySets: GallerySet[] = [
  {
    id: "conjunto-a",
    label: "Conjunto A",
    items: [
      {
        id: "a-1",
        title: "Peça de destaque",
        description: "Primeiro item do conjunto, com título e descrição próprios.",
      },
      {
        id: "a-2",
        title: "Peça secundária",
        description: "Segundo item mantendo o mesmo grid e a mesma hierarquia.",
      },
      {
        id: "a-3",
        title: "Peça de apoio",
        description: "Terceiro item fechando o grid em três colunas no desktop.",
      },
    ],
  },
  {
    id: "conjunto-b",
    label: "Conjunto B",
    items: [
      {
        id: "b-1",
        title: "Outro conjunto, mesmos dados de contrato",
        description: "O conteúdo do painel acompanha a aba selecionada.",
      },
      {
        id: "b-2",
        title: "Item com descrição longa",
        description:
          "Texto maior para provar quebra de linha e espaçamento consistente entre cards.",
      },
    ],
  },
  {
    id: "conjunto-c",
    label: "Conjunto C",
    items: [
      {
        id: "c-1",
        title: "Item sem descrição",
      },
      {
        id: "c-2",
        title: "Item com descrição",
        description: "Renderização condicional de descrição conforme o contrato.",
      },
    ],
  },
];

// TestimonialsRatingCards data-driven — consumer dono dos dados; único
// testimonials data-driven (grid/columns/highlight são hardcoded — descartados
// na T1). Avatar fallback obrigatório; rating normalizado internamente.
const NEUTRAL_AVATAR_DATA_URL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23a78bfa'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%23ede9fe'/%3E%3Ccircle cx='20' cy='34' r='12' fill='%23ede9fe'/%3E%3C/svg%3E";

const testimonialsItems: ReviewItem[] = [
  {
    quote: "\u201cResumo direto: organizou a rotina e melhorou o atendimento.\u201d",
    author: "Ana Souza",
    role: "Consultora",
    rating: 5,
    avatar: {
      src: NEUTRAL_AVATAR_DATA_URL,
      alt: "",
      fallback: "AS",
    },
  },
  {
    quote: "\u201cA implantação foi tranquila, o time acompanhou cada etapa com clareza, e o resultado apareceu já nas primeiras semanas de uso no dia a dia da equipe.\u201d",
    author: "Ricardo Almeida Albuquerque",
    role: "Diretor de Operações",
    rating: 4,
    avatar: {
      fallback: "RA",
    },
  },
  {
    quote: "\u201cSuporte atencioso do começo ao fim do projeto.\u201d",
    author: "Beatriz Lima",
    rating: 5,
    avatar: {
      fallback: "BL",
    },
  },
];

// FaqAccordion data-driven — consumer dono dos dados; accordion acessível
// (uma resposta por vez, operável por teclado).
const faqData: FaqAccordionProps = {
  eyebrow: "Dúvidas frequentes",
  title: "Perguntas frequentes",
  description:
    "O que você precisa saber antes de contratar os nossos serviços.",
  items: [
    {
      question: "Como funciona o atendimento inicial?",
      answer:
        "Fazemos uma conversa diagnóstico para entender as suas necessidades e propor o formato de atendimento mais adequado.",
    },
    {
      question: "Os serviços podem ser personalizados?",
      answer:
        "Sim. Cada proposta é adaptada à realidade do seu negócio, com escopo, prazos e entregáveis definidos em conjunto.",
    },
    {
      question: "Qual é o prazo médio de entrega?",
      answer:
        "Depende do escopo, mas a maioria dos projetos tem entrega entre 2 e 8 semanas, com acompanhamento próximo.",
    },
    {
      question: "Existe suporte após a entrega?",
      answer:
        "Sim. Oferecemos acompanhamento pós-entrega com canais de contato definidos e suporte para dúvidas operacionais.",
    },
    {
      question: "Como é feito o orçamento?",
      answer:
        "O orçamento é enviado após a conversa diagnóstico, com escopo detalhado, prazos e investimento — sem compromisso.",
    },
  ],
};

// CTA final com destinos reais (convenção 001): mailto para contato direto
// e rota interna para o blog. Sem href="#" — todo destino resolve.
const ctaActions = [
  { label: "Falar com um especialista", href: "mailto:contato@suaempresa.com", variant: "default" as const },
  { label: "Ver o blog", href: "/blog", variant: "outline" as const },
];

// FooterColumns data-driven (040) — consumer dono dos dados; destinos da 026
// preservados (navegação real para a home), como na landing, pricing page,
// contact page e about page.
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

export default function LibraryServicesPagePage() {
  return (
    <>
      <HeaderBasic {...headerData} />

      <HeroPrimary {...heroData} />

      {/* Âncora local #services — wrapper da page (decisão da T1: nenhum
          component Services/Gallery/Testimonials/FAQ renderiza ID nativo).
          Consumers reais: navItem + action do HeaderBasic e action da
          HeroPrimary. Envolve o bloco editorial de serviços (grid simples +
          cards com ícones) — ID único na rota. */}
      <div id="services">
        <ServicesGridSimple {...servicesGridSimpleData} />

        <ServicesWithIcons {...servicesWithIconsData} />
      </div>

      <GalleryTabs
        eyebrow="Portfólio"
        title="Conheça alguns dos nossos trabalhos"
        description="Cada aba alterna um conjunto real de itens do grid. Títulos e descrições vêm dos dados; a mídia é placeholder estrutural, coerente com a Library."
        sets={gallerySets}
      />

      <TestimonialsRatingCards
        eyebrow="Avaliações"
        title="O que os clientes dizem, em estrelas."
        description="Cards data-driven com rating, citação e autor. O primeiro avatar usa uma imagem inline; os demais mostram o fallback."
        items={testimonialsItems}
      />

      <FaqAccordion {...faqData} />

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