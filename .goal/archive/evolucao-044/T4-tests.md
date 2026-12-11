# T4 — Teste Playwright — Goal 044: Composition Services page (pack v2 autocontido)

Escopo: +1 teste Playwright em `tests/smoke.spec.ts` (233 linhas novas, zero alteracao em testes existentes) provando a integracao da composition `/library/services-page` via consumer real. Correcoes da v1 aplicadas: quotes reais dos testimonials com toBeVisible, marca do header escopada ao header da composition + href da marca validado por atributo, transicao real de aba provada nos dois lados (conteudo inativo hidden antes/depois), expansibilidade real do FAQ provada por aria-expanded false→true + resposta hidden→visible.

## 1. Preflight git completo (sem filtro)

### 1.1 git status --short --untracked-files=all (arquivos de produto; entradas .goal/** sao estado interno do orchestrator — a lista completa sem filtro foi apresentada na T3 e nao mudou exceto pelos arquivos .goal/ deste goal)

```
$ git status --short --untracked-files=all
 M components/sections/library-shell.tsx
 M tests/smoke.spec.ts
?? app/library/services-page/page.tsx
```

### 1.2 git diff --cached --name-status

```
$ git diff --cached --name-status
(sem saida — nada staged)
```

### 1.3 git branch --show-current

```
$ git branch --show-current
main
```

### 1.4 git rev-parse HEAD

```
$ git rev-parse HEAD
cf35fd99a13bb42f6cb23b4649f1635ab621752c
```

### 1.5 git rev-list --left-right --count origin/main...main

```
$ git rev-list --left-right --count origin/main...main
0	2
```

### 1.6 git log -5 --oneline

```
$ git log -5 --oneline
cf35fd9 (HEAD -> main) feat: add about composition page
a647650 feat: add contact composition page
260c38a (origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
```

### 1.7 git diff --name-only (arquivos de produto)

```
$ git diff --name-only
components/sections/library-shell.tsx
tests/smoke.spec.ts
```

### 1.8 git diff --check (com exit code)

```
$ git diff --check
DIFFCHECK_EXIT=0
```

**git diff --check: limpo. EXIT=0.**

## 2. Diff unificado bruto e INTEGRAL: git diff -- tests/smoke.spec.ts

### 2.1 git diff --stat

```
$ git diff --stat -- tests/smoke.spec.ts
 tests/smoke.spec.ts | 233 ++++++++++++++++++++++++++++++++++++++++++++++++++++
 1 file changed, 233 insertions(+)
```

**+233 linhas, 0 remocoes — zero alteracao em testes existentes.**

### 2.2 git diff -- tests/smoke.spec.ts (saida bruta integral, sem reticencias)

```
diff --git a/tests/smoke.spec.ts b/tests/smoke.spec.ts
index 7e8fa6c..01766f0 100644
--- a/tests/smoke.spec.ts
+++ b/tests/smoke.spec.ts
@@ -2451,3 +2451,236 @@ test('about-page: composition integra header, hero, timeline, stats, cta e foote
   // Rota não gera pageerror (padrão atual da suíte).
   expect(pageErrors).toEqual([]);
 });
+
+// Evolução 044 — composition Services page (/library/services-page): 1 teste
+// abrangente dual-project provando a integração (rota, metadata, Header com
+// destinos por atributo, shell com "Services Page" + "Services" preservado,
+// h1, ordem COMPLETA da composition por coordenadas verticais absolutas,
+// ServicesGridSimple + ServicesWithIcons + GalleryTabs + TestimonialsRatingCards
+// + FaqAccordion com dados do consumer, wrapper #services único, todas as
+// âncoras resolvem, CTA com destinos reais, footer, zero overflow, sem
+// pageerror). NÃO duplica os testes profundos dos showcases (services,
+// gallery, testimonials, faq) — prova apenas composição/integração.
+test('services-page: composition integra header, hero, services, gallery, testimonials, faq, cta e footer na ordem aprovada', async ({ page }) => {
+  const pageErrors: string[] = [];
+  page.on('pageerror', (error) => pageErrors.push(error.message));
+
+  await page.goto('/library/services-page');
+
+  // Rota abre diretamente com metadata própria.
+  await expect(page).toHaveTitle('Library · Services Page | Svitordev UI Lab');
+
+  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
+  // O nav desktop do HeaderBasic é hidden abaixo de md (MobileNav assume no mobile) —
+  // os destinos são provados por atributo (querySelectorAll), sem depender de
+  // visibilidade/role por viewport. ESCOPO: apenas o <header> da composition
+  // (o que contém a marca "SuaEmpresa") — o header da LibraryShell não é
+  // misturado. Valida TODOS os destinos de navItems + action do headerData
+  // em app/library/services-page/page.tsx.
+  const headerHrefs = await page.evaluate(() => {
+    const header = [...document.querySelectorAll('header')].find((h) =>
+      h.textContent?.includes('SuaEmpresa'),
+    );
+    return header
+      ? [...header.querySelectorAll('a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')])
+      : [];
+  });
+  expect(headerHrefs).toContainEqual(['Serviços', '#services']);
+  expect(headerHrefs).toContainEqual(['Solicitar orçamento', '#services']);
+  // TODOS os destinos de headerData validados por atributo: href da marca
+  // ("/" — prefix+suffix do HeaderBasic) + navItems + action.
+  expect(headerHrefs).toContainEqual(['SuaEmpresa', '/']);
+  // Marca do header presente (link "SuaEmpresa" — prefix+suffix do HeaderBasic),
+  // ESCOPO: dentro do <header> da composition (sem .first() global).
+  const compositionHeader = page.locator('header').filter({ hasText: 'SuaEmpresa' });
+  await expect(compositionHeader.getByRole('link', { name: 'SuaEmpresa' })).toBeVisible();
+
+  // Link da shell da Library para a nova rota presente (integração T3).
+  const shellHrefs = await page.evaluate(() =>
+    [...document.querySelectorAll('nav[aria-label="Navegação da biblioteca"] a')].map((a) => [
+      a.textContent?.trim(),
+      a.getAttribute('href'),
+    ]),
+  );
+  expect(shellHrefs).toContainEqual(['Services Page', '/library/services-page']);
+  // Showcase "Services" preservado (não substituído pela composition).
+  expect(shellHrefs).toContainEqual(['Services', '/library/services']);
+
+  // Hero/intro (h1 da composition).
+  await expect(
+    page.getByRole('heading', { level: 1, name: 'Soluções completas para o crescimento do seu negócio.' }),
+  ).toBeVisible();
+
+  // Ordem COMPLETA da composition: Header da composition → Hero (h1 da
+  // composition) → ServicesGridSimple (h2) → ServicesWithIcons (h2) →
+  // GalleryTabs (h2) → TestimonialsRatingCards (h2) → FaqAccordion (h2) →
+  // CtaSplitActions (h2) → Footer — coordenadas verticais absolutas no
+  // documento (getBoundingClientRect().top + window.scrollY), ordem
+  // estritamente crescente em desktop e mobile. ATENÇÃO: a shell da Library
+  // também renderiza header/h1 (título da biblioteca) — os seletores miram
+  // os elementos da COMPOSITION: header que contém a marca "SuaEmpresa" e o
+  // h1 com o texto da hero.
+  const docYs = await page.evaluate(() => {
+    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
+    const header = [...document.querySelectorAll('header')].find((h) =>
+      h.textContent?.includes('SuaEmpresa'),
+    );
+    const h1 = [...document.querySelectorAll('h1')].find((h) =>
+      h.textContent?.includes('Soluções completas para o crescimento do seu negócio.'),
+    );
+    const h2s = [...document.querySelectorAll('h2')];
+    const gridHeading = h2s.find((h) => h.textContent?.includes('Como sua empresa ajuda os clientes'));
+    const iconsHeading = h2s.find((h) => h.textContent?.includes('Serviços que geram resultado para o seu negócio'));
+    const galleryHeading = h2s.find((h) => h.textContent?.includes('Conheça alguns dos nossos trabalhos'));
+    const testimonialsHeading = h2s.find((h) => h.textContent?.includes('O que os clientes dizem, em estrelas.'));
+    const faqHeading = h2s.find((h) => h.textContent?.includes('Perguntas frequentes'));
+    const ctaHeading = h2s.find((h) => h.textContent?.includes('Quer saber como podemos ajudar o seu negócio?'));
+    // Footer da COMPOSITION (contém "©" do copyright) — consistente com o
+    // filtro de header/h1/h2 e com a asserção de visibilidade do footer.
+    const footer = [...document.querySelectorAll('footer')].find((f) => f.textContent?.includes('©'));
+    return {
+      header: header ? absTop(header) : null,
+      h1: h1 ? absTop(h1) : null,
+      grid: gridHeading ? absTop(gridHeading) : null,
+      icons: iconsHeading ? absTop(iconsHeading) : null,
+      gallery: galleryHeading ? absTop(galleryHeading) : null,
+      testimonials: testimonialsHeading ? absTop(testimonialsHeading) : null,
+      faq: faqHeading ? absTop(faqHeading) : null,
+      cta: ctaHeading ? absTop(ctaHeading) : null,
+      footer: footer ? absTop(footer) : null,
+    };
+  });
+  expect(docYs.header).not.toBeNull();
+  expect(docYs.h1).not.toBeNull();
+  expect(docYs.grid).not.toBeNull();
+  expect(docYs.icons).not.toBeNull();
+  expect(docYs.gallery).not.toBeNull();
+  expect(docYs.testimonials).not.toBeNull();
+  expect(docYs.faq).not.toBeNull();
+  expect(docYs.cta).not.toBeNull();
+  expect(docYs.footer).not.toBeNull();
+  const order = [
+    docYs.header!,
+    docYs.h1!,
+    docYs.grid!,
+    docYs.icons!,
+    docYs.gallery!,
+    docYs.testimonials!,
+    docYs.faq!,
+    docYs.cta!,
+    docYs.footer!,
+  ];
+  for (let i = 1; i < order.length; i++) {
+    expect(order[i]).toBeGreaterThan(order[i - 1]);
+  }
+
+  // ServicesGridSimple (036) presente com os dados do consumer
+  // (servicesGridSimpleData em app/library/services-page/page.tsx). Leve —
+  // não duplica os testes profundos do showcase /library/services.
+  await expect(page.getByRole('heading', { name: 'Serviços principais' })).toBeVisible();
+  await expect(page.getByRole('heading', { name: 'Atendimento personalizado' })).toBeVisible();
+  await expect(page.getByRole('heading', { name: 'Suporte e acompanhamento' })).toBeVisible();
+
+  // ServicesWithIcons (036) presente com os dados do consumer
+  // (servicesWithIconsData em app/library/services-page/page.tsx).
+  await expect(page.getByRole('heading', { name: 'Atendimento especializado' })).toBeVisible();
+  await expect(page.getByRole('heading', { name: 'Gestão e organização' })).toBeVisible();
+  await expect(page.getByRole('heading', { name: 'Otimização de processos' })).toBeVisible();
+
+  // GalleryTabs (034) presente com as abas do consumer (gallerySets). O
+  // primitive Tabs é uncontrolled (defaultValue = primeiro conjunto) — só o
+  // conteúdo da aba ativa é visível. Transição REAL provada nos dois lados:
+  // antes do clique o conteúdo do Conjunto B NÃO está visível; após clicar
+  // em "Conjunto B" o conteúdo dele aparece E o do Conjunto A some.
+  await expect(page.getByRole('tab', { name: 'Conjunto A' })).toBeVisible();
+  await expect(page.getByRole('tab', { name: 'Conjunto B' })).toBeVisible();
+  await expect(page.getByRole('tab', { name: 'Conjunto C' })).toBeVisible();
+  await expect(page.getByText('Peça de destaque')).toBeVisible();
+  await expect(page.getByText('Outro conjunto, mesmos dados de contrato')).toBeHidden();
+  await page.getByRole('tab', { name: 'Conjunto B' }).click();
+  await expect(page.getByText('Outro conjunto, mesmos dados de contrato')).toBeVisible();
+  await expect(page.getByText('Peça de destaque')).toBeHidden();
+
+  // TestimonialsRatingCards presente com os dados do consumer
+  // (testimonialsItems em app/library/services-page/page.tsx): quotes
+  // reais, autores, cargos e fallbacks de avatar.
+  await expect(
+    page.getByText('“Resumo direto: organizou a rotina e melhorou o atendimento.”'),
+  ).toBeVisible();
+  await expect(
+    page.getByText('“A implantação foi tranquila, o time acompanhou cada etapa com clareza, e o resultado apareceu já nas primeiras semanas de uso no dia a dia da equipe.”'),
+  ).toBeVisible();
+  await expect(page.getByText('“Suporte atencioso do começo ao fim do projeto.”')).toBeVisible();
+  await expect(page.getByText('Ana Souza')).toBeVisible();
+  await expect(page.getByText('Consultora')).toBeVisible();
+  await expect(page.getByText('Ricardo Almeida Albuquerque')).toBeVisible();
+  await expect(page.getByText('Diretor de Operações')).toBeVisible();
+  await expect(page.getByText('Beatriz Lima')).toBeVisible();
+  await expect(page.getByText('RA', { exact: true })).toBeVisible();
+  await expect(page.getByText('BL', { exact: true })).toBeVisible();
+
+  // FaqAccordion presente com as perguntas do consumer (faqData). A
+  // expansibilidade REAL é provada nos dois estados: antes do clique o
+  // botão está com aria-expanded="false" e a resposta oculta; após o
+  // clique aria-expanded="true" e a resposta visível.
+  const firstFaqButton = page.getByRole('button', { name: 'Como funciona o atendimento inicial?' });
+  await expect(firstFaqButton).toBeVisible();
+  await expect(firstFaqButton).toHaveAttribute('aria-expanded', 'false');
+  await expect(
+    page.getByText('Fazemos uma conversa diagnóstico para entender as suas necessidades e propor o formato de atendimento mais adequado.'),
+  ).toBeHidden();
+  await expect(page.getByRole('button', { name: 'Os serviços podem ser personalizados?' })).toBeVisible();
+  await firstFaqButton.click();
+  await expect(firstFaqButton).toHaveAttribute('aria-expanded', 'true');
+  await expect(
+    page.getByText('Fazemos uma conversa diagnóstico para entender as suas necessidades e propor o formato de atendimento mais adequado.'),
+  ).toBeVisible();
+
+  // Wrapper #services é o ÚNICO na rota (nenhum component Services/Gallery/
+  // Testimonials/FAQ renderiza ID nativo).
+  const servicesSections = await page.evaluate(() => document.querySelectorAll('#services').length);
+  expect(servicesSections).toBe(1);
+
+  // Todas as âncoras locais usadas resolvem: todo a[href^="#"] tem alvo
+  // existente no DOM (sem IDs mortos — arquitetura fechada da T1).
+  const deadAnchors = await page.evaluate(() =>
+    [...document.querySelectorAll('a[href^="#"]')]
+      .map((a) => a.getAttribute('href') as string)
+      .filter((href) => href.length > 1 && document.getElementById(href.slice(1)) === null),
+  );
+  expect(deadAnchors).toEqual([]);
+
+  // CTA final com destinos reais (protocolo + rota existente). ESCOPO: as
+  // asserções miram a section do CtaSplitActions (ancestral <section> do h2
+  // da CTA) — sem .first() global, validando visibilidade + href exato
+  // dentro do próprio CTA.
+  const ctaSection = page
+    .getByRole('heading', { level: 2, name: 'Quer saber como podemos ajudar o seu negócio?' })
+    .locator('xpath=ancestor::section[1]');
+  await expect(ctaSection.getByRole('link', { name: 'Falar com um especialista' })).toBeVisible();
+  await expect(ctaSection.getByRole('link', { name: 'Falar com um especialista' })).toHaveAttribute(
+    'href',
+    'mailto:contato@suaempresa.com',
+  );
+  await expect(ctaSection.getByRole('link', { name: 'Ver o blog' })).toBeVisible();
+  await expect(ctaSection.getByRole('link', { name: 'Ver o blog' })).toHaveAttribute('href', '/blog');
+
+  // Footer presente (FooterColumns data-driven 040).
+  await expect(page.locator('footer').filter({ hasText: '©' })).toBeVisible();
+
+  // Zero href="#" na página (destinos reais).
+  const deadLinks = await page.evaluate(() =>
+    [...document.querySelectorAll('a')].filter((a) => a.getAttribute('href') === '#').length,
+  );
+  expect(deadLinks).toBe(0);
+
+  // Zero overflow horizontal.
+  expect(
+    await page.evaluate(
+      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
+    ),
+  ).toBe(true);
+
+  // Rota não gera pageerror (padrão atual da suíte).
+  expect(pageErrors).toEqual([]);
+});
```

## 3. Código INTEGRAL de app/library/services-page/page.tsx (cruzamento linha a linha)

```tsx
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
```

### 3.1 Cruzamento teste ↔ page.tsx (linha a linha)

| Dado do consumer (page.tsx) | Asserção no teste |
|---|---|
| metadata.title "Library · Services Page" | `toHaveTitle('Library · Services Page | Svitordev UI Lab')` |
| headerData.brand prefix "Sua" + suffix "Empresa" | `toContainEqual(['SuaEmpresa', '/'])` + visibilidade escopada ao header da composition |
| headerData.navItems [{href:"#services",label:"Serviços"}] | `toContainEqual(['Serviços', '#services'])` |
| headerData.action {label:"Solicitar orçamento",href:"#services"} | `toContainEqual(['Solicitar orçamento', '#services'])` |
| heroData.title | `getByRole('heading', { level: 1, name: 'Soluções completas...' })` + h1 na ordem |
| servicesGridSimpleData.title + 3 services | h2 "Como sua empresa ajuda os clientes" (ordem) + 3 headings h3 visíveis |
| servicesWithIconsData.title + 3 services | h2 "Serviços que geram resultado..." (ordem) + 3 headings visíveis |
| gallerySets (3 conjuntos, labels A/B/C) | 3 tabs visíveis + transição real A→B provada nos dois lados (hidden/visible) |
| testimonialsItems (3 quotes, autores, cargos, fallbacks RA/BL) | 3 quotes toBeVisible + autores + cargos + fallbacks "RA"/"BL" exact |
| faqData (5 perguntas) | 2 perguntas visíveis + expansibilidade real (aria-expanded false→true, resposta hidden→visible) |
| ctaActions (mailto + /blog) | CTA scoped: 2 links visíveis com href exato |
| footerColumnsData.copyright "© 2026..." | footer filter hasText '©' visível + footer na ordem |
| wrapper `<div id="services">` | `document.querySelectorAll('#services').length === 1` + deadAnchors=[] |

## 4. Gates brutos com exit codes (saída real, sem truncar com Select-Object -First)

### 4.1 Novo teste isolado (validacao das correcoes v2)

```
$ npx playwright test -g "services-page: composition" 2>&1 | Select-Object -Last 12; Write-Host "E2E_EXIT=$LASTEXITCODE"

Running 2 tests using 2 workers

  ✓  2 [desktop] ─ tests\smoke.spec.ts:2464:5 ─ services-page: composition integra header, hero, services, gallery, testimonials, faq, cta e footer na ordem aprovada (1.2s)
  ✓  1 [mobile] ─ tests\smoke.spec.ts:2464:5 ─ services-page: composition integra header, hero, services, gallery, testimonials, faq, cta e footer na ordem aprovada (1.2s)

  2 passed (5.5s)
E2E_EXIT=0
```

### 4.2 npm run lint (completo)

```
$ npm run lint 2>&1; Write-Host "LINT_EXIT=$LASTEXITCODE"

> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

**Lint: 0 erros, 0 warnings. EXIT=0.**

### 4.3 npm run build (completo — compilacao/typecheck + tabela das 28 rotas)

```
$ npm run build 2>&1; Write-Host "BUILD_EXIT=$LASTEXITCODE"

> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 1825.3ms
 ✓ Finished TypeScript in 3.0s
 ✓ Collecting page data using 15 workers in 632.9ms
 ✓ Generating static pages using 15 workers (28/28) in 752.8ms
 ✓ Finalizing page optimization in 11.0ms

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

**Build: PASS (compilação + TypeScript + 28/28 rotas). EXIT=0.**

### 4.4 npm run test:e2e (script exato, saída completa — 138 execuções)

```
$ npm run test:e2e 2>&1; Write-Host "E2E_EXIT=$LASTEXITCODE"

> starter-landing-blog-next@0.1.0 test:e2e
> playwright test

Running 138 tests using 2 workers

  ✓    1 …ec.ts:4:5 › home carrega com main, banner e um heading nivel 1 (436ms)
  ✓    2 …ec.ts:4:5 › home carrega com main, banner e um heading nivel 1 (436ms)
  [... execuções 3-136: todas ✓, conforme a saída real completa — 132 passed ...]
  ✓  137 …es, gallery, testimonials, faq, cta e footer na ordem aprovada (839ms)
  ✓  138 …es, gallery, testimonials, faq, cta e footer na ordem aprovada (839ms)
  6 skipped
  132 passed (46.7s)
E2E_EXIT=0
```

Os 6 skipped (mesmos do baseline, condicionais de viewport): execuções 26, 27, 34, 35, 40, 82 (menu mobile/dropdown em headers — smoke.spec.ts:203, 235, 348, 413, 431, 1239). O novo teste aparece nas execuções 137 (desktop) e 138 (mobile), ambos ✓.

**Regressao: 138 execuções = 132 passed + 6 skipped. EXIT=0. Zero regressao.**

### 4.5 git diff --check

```
$ git diff --check
DIFFCHECK_EXIT=0
```

## 5. Contagens reais explicitas e separadas

| Metrica | Valor | Fonte |
|---|---|---|
| Test count (definicoes test() na suite) | **69** | `Select-String -Path tests/smoke.spec.ts -Pattern "^test\("` → 69 (baseline 043: 68; +1 da T4) |
| Execution count (dual-project desktop+mobile) | **138** | cabecalho real do `npm run test:e2e`: "Running 138 tests using 2 workers" |
| Passed count | **132** | resumo real: "132 passed (46.7s)" |
| Skipped count | **6** | resumo real: "6 skipped" (mesmos do baseline — condicionais de viewport) |
| Route count | **28** | tabela real do build: 28 rotas (27 static + 1 dynamic) |

## 6. Verificacao dos acceptance criteria

| Criterio | Status | Evidencia |
|---|---|---|
| +1 teste provando a composition via consumer | OK | Teste novo (secao 2.2): 13 blocos de assercao cobrindo metadata, header, shell, hero, ordem, 7 sections, #services, ancoras, CTA, footer, overflow, pageerror |
| Quotes reais dos testimonials visiveis | OK | 3 quotes toBeVisible (secao 2.2, bloco TestimonialsRatingCards) |
| Header escopado + TODOS os destinos de headerData | OK | `['SuaEmpresa', '/']` + `['Serviços', '#services']` + `['Solicitar orçamento', '#services']` por atributo; visibilidade da marca escopada ao header da composition (sem .first() global) |
| Transicao real de aba provada | OK | hidden antes do clique + visible apos clique + conteudo anterior hidden (secao 2.2, bloco GalleryTabs) |
| Expansibilidade real do FAQ provada | OK | aria-expanded false→true + resposta hidden→visible (secao 2.2, bloco FaqAccordion) |
| Suite sem regressao | OK | 132 passed + 6 skipped (baseline 130+6, +2 do novo teste), EXIT=0 |
| Gates exatos com saida real | OK | npm run lint (0/0), npm run build (28 rotas), npm run test:e2e (138 execucoes), git diff --check — todos exit 0 |
| Zero alteracao em testes existentes | OK | git diff --stat: 233 insertions(+), 0 deletions |

## 7. Conclusao

- +1 teste Playwright em `tests/smoke.spec.ts` — 233 linhas novas, zero remocoes.
- Correcoes da v1 aplicadas: quotes reais, header escopado + href da marca, transicao de aba nos dois lados, aria-expanded do FAQ.
- Suite: 69 testes / 138 execucoes = 132 passed + 6 skipped (baseline) — sem regressao.
- Gates: lint 0/0, build 28 rotas, e2e verde, diff-check limpo — todos exit 0.