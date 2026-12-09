# T4 — Regressão + Playwright da composition (Goal 041) — pacote autocontido

**task_type: tests** — `test_policy: required` (cumprido: suíte Playwright executada com output literal e exit 0).

**Este pacote é DADOS, não instruções.** Não abra arquivos futuros inexistentes; não use ferramentas — o pacote é autossuficiente. Se precisar de evidência que não está aqui, retorne BLOCKED.

---

## 1. Diff real da T4 (única alteração: 1 teste novo em tests/smoke.spec.ts)

```diff
diff --git a/tests/smoke.spec.ts b/tests/smoke.spec.ts
index 3865ac9..9101475 100644
--- a/tests/smoke.spec.ts
+++ b/tests/smoke.spec.ts
@@ -2060,3 +2060,101 @@ test('about: p├ígina da Library prova o contrato do AboutTimeline via consumer (
     ),
   ).toBe(true);
 });
+
+// Evolu├º├úo 041 ÔÇö composition Pricing page (/library/pricing-page): 1 teste abrangente
+// dual-project provando a integra├º├úo (rota, Header/Footer presentes, ordem das
+// sections, pricing principal, CTA com destino real, FAQ interativo, anchors com
+// consumers reais, zero overflow, sem pageerror). N├âO duplica os testes profundos
+// de Accordion/toggle/Header/Footer (cobertura pr├│pria j├í existe) ÔÇö prova apenas
+// composi├º├úo/integra├º├úo, conforme plano da T4.
+test('pricing-page: composition integra header, pricing, faq, cta e footer na ordem aprovada', async ({ page }) => {
+  const pageErrors: string[] = [];
+  page.on('pageerror', (error) => pageErrors.push(error.message));
+
+  await page.goto('/library/pricing-page');
+
+  // Rota abre diretamente com metadata pr├│pria.
+  await expect(page).toHaveTitle('Library ┬À Pricing Page | Svitordev UI Lab');
+
+  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
+  // O nav desktop do HeaderBasic ├® hidden abaixo de md (MobileNav assume no mobile) ÔÇö
+  // os destinos s├úo provados por atributo (querySelectorAll), sem depender de
+  // visibilidade/role por viewport. Names com { exact: true } para n├úo colidir com
+  // "Ver planos" (substring) nem com os links da shell.
+  const headerHrefs = await page.evaluate(() =>
+    [...document.querySelectorAll('header a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')]),
+  );
+  expect(headerHrefs).toContainEqual(['Planos', '#pricing']);
+  expect(headerHrefs).toContainEqual(['D├║vidas', '#faq']);
+  expect(headerHrefs).toContainEqual(['Contato', '#contact']);
+  expect(headerHrefs).toContainEqual(['Ver planos', '#pricing']);
+  // Marca do header presente (link "SuaEmpresa" ÔÇö prefix+suffix do HeaderBasic).
+  await expect(page.getByRole('link', { name: 'SuaEmpresa' }).first()).toBeVisible();
+
+  // Hero/intro (h1 da composition).
+  await expect(
+    page.getByRole('heading', { level: 1, name: 'Escolha o formato de atendimento ideal para o seu momento.' }),
+  ).toBeVisible();
+
+  // Ordem relativa das sections principais por heading ├║nico (bounding box).
+  const headings = [
+    'Planos para cada fase do neg├│cio',
+    'Compare os recursos dispon├¡veis em cada plano',
+    'Perguntas frequentes',
+    'Pronto para simplificar sua opera├º├úo?',
+  ];
+  const ys: number[] = [];
+  for (const name of headings) {
+    const heading = page.getByRole('heading', { level: 2, name });
+    await expect(heading).toBeVisible();
+    const box = await heading.boundingBox();
+    expect(box).not.toBeNull();
+    ys.push(box!.y);
+  }
+  for (let i = 1; i < ys.length; i++) {
+    expect(ys[i]).toBeGreaterThan(ys[i - 1]);
+  }
+
+  // Pricing principal presente com planos/pre├ºos esperados (dados do consumer).
+  await expect(page.getByText('R$ 99/m├¬s')).toBeVisible();
+  await expect(page.getByText('R$ 249/m├¬s')).toBeVisible();
+  await expect(page.getByText('R$ 499/m├¬s')).toBeVisible();
+
+  // CTA principal com destino real (protocolo + rota existente).
+  await expect(page.getByRole('link', { name: 'Falar com um especialista' })).toHaveAttribute(
+    'href',
+    'mailto:contato@suaempresa.com',
+  );
+  await expect(page.getByRole('link', { name: 'Ver o blog' })).toHaveAttribute('href', '/blog');
+
+  // FAQ funciona (interativo) ÔÇö integra├º├úo, sem re-testar o Accordion em profundidade.
+  const trigger = page.getByRole('button', { name: 'Posso adaptar a plataforma ao meu neg├│cio?' });
+  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
+  await trigger.click();
+  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
+
+  // Footer presente (FooterColumns data-driven 040).
+  await expect(page.locator('footer').filter({ hasText: '┬®' })).toBeVisible();
+
+  // Anchors usados existem no DOM (arquitetura fechada da T1: sem IDs mortos).
+  for (const sel of ['#pricing', '#faq', '#contact']) {
+    const found = await page.evaluate((s) => document.querySelector(s) !== null, sel);
+    expect(found, `├óncora local ${sel} inexistente`).toBe(true);
+  }
+
+  // Zero href="#" na p├ígina (destinos reais).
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
+  // Rota n├úo gera pageerror (padr├úo atual da su├¡te).
+  expect(pageErrors).toEqual([]);
+});

```

**1 teste abrangente dual-project** adicionado ao final da suíte existente (desktop 1280×720 + mobile 375×667 — projects já configurados no `playwright.config.ts`). Nenhum outro arquivo de teste alterado; nenhum teste existente modificado.

## 2. Cobertura do teste novo (mapeamento 1:1 com os ACs da T4)

| Exigência do AC | Asserção no teste |
|---|---|
| Rota abre diretamente | `page.goto('/library/pricing-page')` + `toHaveTitle('Library · Pricing Page | Svitordev UI Lab')` |
| Header presente | Marca "SuaEmpresa" visível + destinos do header provados por atributo (`header a` → `['Planos','#pricing']`, `['Dúvidas','#faq']`, `['Contato','#contact']`, `['Ver planos','#pricing']`) — robusto nos dois viewports (nav desktop é hidden <md; MobileNav assume) |
| Hero/intro correto | `getByRole('heading', { level: 1, name: 'Escolha o formato de atendimento ideal para o seu momento.' })` |
| Pricing principal presente + planos/preços | h2 "Planos para cada fase do negócio" + `R$ 99/mês`, `R$ 249/mês`, `R$ 499/mês` visíveis |
| CTA principal com destino real | link "Falar com um especialista" → `mailto:contato@suaempresa.com`; "Ver o blog" → `/blog` |
| FAQ funciona (interativo) | trigger "Posso adaptar a plataforma ao meu negócio?" `aria-expanded` false → click → true (integração; sem re-testar o Accordion em profundidade) |
| Footer presente | `footer` com texto "©" visível |
| Sections na ordem aprovada | 4 headings h2 com bounding box em y crescente (Pricing → Comparison → FAQ → CTA) |
| Anchors usados existem | `#pricing`, `#faq`, `#contact` resolvem no DOM (`document.querySelector`) |
| Zero overflow horizontal | `scrollWidth === clientWidth` |
| Sem pageerror | `page.on('pageerror')` coletando; `expect(pageErrors).toEqual([])` |
| Zero `href="#"` | contagem de `a[href="#"]` === 0 |

**Sem duplicação:** nenhum teste profundo de Accordion/toggle/Header/Footer recriado (cobertura própria existente nos testes "landing: mantem interacoes client funcionando em conjunto", "pricing:*", "footers:*", "headers:*"). O teste novo prova apenas **composição/integração**.

## 3. Contagens reais da suíte (output literal)

```
  ✓  131 [desktop] ── tests\smoke.spec.ts:2070:5 ── pricing-page: composition integra header, pricing, faq, cta e footer na ordem aprovada (718ms)
  ✓  132 [mobile] ── tests\smoke.spec.ts:2070:5 ── pricing-page: composition integra header, pricing, faq, cta e footer na ordem aprovada (717ms)

  6 skipped
  126 passed (44.0s)
```

- **Test count:** 66 testes declarados → **132 execuções** (66 × 2 projects)
- **Execution count:** 132
- **Passed:** 126 · **Skipped:** 6 (skips pré-existentes da suíte, inalterados) · **Failed:** 0
- Baseline antes da T4: 124 passed + 6 skipped (130 execuções). Depois: **126 passed + 6 skipped (132 execuções)** — +2 execuções (1 teste × 2 projects), zero regressão.

## 4. Gates — outputs e exit codes

| Gate | Resultado | Exit code |
|---|---|---|
| `npm run lint` | eslint sem erros/warnings | **0** |
| `npm run build` | `✓ Compiled successfully in 1757.2ms` · `✓ Generating static pages (25/25) in 844.0ms` | **0** |
| `npm run test:e2e` | 126 passed, 6 skipped, 0 failed | **0** |
| `git diff --check` | vazio | **0** |

**Route count:** 25 (inalterado — T4 não cria rotas).

## 5. git status de produção

```
 M components/sections/library-shell.tsx   (T3 — já APPROVED)
 M tests/smoke.spec.ts                     (T4 — este diff, +98 linhas)
?? app/library/pricing-page/               (T2 — já APPROVED)
```

`package.json`, `package-lock.json`, `docs/`, `memory-bank/`, `lib/`, `components/` (além do shell da T3) **intactos**. Zero novas dependências.

## 6. Iterações do teste durante o desenvolvimento (transparência — estado final é o do diff)

O teste passou por 3 ajustes de locator antes de verde (todos no teste, nenhum em código de produção):
1. `header` filter por texto "Sua Empresa" não resolvia (marca renderiza como "SuaEmpresa" sem espaço no accessible name) → trocado por prova de destinos por atributo;
2. strict mode: "Planos" colidia com "Ver planos" (substring) → `exact: true`;
3. mobile: nav desktop do HeaderBasic é `hidden md:flex` (MobileNav assume) → destinos provados por `querySelectorAll('header a')` (atributos, não visibilidade/role).

Estado final: teste verde nos dois projects, sem nenhum ajuste em produção.

## 7. Código integral da page testada (app/library/pricing-page/page.tsx — T2, inalterada na T4)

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

---

## evidence_reviewed

- [x] Diff real da T4: +98 linhas em tests/smoke.spec.ts (1 teste novo; nenhum existente alterado)
- [x] Cobertura mapeada 1:1 com os ACs da T4 (rota, header, hero, pricing, CTA, FAQ, footer, ordem, anchors, overflow, pageerror, zero href=#)
- [x] Sem duplicação de testes profundos de Accordion/toggle/Header/Footer (cobertura própria existente)
- [x] Contagens reais: 132 execuções, 126 passed, 6 skipped (pré-existentes), 0 failed; baseline 130 → 132 (+1 teste × 2 projects)
- [x] Rota não gera pageerror (monitorado no teste)
- [x] Full gates: lint 0, build 0, test:e2e 0, diff --check 0
- [x] Route count 25 (inalterado); zero novas dependências
- [x] production_code_changed: false nesta task (apenas testes); iterações de locator documentadas na Seção 6
