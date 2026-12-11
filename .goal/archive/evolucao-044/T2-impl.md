# T2 — Implementação — Goal 044: Composition Services page

## 1. Preflight git (read-only, 2026-12-09)

```
$ git rev-parse HEAD
cf35fd99a13bb42f6cb23b4649f1635ab621752c
$ git log --oneline -1
cf35fd9 (HEAD -> main) feat: add about composition page
$ git status --short --untracked-files=all | Select-String -NotMatch '\.goal'
?? app/library/services-page/page.tsx
```

Conclusao: apenas 1 arquivo novo (a page da composition). Nenhum arquivo existente modificado. HEAD = cf35fd9 (checkpoint 043).

## 2. Arquivo criado: app/library/services-page/page.tsx

Arquivo novo (untracked). Codigo integral abaixo (289 linhas):

```tsx
// app/library/services-page/page.tsx
// Evolucao 044 — composition Services page montada exclusivamente com pecas
// existentes e maduras do laboratorio (precedente: /library/pricing-page,
// /library/contact-page e /library/about-page). Valida as migracoes 034
// (GalleryTabs), 036 (ServicesGridSimple + ServicesWithIcons) e 040
// (FooterColumns) com consumer real. Zero component novo, zero primitive
// novo, zero refatoracao. Header/Footer data-driven pos-038/040 reutilizados
// sem modificar contratos; GalleryTabs (034) e ServicesGridSimple/
// ServicesWithIcons (036) reutilizados sem modificar contratos (QLT-005
// permanece 14). Server Component — as Client boundaries vivem nos proprios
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
    "Composition de pagina de servicos montada com componentes existentes da biblioteca.",
};

// Arquitetura fechada aprovada na T1 (auditoria do Goal 044):
// HeaderBasic -> HeroPrimary -> wrapper id="services" (ServicesGridSimple +
// ServicesWithIcons) -> GalleryTabs -> TestimonialsRatingCards -> FaqAccordion ->
// CtaSplitActions -> FooterColumns.
// Ancora local unica: #services — resolvida pelo wrapper <div id="services">
// criado AQUI na page (decisao fechada na T1: nenhum component Services/
// Gallery/Testimonials/FAQ renderiza ID nativo). Consumers reais: navItem +
// action do HeaderBasic e action da HeroPrimary. Zero href="#".

// Header data-driven pos-038 (HeaderBasicProps) — consumer dono dos dados.
// Contratos nao modificados; href e string livre (fragmentos locais validos).
const headerData = {
  brand: { prefix: "Sua", suffix: "Empresa" },
  navItems: [
    { href: "#services", label: "Servicos" },
  ],
  action: { label: "Solicitar orcamento", href: "#services" },
};

const heroData = {
  eyebrow: "Nossos servicos",
  title: "Solucoes completas para o crescimento do seu negocio.",
  description:
    "Composicao de uma Services page completa usando apenas componentes maduros do laboratorio — mesmos padroes da landing, da pricing page, da contact page e da about page, foco em apresentacao de servicos e prova social.",
  actions: [
    { label: "Conhecer os servicos", href: "#services", variant: "default" as const },
    { label: "Ver o blog", href: "/blog", variant: "outline" as const },
  ],
};

// ServicesGridSimple data-driven (036) — consumer dono dos dados; copy no tom
// neutro das demais compositions do Lab.
const servicesGridSimpleData: ServicesGridSimpleProps = {
  title: "Como sua empresa ajuda os clientes",
  description:
    "Uma visao geral dos principais servicos, deixando claro o que o cliente pode esperar ao escolher o seu atendimento.",
  services: [
    {
      title: "Servicos principais",
      description:
        "Destaque os servicos que sao o centro do seu trabalho, explicando de forma simples o que cada um resolve.",
    },
    {
      title: "Atendimento personalizado",
      description:
        "Mostre como o atendimento e adaptado a realidade de cada cliente, reforçando proximidade, confianca e clareza.",
    },
    {
      title: "Suporte e acompanhamento",
      description:
        "Explique como funciona o acompanhamento apos a contratacao: canais de contato, horarios e tipo de suporte oferecido.",
    },
  ],
};

// ServicesWithIcons data-driven (036) — consumer dono dos dados; icones
// lucide-react (dependencia real do projeto).
const servicesWithIconsData: ServicesWithIconsProps = {
  title: "Servicos que geram resultado para o seu negocio",
  description:
    "O foco e facilitar a rotina, dar mais seguranca nas decisoes e melhorar a experiencia de quem e atendido pela sua empresa.",
  services: [
    {
      title: "Atendimento especializado",
      description:
        "Servicos pensados para as necessidades reais dos clientes, com foco em orientacao clara e solucoes praticas.",
      icon: Globe2,
    },
    {
      title: "Gestao e organizacao",
      description:
        "Apoio na organizacao de rotinas, prazos, documentos e informacoes, trazendo mais controle para o dia a dia.",
      icon: LayoutDashboard,
    },
    {
      title: "Otimizacao de processos",
      description:
        "Analise e melhoria de processos internos, reduzindo retrabalho e tornando o atendimento mais agil e eficiente.",
      icon: Workflow,
    },
  ],
};

// GalleryTabs data-driven (034) — consumer dono dos dados; conjuntos reais
// alternados pelo primitive Tabs. Midia = placeholder estrutural (padrao do
// projeto — nenhuma imagem real).
const gallerySets: GallerySet[] = [
  {
    id: "conjunto-a",
    label: "Conjunto A",
    items: [
      {
        id: "a-1",
        title: "Peca de destaque",
        description: "Primeiro item do conjunto, com titulo e descricao proprios.",
      },
      {
        id: "a-2",
        title: "Peca secundaria",
        description: "Segundo item mantendo o mesmo grid e a mesma hierarquia.",
      },
      {
        id: "a-3",
        title: "Peca de apoio",
        description: "Terceiro item fechando o grid em tres colunas no desktop.",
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
        description: "O conteudo do painel acompanha a aba selecionada.",
      },
      {
        id: "b-2",
        title: "Item com descricao longa",
        description:
          "Texto maior para provar quebra de linha e espacamento consistente entre cards.",
      },
    ],
  },
  {
    id: "conjunto-c",
    label: "Conjunto C",
    items: [
      {
        id: "c-1",
        title: "Item sem descricao",
      },
      {
        id: "c-2",
        title: "Item com descricao",
        description: "Renderizacao condicional de descricao conforme o contrato.",
      },
    ],
  },
];

// TestimonialsRatingCards data-driven — consumer dono dos dados; unico
// testimonials data-driven (grid/columns/highlight sao hardcoded — descartados
// na T1). Avatar fallback obrigatorio; rating normalizado internamente.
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
    quote: "\u201cA implantacao foi tranquila, o time acompanhou cada etapa com clareza, e o resultado apareceu ja nas primeiras semanas de uso no dia a dia da equipe.\u201d",
    author: "Ricardo Almeida Albuquerque",
    role: "Diretor de Operacoes",
    rating: 4,
    avatar: {
      fallback: "RA",
    },
  },
  {
    quote: "\u201cSuporte atencioso do comeco ao fim do projeto.\u201d",
    author: "Beatriz Lima",
    rating: 5,
    avatar: {
      fallback: "BL",
    },
  },
];

// FaqAccordion data-driven — consumer dono dos dados; accordion acessivel
// (uma resposta por vez, operavel por teclado).
const faqData: FaqAccordionProps = {
  eyebrow: "Duvidas frequentes",
  title: "Perguntas frequentes",
  description:
    "O que voce precisa saber antes de contratar os nossos servicos.",
  items: [
    {
      question: "Como funciona o atendimento inicial?",
      answer:
        "Fazemos uma conversa diagnostico para entender as suas necessidades e propor o formato de atendimento mais adequado.",
    },
    {
      question: "Os servicos podem ser personalizados?",
      answer:
        "Sim. Cada proposta e adaptada a realidade do seu negocio, com escopo, prazos e entregaveis definidos em conjunto.",
    },
    {
      question: "Qual e o prazo medio de entrega?",
      answer:
        "Depende do escopo, mas a maioria dos projetos tem entrega entre 2 e 8 semanas, com acompanhamento proximo.",
    },
    {
      question: "Existe suporte apos a entrega?",
      answer:
        "Sim. Oferecemos acompanhamento pos-entrega com canais de contato definidos e suporte para duvidas operacionais.",
    },
    {
      question: "Como e feito o orcamento?",
      answer:
        "O orcamento e enviado apos a conversa diagnostico, com escopo detalhado, prazos e investimento — sem compromisso.",
    },
  ],
};

// CTA final com destinos reais (convencao 001): mailto para contato direto
// e rota interna para o blog. Sem href="#" — todo destino resolve.
const ctaActions = [
  { label: "Falar com um especialista", href: "mailto:contato@suaempresa.com", variant: "default" as const },
  { label: "Ver o blog", href: "/blog", variant: "outline" as const },
];

// FooterColumns data-driven (040) — consumer dono dos dados; destinos da 026
// preservados (navegacao real para a home), como na landing, pricing page,
// contact page e about page.
const footerColumnsData = {
  about: {
    title: "Sobre",
    description:
      "Use este espaco para uma breve descricao da empresa: area de atuacao, principais servicos, valores e diferenciais no atendimento aos clientes.",
  },
  navGroups: [
    {
      title: "Navegacao",
      links: [
        { href: "/", label: "Inicio" },
        { href: "/#services", label: "Servicos" },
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
  note: "Este site pode ser adaptado para diferentes areas: escritorios, clinicas, consultorias e outros negocios de servicos.",
};

export default function LibraryServicesPagePage() {
  return (
    <>
      <HeaderBasic {...headerData} />

      <HeroPrimary {...heroData} />

      {/* Ancora local #services — wrapper da page (decisao da T1: nenhum
          component Services/Gallery/Testimonials/FAQ renderiza ID nativo).
          Consumers reais: navItem + action do HeaderBasic e action da
          HeroPrimary. Envolve o bloco editorial de servicos (grid simples +
          cards com icones) — ID unico na rota. */}
      <div id="services">
        <ServicesGridSimple {...servicesGridSimpleData} />

        <ServicesWithIcons {...servicesWithIconsData} />
      </div>

      <GalleryTabs
        eyebrow="Portfolio"
        title="Conheca alguns dos nossos trabalhos"
        description="Cada aba alterna um conjunto real de itens do grid. Titulos e descricoes vem dos dados; a midia e placeholder estrutural, coerente com a Library."
        sets={gallerySets}
      />

      <TestimonialsRatingCards
        eyebrow="Avaliacoes"
        title="O que os clientes dizem, em estrelas."
        description="Cards data-driven com rating, citacao e autor. O primeiro avatar usa uma imagem inline; os demais mostram o fallback."
        items={testimonialsItems}
      />

      <FaqAccordion {...faqData} />

      <CtaSplitActions
        eyebrow="Comece agora"
        title="Quer saber como podemos ajudar o seu negocio?"
        description="Fale com a equipe e descubra o formato de atendimento mais adequado para o seu momento."
        supportingText="Resposta em ate 1 dia util. Sem compromisso e sem enrolacao."
        actions={ctaActions}
      />

      <FooterColumns {...footerColumnsData} />
    </>
  );
}
```

## 3. Gates (outputs brutos com exit codes)

### 3.1 npm run lint

```
$ npm run lint 2>&1; Write-Host "LINT_EXIT=$LASTEXITCODE"

> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

**Lint: 0 erros, 0 warnings. EXIT=0.**

### 3.2 npm run build

```
$ npm run build 2>&1; Write-Host "BUILD_EXIT=$LASTEXITCODE"

> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 2.4s
 ✓ Finished TypeScript in 3.4s
 ✓ Collecting page data using 15 workers in 813.1ms
 ✓ Generating static pages using 15 workers (28/28) in 829.5ms
 ✓ Finalizing page optimization in 14.2ms

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /blog
├ ƒ /blog/[slug]
├ ○ /library
├ ○ /library/about
├ ○ /library/about-page
├ ○ /library/alerts
├ ○ /library/breadcrumbs
├ ○ /library/contact
├ ○ /library/contact-page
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
├ ○ /library/services-page
├ ○ /library/stats
├ ○ /library/tabs
└ ○ /library/testimonials

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

BUILD_EXIT=0
```

**Build: PASS. 28 rotas (27 -> 28). Rota `/library/services-page` presente (estatica). EXIT=0.**

### 3.3 git diff --check

```
$ git diff --check 2>&1; Write-Host "DIFFCHECK_EXIT=$LASTEXITCODE"
DIFFCHECK_EXIT=0
```

**git diff --check: limpo. EXIT=0.**

## 4. Verificacao dos acceptance criteria

| Criterio | Status | Evidencia |
|---|---|---|
| Rota /library/services-page existe e builda (28 rotas) | OK | Build: 28/28 rotas, `/library/services-page` na tabela |
| Ordem fechada da T1 respeitada | OK | HeaderBasic -> HeroPrimary -> wrapper #services (ServicesGridSimple + ServicesWithIcons) -> GalleryTabs -> TestimonialsRatingCards -> FaqAccordion -> CtaSplitActions -> FooterColumns |
| Wrapper id=services unico na page (sem duplicar ID) | OK | `<div id="services">` unico; nenhum component renderiza ID nativo (confirmado na T1) |
| Zero href='#' e zero component/primitive/dependencia novo | OK | Todos os href sao #services, /blog, mailto:, /, /#services, /#contact — nenhum href="#"; imports apenas de components existentes + lucide-react (dependencia real) |
| Contratos existentes nao modificados | OK | Nenhum arquivo existente modificado (git status: apenas ?? app/library/services-page/page.tsx) |
| Gates lint/build/diff-check exit 0 com evidencia bruta | OK | LINT_EXIT=0, BUILD_EXIT=0, DIFFCHECK_EXIT=0 |

## 5. Conclusao

- Page direta `/library/services-page` criada (Server Component, metadata "Library · Services Page").
- Ordem fechada da T1 respeitada: HeaderBasic -> HeroPrimary -> wrapper #services -> GalleryTabs -> TestimonialsRatingCards -> FaqAccordion -> CtaSplitActions -> FooterColumns.
- Wrapper `<div id="services">` unico na page (ancora local resolvida por wrapper, padrao 043).
- Zero href="#", zero component novo, zero primitive novo, zero dependencia nova, zero refatoracao.
- Contratos existentes nao modificados (apenas 1 arquivo novo).
- Gates: lint 0/0, build 28 rotas, diff-check limpo — todos exit 0.
- QLT-005 permanece 14 (composition, sem migracao).
- Testes Playwright: N/A nesta task (test_policy=deferred — testes pertencem a T4).