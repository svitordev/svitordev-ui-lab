# Evidência T4 — Evolução 043: teste Playwright da composition About page (v2)

## Escopo desta task (plan.json T4)

Adicionar 1 teste Playwright dual-project em `tests/smoke.spec.ts` provando a
integração da composition `/library/about-page` (rota, metadata, header com
destinos por atributo, shell com "About Page" + "Abouts" preservado, h1, ordem
COMPLETA da composition por coordenadas verticais absolutas, AboutTimeline +
StatsGrid com dados do consumer, wrapper `#about` único, todas as âncoras
resolvem, CTA com destinos reais, footer, zero overflow, sem pageerror).
NÃO duplica os testes profundos de AboutTimeline (cobertura própria já existe).
Gates: lint, build, suíte completa, git diff --check.

## Correções aplicadas após REJECTED (attempt 1)

O Inspector REJECTED o attempt 1 com 4 correções de escopo/asserções + 5 de
evidência. Todas aplicadas:

1. `headerHrefs` agora é extraído APENAS do `<header>` da composition (o que
   contém "SuaEmpresa") — o header da LibraryShell não é misturado. Valida os
   destinos de navItems (`['Sobre', '#about']`) e action
   (`['Falar com a equipe', '#about']`) do headerData da page.
2. `docYs.footer` agora filtra o `<footer>` da composition pelo conteúdo "©"
   (consistente com o filtro de header/h1/h2 e com a asserção de visibilidade).
3. As asserções do CTA final agora miram a section do CtaSplitActions
   (`xpath=ancestor::section[1]` a partir do h2 da CTA) — sem `.first()`
   global, validando visibilidade + href exato dentro do próprio CTA.
4. Asserções de dados do consumer completadas: 3 headings h3 do AboutTimeline
   ("Início das atividades", "Crescimento e consolidação", "Atuação atual") +
   supportingText; 4 valores de métricas do StatsGrid ("120+", "8", "98%",
   "15") + labels ("Clientes atendidos", "Anos de atuação", "Satisfação",
   "Especialidades").

Iteração documentada: durante a re-execução dos gates, a primeira tentativa de
aplicar o item 3 vazou acidentalmente para o teste contact-page (042) e quebrou
a suíte (2 failed em `contact-page: composition`). O vazamento foi revertido
imediatamente (teste contact-page restaurado ao estado aprovado na 042) e o
re-escopo do CTA aplicado apenas no teste about-page. Suíte final: 130 passed,
0 failed.

## Diff bruto integral (git diff -- tests/smoke.spec.ts)

```diff
diff --git a/tests/smoke.spec.ts b/tests/smoke.spec.ts
index 89976e7..7e8fa6c 100644
--- a/tests/smoke.spec.ts
+++ b/tests/smoke.spec.ts
@@ -2287,3 +2287,167 @@ test('contact-page: composition integra header, hero, contact split, cta e foot
   // Rota não gera pageerror (padrão atual da suíte).
   expect(pageErrors).toEqual([]);
 });
+
+// Evolução 043 — composition About page (/library/about-page): 1 teste
+// abrangente dual-project provando a integração (rota, metadata, Header com
+// destinos por atributo, shell com "About Page" + "Abouts" preservado, h1,
+// ordem COMPLETA da composition por coordenadas verticais absolutas,
+// AboutTimeline + StatsGrid com dados do consumer, wrapper #about único,
+// todas as âncoras resolvem, CTA com destinos reais, footer, zero
+// overflow, sem pageerror). NÃO duplica os testes profundos de AboutTimeline
+// (cobertura própria já existe) — prova apenas composição/integração.
+test('about-page: composition integra header, hero, timeline, stats, cta e footer na ordem aprovada', async ({ page }) => {
+  const pageErrors: string[] = [];
+  page.on('pageerror', (error) => pageErrors.push(error.message));
+
+  await page.goto('/library/about-page');
+
+  // Rota abre diretamente com metadata própria.
+  await expect(page).toHaveTitle('Library · About Page | Svitordev UI Lab');
+
+  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
+  // O nav desktop do HeaderBasic é hidden abaixo de md (MobileNav assume no mobile) —
+  // os destinos são provados por atributo (querySelectorAll), sem depender de
+  // visibilidade/role por viewport. ESCOPO: apenas o <header> da composition
+  // (o que contém a marca "SuaEmpresa") — o header da LibraryShell não é
+  // misturado. Valida TODOS os destinos de navItems + action do headerData
+  // em app/library/about-page/page.tsx.
+  const headerHrefs = await page.evaluate(() => {
+    const header = [...document.querySelectorAll('header')].find((h) =>
+      h.textContent?.includes('SuaEmpresa'),
+    );
+    return header
+      ? [...header.querySelectorAll('a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')])
+      : [];
+  });
+  expect(headerHrefs).toContainEqual(['Sobre', '#about']);
+  expect(headerHrefs).toContainEqual(['Falar com a equipe', '#about']);
+  // Marca do header presente (link "SuaEmpresa" — prefix+suffix do HeaderBasic).
+  await expect(page.getByRole('link', { name: 'SuaEmpresa' }).first()).toBeVisible();
+
+  // Link da shell da Library para a nova rota presente (integração T3).
+  const shellHrefs = await page.evaluate(() =>
+    [...document.querySelectorAll('nav[aria-label="Navegação da biblioteca"] a')].map((a) => [
+      a.textContent?.trim(),
+      a.getAttribute('href'),
+    ]),
+  );
+  expect(shellHrefs).toContainEqual(['About Page', '/library/about-page']);
+  // Showcase "Abouts" preservado (não substituído pela composition).
+  expect(shellHrefs).toContainEqual(['Abouts', '/library/about']);
+
+  // Hero/intro (h1 da composition).
+  await expect(
+    page.getByRole('heading', { level: 1, name: 'Conheça a história e os números por trás do nosso trabalho.' }),
+  ).toBeVisible();
+
+  // Ordem COMPLETA da composition: Header da composition → Hero (h1 da
+  // composition) → AboutTimeline (h2) → StatsGrid (h2) → CtaSplitActions
+  // (h2) → Footer — coordenadas verticais absolutas no documento
+  // (getBoundingClientRect().top + window.scrollY), ordem estritamente
+  // crescente em desktop e mobile. ATENÇÃO: a shell da Library também
+  // renderiza header/h1 (título da biblioteca) — os seletores miram os
+  // elementos da COMPOSITION: header que contém a marca "SuaEmpresa" e o h1
+  // com o texto da hero.
+  const docYs = await page.evaluate(() => {
+    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
+    const header = [...document.querySelectorAll('header')].find((h) =>
+      h.textContent?.includes('SuaEmpresa'),
+    );
+    const h1 = [...document.querySelectorAll('h1')].find((h) =>
+      h.textContent?.includes('Conheça a história e os números por trás do nosso trabalho.'),
+    );
+    const h2s = [...document.querySelectorAll('h2')];
+    const timelineHeading = h2s.find((h) => h.textContent?.includes('Um pouco da nossa trajetória'));
+    const statsHeading = h2s.find((h) => h.textContent?.includes('Resultados que falam pelo nosso trabalho'));
+    const ctaHeading = h2s.find((h) => h.textContent?.includes('Quer saber como podemos ajudar o seu negócio?'));
+    // Footer da COMPOSITION (contém "©" do copyright) — consistente com o
+    // filtro de header/h1/h2 e com a asserção de visibilidade do footer.
+    const footer = [...document.querySelectorAll('footer')].find((f) => f.textContent?.includes('©'));
+    return {
+      header: header ? absTop(header) : null,
+      h1: h1 ? absTop(h1) : null,
+      timeline: timelineHeading ? absTop(timelineHeading) : null,
+      stats: statsHeading ? absTop(statsHeading) : null,
+      cta: ctaHeading ? absTop(ctaHeading) : null,
+      footer: footer ? absTop(footer) : null,
+    };
+  });
+  expect(docYs.header).not.toBeNull();
+  expect(docYs.h1).not.toBeNull();
+  expect(docYs.timeline).not.toBeNull();
+  expect(docYs.stats).not.toBeNull();
+  expect(docYs.cta).not.toBeNull();
+  expect(docYs.footer).not.toBeNull();
+  const order = [docYs.header!, docYs.h1!, docYs.timeline!, docYs.stats!, docYs.cta!, docYs.footer!];
+  for (let i = 1; i < order.length; i++) {
+    expect(order[i]).toBeGreaterThan(order[i - 1]);
+  }
+
+  // AboutTimeline (037) presente com TODOS os dados do consumer
+  // (aboutTimelineData em app/library/about-page/page.tsx): 3 headings h3 +
+  // supportingText. Leve — não duplica os testes profundos do showcase.
+  await expect(page.getByRole('heading', { level: 3, name: 'Início das atividades' })).toBeVisible();
+  await expect(page.getByRole('heading', { level: 3, name: 'Crescimento e consolidação' })).toBeVisible();
+  await expect(page.getByRole('heading', { level: 3, name: 'Atuação atual' })).toBeVisible();
+  await expect(page.getByText('Você pode adaptar os textos dessa linha do tempo')).toBeVisible();
+
+  // StatsGrid (005) presente com TODOS os 4 valores de métricas do consumer
+  // (statsData em app/library/about-page/page.tsx). Leve — não duplica o
+  // teste profundo do showcase /library/stats.
+  await expect(page.getByText('120+')).toBeVisible();
+  await expect(page.getByText('Clientes atendidos')).toBeVisible();
+  await expect(page.getByText('8', { exact: true })).toBeVisible();
+  await expect(page.getByText('Anos de atuação')).toBeVisible();
+  await expect(page.getByText('98%')).toBeVisible();
+  await expect(page.getByText('Satisfação')).toBeVisible();
+  await expect(page.getByText('15', { exact: true })).toBeVisible();
+  await expect(page.getByText('Especialidades')).toBeVisible();
+
+  // Wrapper #about é o ÚNICO na rota (nenhum component About/Stats renderiza ID).
+  const aboutSections = await page.evaluate(() => document.querySelectorAll('#about').length);
+  expect(aboutSections).toBe(1);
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

## Código-fonte integral de app/library/about-page/page.tsx (cross-reference das props)

```tsx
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
```

### Cruzamento asserção ↔ prop (cada asserção do teste vs. dado real da page)

| Asserção do teste | Prop real em page.tsx |
|---|---|
| `toHaveTitle('Library · About Page \| Svitordev UI Lab')` | `metadata.title: "Library · About Page"` (layout aplica o sufixo do template) |
| `headerHrefs` contém `['Sobre', '#about']` | `headerData.navItems[0] = { href: "#about", label: "Sobre" }` |
| `headerHrefs` contém `['Falar com a equipe', '#about']` | `headerData.action = { label: "Falar com a equipe", href: "#about" }` |
| header filtrado por "SuaEmpresa" | `headerData.brand = { prefix: "Sua", suffix: "Empresa" }` |
| `shellHrefs` contém `['About Page', '/library/about-page']` | library-shell.tsx (T3) |
| `shellHrefs` contém `['Abouts', '/library/about']` | showcase preservado (T3) |
| h1 "Conheça a história e os números..." | `heroData.title` |
| h2 "Um pouco da nossa trajetória" | `aboutTimelineData.title` |
| h3 "Início das atividades" / "Crescimento e consolidação" / "Atuação atual" | `aboutTimelineData.items[0..2].title` |
| texto "Você pode adaptar os textos dessa linha do tempo" | `aboutTimelineData.supportingText` (prefixo) |
| h2 "Resultados que falam pelo nosso trabalho" | `statsData.title` |
| "120+" + "Clientes atendidos" | `statsData.items[0]` |
| "8" (exact) + "Anos de atuação" | `statsData.items[1]` |
| "98%" + "Satisfação" | `statsData.items[2]` |
| "15" (exact) + "Especialidades" | `statsData.items[3]` |
| `#about` count === 1 | `<div id="about">` na page (nenhum component renderiza ID) |
| CTA section: "Falar com um especialista" → mailto | `ctaActions[0]` |
| CTA section: "Ver o blog" → /blog | `ctaActions[1]` |
| footer com "©" | `footerColumnsData.copyright` |
| deadAnchors === [] | toda âncora `#about` resolve no wrapper da page |

## Test isolado (output bruto)

```
$ npx playwright test --grep "about-page: composition"
Running 2 tests using 2 workers

  ✓  1 [desktop] ─ tests\smoke.spec.ts:2299:5 ─ about-page: composition integra header, hero, timeline, stats, cta e footer na ordem aprovada (849ms)
  ✓  2 [mobile] ─ tests\smoke.spec.ts:2299:5 ─ about-page: composition integra header, hero, timeline, stats, cta e footer na ordem aprovada (849ms)

  2 passed (5.1s)
```

## Gates completos (output bruto, exit codes)

```
$ npm run lint
> starter-landing-blog-next@0.1.0 lint
> eslint
LINT_EXIT=0

$ npm run build
> starter-landing-blog-next@0.1.0 build
> next build
   ▲ Next.js 16.0.3 (Turbopack)
 ✓ Compiled successfully in 1806.4ms
   Running TypeScript ...
   Generating static pages using 15 workers (27/27) in 711.5ms
Route (app)
├ ○ /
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
├ ○ /library/stats
├ ○ /library/tabs
└ ○ /library/testimonials
BUILD_EXIT=0

$ npm run test:e2e
Running 136 tests using 2 workers
  ✓  135 [mobile] ─ tests\smoke.spec.ts:2299:5 ─ about-page: composition integra header, hero, timeline, stats, cta e footer na ordem aprovada (564ms)
  ✓  136 [desktop] ─ tests\smoke.spec.ts:2299:5 ─ about-page: composition integra header, hero, timeline, stats, cta e footer na ordem aprovada (569ms)
  6 skipped
  130 passed (45.1s)
E2E_EXIT=0

$ git diff --check
DIFFCHECK_EXIT=0
```

## Números AC-5 (pós-T4, confirmados na execução acima)

| Métrica | Antes (042) | Depois (043 T4) |
|---|---|---|
| Testes declarados | 67 | **68** (+1 about-page) |
| Execuções (×2 projects) | 134 | **136** ("Running 136 tests using 2 workers") |
| Passed | 128 | **130** |
| Skipped | 6 | 6 (pré-existentes, condicionais de viewport) |
| Failed | 0 | **0** |
| Rotas no build | 26 | **27** (`/library/about-page` na tabela acima) |

## Preflight git (saída completa, sem filtro)

```
$ git status --short --untracked-files=all
 M .goal/evidence/T1-audit.md
 M .goal/evidence/T2-impl.md
 M .goal/evidence/T3-integration.md
 M .goal/evidence/T4-tests.md
 D .goal/evidence/T5-docs.md
 M .goal/plan.json
 D .goal/reviews/T1-attempt-2.json
 D .goal/reviews/T1-attempt-3.json
 M .goal/reviews/T2-attempt-1.json
 D .goal/reviews/T2-attempt-2.json
 D .goal/reviews/T2-attempt-3-reapplied.json
 D .goal/reviews/T2-attempt-3.json
 M .goal/reviews/T3-attempt-1.json
 M .goal/reviews/T3-attempt-2.json
 M .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T5-attempt-1.json
 M .goal/state.json
 M components/sections/library-shell.tsx
 M tests/smoke.spec.ts
?? .goal/archive/evolucao-041/T1-attempt-2.json
?? .goal/archive/evolucao-041/T1-attempt-3.json
?? .goal/archive/evolucao-041/T1-audit.md
?? .goal/archive/evolucao-041/T2-attempt-1.json
?? .goal/archive/evolucao-041/T2-attempt-2.json
?? .goal/archive/evolucao-041/T2-attempt-3-reapplied.json
?? .goal/archive/evolucao-041/T2-attempt-3.json
?? .goal/archive/evolucao-041/T2-impl.md
?? .goal/archive/evolucao-041/T3-attempt-1.json
?? .goal/archive/evolucao-041/T3-attempt-2.json
?? .goal/archive/evolucao-041/T3-integration.md
?? .goal/archive/evolucao-041/T4-attempt-1.json
?? .goal/archive/evolucao-041/T4-tests.md
?? .goal/archive/evolucao-041/T5-attempt-1.json
?? .goal/archive/evolucao-041/T5-docs.md
?? .goal/archive/evolucao-041/plan.json
?? .goal/archive/evolucao-041/state.json
?? .goal/archive/evolucao-042/T1-attempt-1.json
?? .goal/archive/evolucao-042/T1-audit.md
?? .goal/archive/evolucao-042/T2-attempt-1.json
?? .goal/archive/evolucao-042/T2-impl.md
?? .goal/archive/evolucao-042/T3-attempt-1.json
?? .goal/archive/evolucao-042/T3-attempt-2.json
?? .goal/archive/evolucao-042/T3-integration.md
?? .goal/archive/evolucao-042/T4-attempt-1.json
?? .goal/archive/evolucao-042/T4-attempt-2.json
?? .goal/archive/evolucao-042/T4-tests.md
?? .goal/archive/evolucao-042/T5-attempt-1.json
?? .goal/archive/evolucao-042/T5-attempt-2.json
?? .goal/archive/evolucao-042/T5-docs.md
?? .goal/archive/evolucao-042/plan.json
?? .goal/archive/evolucao-042/state.json
?? .goal/inflight.recovered-a3266fc5812b.json
?? .goal/reviews/T1-attempt-1.json
?? app/library/about-page/page.tsx

$ git diff --cached --name-status
(empty — nada staged)

$ git branch --show-current
main

$ git rev-list --left-right --count origin/main...main
0       1

$ git log -5 --oneline
a647650 (HEAD -> main) feat: add contact composition page
260c38a (origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
45b3151 refactor: migrate headers to data driven contracts

$ git diff --name-only
.goal/evidence/T1-audit.md
.goal/evidence/T2-impl.md
.goal/evidence/T3-integration.md
.goal/evidence/T4-tests.md
.goal/evidence/T5-docs.md
.goal/plan.json
.goal/reviews/T1-attempt-2.json
.goal/reviews/T1-attempt-3.json
.goal/reviews/T2-attempt-1.json
.goal/reviews/T2-attempt-2.json
.goal/reviews/T2-attempt-3-reapplied.json
.goal/reviews/T2-attempt-3.json
.goal/reviews/T3-attempt-1.json
.goal/reviews/T3-attempt-2.json
.goal/reviews/T4-attempt-1.json
.goal/reviews/T5-attempt-1.json
.goal/state.json
components/sections/library-shell.tsx
tests/smoke.spec.ts

$ git diff --stat
 .goal/evidence/T1-audit.md                | 583 +++++++++++--------
 .goal/evidence/T2-impl.md                 | 893 ++++++++---------------------
 .goal/evidence/T3-integration.md          | 897 +++++++-----------------------
 .goal/evidence/T4-tests.md                | 604 ++++++++------------
 .goal/evidence/T5-docs.md                 | 152 -----
 .goal/plan.json                           |  98 ++--
 .goal/reviews/T1-attempt-2.json           |  49 --
 .goal/reviews/T1-attempt-3.json           |  31 --
 .goal/reviews/T2-attempt-1.json           |  77 +--
 .goal/reviews/T2-attempt-2.json           |  45 --
 .goal/reviews/T2-attempt-3-reapplied.json |  46 --
 .goal/reviews/T2-attempt-3.json           |  44 --
 .goal/reviews/T3-attempt-1.json           |  81 +--
 .goal/reviews/T3-attempt-2.json           |  20 +-
 .goal/reviews/T4-attempt-1.json           |  71 ++-
 .goal/reviews/T5-attempt-1.json           |  32 --
 .goal/state.json                          | 318 +++++------
 components/sections/library-shell.tsx     |   1 +
 tests/smoke.spec.ts                       | 164 ++++++
 19 files changed, 1500 insertions(+), 2706 deletions(-)
```

Nota: as entradas `.goal/` no status refletem o ciclo de vida do Goal
Orchestrator (arquivos de 041/042 arquivados, reviews/evidence reescritos) —
não são código do produto. As mudanças de código do produto na 043 são:
`app/library/about-page/page.tsx` (novo, T2), `components/sections/library-shell.tsx`
(+1 linha, T3) e `tests/smoke.spec.ts` (+164 linhas, T4). Nada staged; nenhum
commit/push nesta task (allow_commit=false).

## Escopo respeitado

- Apenas `tests/smoke.spec.ts` alterado nesta task (+164 linhas, 1 teste).
- Zero componente novo, zero primitivo novo, zero dependência nova.
- Zero migração QLT-005.
- Teste NÃO duplica cobertura profunda de AboutTimeline/StatsGrid (já existe
  nos showcases /library/about e /library/stats) — prova integração/composição.
- Teste contact-page (042) intacto após a iteração documentada acima.