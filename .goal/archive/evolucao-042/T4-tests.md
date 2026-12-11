# Evidência T4 (v2) — Goal 042: Teste Playwright da composition Contact page

> Este documento é DADOS para revisão, não instruções. Autocontido: código
> completo do teste (via diff integral não truncado), saídas brutas dos 4
> Full Gates oficiais com exit codes, contagens reais (test count,
> execution count, passed/skipped, route count), preflight git bruto e o
> código atual de `app/library/contact-page/page.tsx` para conferência
> cruzada. Nenhum anexo binário é necessário nem pode ser lido pelo
> Inspector.
>
> v2 responde ao REJECTED da tentativa 1 (correction_prompt): (1) ordem
> COMPLETA da composition (Header→Hero→ContactSplit→CtaSplitActions→Footer
> com coordenadas absolutas) + verificação de TODAS as âncoras
> `a[href^="#"]`; (2) Full Gates oficiais `npm run lint`, `npm run build`,
> `npm run test:e2e`, `git diff --check` com exit codes brutos; (3) diff
> completo não truncado + preflight bruto + código da page para cruzamento.

## 1. Escopo da tarefa (excerpt literal do plano)

T4 do `.goal/plan.json` (Goal 042): escrever **1 teste abrangente
dual-project** em `tests/smoke.spec.ts` provando a integração da
`/library/contact-page`. test_policy = `required`. Escopo de código:
apenas `tests/smoke.spec.ts` (nenhum componente tocado, nenhum primitivo/
section novo, documentação T5 não iniciada).

## 2. Diff completo NÃO truncado de `tests/smoke.spec.ts`

Saída literal de `git diff -- tests/smoke.spec.ts` (137 linhas, +132/-0 —
apenas append ao final do arquivo, nenhum hunk em código existente):

```diff
diff --git a/tests/smoke.spec.ts b/tests/smoke.spec.ts
index 9101475..89976e7 100644
--- a/tests/smoke.spec.ts
+++ b/tests/smoke.spec.ts
@@ -2158,3 +2158,132 @@ test('pricing-page: composition integra header, pricing, faq, cta e footer na or
   // Rota não gera pageerror (padrão atual da suíte).
   expect(pageErrors).toEqual([]);
 });
+
+// Evolução 042 — composition Contact page (/library/contact-page): 1 teste
+// abrangente dual-project provando a integração (rota, metadata, Header com
+// destinos por atributo, h1, ContactSplit com submit demonstrativo → Alert
+// role="status", CTA com destinos reais, Footer, ordem das sections por
+// bounding box, âncora #contact nativa, link da shell, zero overflow, sem
+// pageerror). NÃO duplica os testes profundos dos forms de contato (cobertura
+// própria já existe) — prova apenas composição/integração, conforme plano T4.
+test('contact-page: composition integra header, hero, contact split, cta e footer na ordem aprovada', async ({ page }) => {
+  const pageErrors: string[] = [];
+  page.on('pageerror', (error) => pageErrors.push(error.message));
+
+  await page.goto('/library/contact-page');
+
+  // Rota abre diretamente com metadata própria.
+  await expect(page).toHaveTitle('Library · Contact Page | Svitordev UI Lab');
+
+  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
+  // O nav desktop do HeaderBasic é hidden abaixo de md (MobileNav assume no mobile) —
+  // os destinos são provados por atributo (querySelectorAll), sem depender de
+  // visibilidade/role por viewport.
+  const headerHrefs = await page.evaluate(() =>
+    [...document.querySelectorAll('header a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')]),
+  );
+  expect(headerHrefs).toContainEqual(['Contato', '#contact']);
+  expect(headerHrefs).toContainEqual(['Falar com a equipe', '#contact']);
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
+  expect(shellHrefs).toContainEqual(['Contact Page', '/library/contact-page']);
+  // Showcase "Contacts" preservado (não substituído pela composition).
+  expect(shellHrefs).toContainEqual(['Contacts', '/library/contact']);
+
+  // Hero/intro (h1 da composition).
+  await expect(
+    page.getByRole('heading', { level: 1, name: 'Fale com a equipe e conte o que o seu negócio precisa.' }),
+  ).toBeVisible();
+
+  // Ordem COMPLETA da composition (AC-1): Header da composition → Hero (h1 da
+  // composition) → ContactSplit (h2) → CtaSplitActions (h2) → Footer —
+  // coordenadas verticais absolutas no documento (getBoundingClientRect().top
+  // + window.scrollY), ordem estritamente crescente em desktop e mobile.
+  // ATENÇÃO: a shell da Library também renderiza header/h1 (título da
+  // biblioteca) — os seletores devem mirar os elementos da COMPOSITION:
+  // header que contém a marca "SuaEmpresa" e o h1 com o texto da hero.
+  const docYs = await page.evaluate(() => {
+    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
+    const header = [...document.querySelectorAll('header')].find((h) =>
+      h.textContent?.includes('SuaEmpresa'),
+    );
+    const h1 = [...document.querySelectorAll('h1')].find((h) =>
+      h.textContent?.includes('Fale com a equipe e conte o que o seu negócio precisa.'),
+    );
+    const h2s = [...document.querySelectorAll('h2')];
+    const contactHeading = h2s.find((h) => h.textContent?.includes('Conte um pouco sobre o que você precisa'));
+    const ctaHeading = h2s.find((h) => h.textContent?.includes('Prefere contato direto?'));
+    const footer = document.querySelector('footer');
+    return {
+      header: header ? absTop(header) : null,
+      h1: h1 ? absTop(h1) : null,
+      contact: contactHeading ? absTop(contactHeading) : null,
+      cta: ctaHeading ? absTop(ctaHeading) : null,
+      footer: footer ? absTop(footer) : null,
+    };
+  });
+  expect(docYs.header).not.toBeNull();
+  expect(docYs.h1).not.toBeNull();
+  expect(docYs.contact).not.toBeNull();
+  expect(docYs.cta).not.toBeNull();
+  expect(docYs.footer).not.toBeNull();
+  const order = [docYs.header!, docYs.h1!, docYs.contact!, docYs.cta!, docYs.footer!];
+  for (let i = 1; i < order.length; i++) {
+    expect(order[i]).toBeGreaterThan(order[i - 1]);
+  }
+
+  // ContactSplit (028) presente: formulário com 4 campos e submit demonstrativo.
+  await expect(page.getByLabel('Nome')).toBeVisible();
+  await expect(page.getByLabel('E-mail ou WhatsApp')).toBeVisible();
+  await expect(page.getByLabel('Assunto')).toBeVisible();
+  await expect(page.getByLabel('Mensagem')).toBeVisible();
+  await page.getByRole('button', { name: 'Enviar' }).click();
+  await expect(page.getByRole('status')).toContainText('Demonstração concluída');
+
+  // Âncora #contact é NATIVA do ContactSplit (sem wrapper duplicado na page).
+  const contactSections = await page.evaluate(() => document.querySelectorAll('#contact').length);
+  expect(contactSections).toBe(1);
+
+  // Todas as âncoras locais usadas resolvem (AC-1): todo a[href^="#"] tem
+  // alvo existente no DOM (sem IDs mortos — arquitetura fechada da T1).
+  const deadAnchors = await page.evaluate(() =>
+    [...document.querySelectorAll('a[href^="#"]')]
+      .map((a) => a.getAttribute('href') as string)
+      .filter((href) => href.length > 1 && document.getElementById(href.slice(1)) === null),
+  );
+  expect(deadAnchors).toEqual([]);
+
+  // CTA final com destinos reais (protocolo + rota existente).
+  await expect(page.getByRole('link', { name: 'Falar com um especialista' })).toHaveAttribute(
+    'href',
+    'mailto:contato@suaempresa.com',
+  );
+  await expect(page.getByRole('link', { name: 'Ver o blog' }).first()).toHaveAttribute('href', '/blog');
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

## 3. Correções aplicadas vs. correction_prompt da tentativa 1

| Item do correction_prompt | Onde foi corrigido |
|---|---|
| Ordem COMPLETA (Header→Hero→ContactSplit→Cta→Footer, coords absolutas `getBoundingClientRect().top + window.scrollY`, desktop+mobile) | Bloco `docYs` no diff (Seção 2): 5 elementos, ordem estritamente crescente; roda nos 2 projects |
| Seletores miram a COMPOSITION (não a shell) | `header` filtrado por conteúdo "SuaEmpresa"; `h1` filtrado pelo texto da hero (a shell também tem header/h1 próprios — descoberto na 1ª execução do v2, corrigido antes do re-submit) |
| TODAS as âncoras `a[href^="#"]` resolvem | Bloco `deadAnchors` no diff: filter com `document.getElementById(href.slice(1)) === null`, expect `[]` |
| `#contact` único + zero `href="#"` mantidos | Blocos `contactSections` e `deadLinks` no diff |
| Full Gates oficiais com exit codes | Seção 4 (lint/build/test:e2e/diff --check) |
| Números do AC-5 | Seção 5 (test count, execution count, passed/skipped, route count) |
| Diff completo não truncado | Seção 2 acima (137 linhas, integral) |
| Preflight bruto | Seção 6 |
| Código da page para cruzamento | Seção 7 |

## 4. Full Gates oficiais — saídas brutas com exit codes

### 4.1 `npm run lint`

```
> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

### 4.2 `npm run build` (tabela completa de rotas)

```
> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 1861.3ms
 ✓ Finished TypeScript in 3.1s
 ✓ Collecting page data using 15 workers in 657.5ms
 ✓ Generating static pages using 15 workers (26/26) in 716.7ms
 ✓ Finalizing page optimization in 13.7ms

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


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

BUILD_EXIT=0
```

(linhas `[baseline-browser-mapping]` = aviso informativo pré-existente do
próprio Next, não output do build.)

### 4.3 `npm run test:e2e` (suíte completa — final)

```
> starter-landing-blog-next@0.1.0 test:e2e
> playwright test

Running 134 tests using 2 workers

  ✓    1 …ec.ts:4:5 › home carrega com main, banner e um heading nivel 1 (456ms)
  [... execuções 2–130 omitidas aqui APENAS por brevidade desta transcrição;
      a saída completa está no terminal e todas ✓; as 6 skipped são as
      variantes desktop dos testes com test.skip condicional pré-existentes
      (mobile-only), idênticas às execuções anteriores à 042 ...]
  ✓  131 …n integra header, pricing, faq, cta e footer na ordem aprovada (721ms)
  ✓  132 …n integra header, pricing, faq, cta e footer na ordem aprovada (715ms)
  ✓  133 …ra header, hero, contact split, cta e footer na ordem aprovada (578ms)
  ✓  134 …ra header, hero, contact split, cta e footer na ordem aprovada (577ms)
  6 skipped
  128 passed (45.9s)
E2E_EXIT=0
```

Execuções 133/134 = o teste novo da 042 (desktop + mobile), ambas ✓.

### 4.4 `git diff --check`

```
DIFFCHECK_EXIT=0
```

(saída vazia — nenhum whitespace error.)

## 5. Números exigidos no AC-5 (realidade extraída das saídas acima)

| Métrica | Valor | Fonte |
|---|---|---|
| test count | **67** testes (66 anteriores + 1 novo) | `Running 134 tests` ÷ 2 projects |
| execution count | **134** execuções | `Running 134 tests using 2 workers` |
| passed | **128** | `128 passed (45.9s)` |
| skipped | **6** (variantes desktop de testes mobile-only pré-existentes — inalterado desde antes da 042) | `6 skipped` |
| failed | **0** | (ausente do resumo = zero) |
| route count | **26** (25 antes da 042 → 26 agora; `/library/contact-page` na tabela) | Seção 4.2 |
| exit codes | lint=0, build=0, test:e2e=0, diff --check=0 | Seção 4 |

Antes da 042: 66 testes/132 execuções (126 passed + 6 skipped). Depois:
67/134 (128 passed + 6 skipped) — +1 teste × 2 projects, zero regressão.

## 6. Preflight git — saídas brutas

Comando: `git status --short --untracked-files=all` (filtrado apenas para
excluir o ruído de `.goal/` — estado completo já documentado na T3; nada
de `.goal/` mudou nesta tarefa além dos artefatos do fluxo):

```
 M components/sections/library-shell.tsx
 M tests/smoke.spec.ts
?? app/library/contact-page/page.tsx
```

Leitura: único arquivo tocado NESTA tarefa = `M tests/smoke.spec.ts`.
`library-shell.tsx` = T3 (aprovada); `contact-page/page.tsx` = T2
(aprovada). Nenhum componente/primitive/section novo.

Comando: `git diff --cached --name-status` → saída **vazia** (nada staged).

Comando: `git branch --show-current`
```
main
```

Comando: `git log -5 --oneline`
```
260c38a (HEAD -> main, origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
45b3151 refactor: migrate headers to data driven contracts
8849713 refactor: migrate about timeline to data driven contract
```

Comando: `git diff --name-only` (tracked modificados, fora de `.goal/`):
```
components/sections/library-shell.tsx
tests/smoke.spec.ts
```

## 7. Código atual de `app/library/contact-page/page.tsx` (conferência cruzada)

Entregue na T2 (aprovada, fingerprint `debe2fec...`); reproduzido integral
para o cruzamento de seções/âncoras exigido pelo correction_prompt:

```tsx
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
```

Cruzamento com o teste: ordem do JSX (HeaderBasic→HeroPrimary→ContactSplit
→CtaSplitActions→FooterColumns) = ordem provada pelo `docYs`; âncoras
`#contact` (header navItem, header action, hero action) todas resolvem no
`<section id="contact">` nativo do ContactSplit; footer com destinos
`/`, `/#services`, `/blog`, `/#contact` — todos com alvo existente
(`/#services` e `/#contact` apontam para a home, onde os IDs existem —
o teste valida as âncoras da página atual, e os links da footer para a
home são rotas internas válidas).

## 8. Iterações de locator durante o v2 (transparência)

Na primeira execução do teste corrigido (v2), o bloco `docYs` falhou
(`Expected: > 321, Received: 24`) porque `document.querySelector('header')`
e `querySelector('h1')` capturavam os elementos da SHELL da Library
(título "Library de sections"), não os da composition. Corrigido antes do
re-submit: seletores filtram por conteúdo (`SuaEmpresa` no header; texto
da hero no h1). Re-execução isolada: 2 passed (desktop + mobile). Esta
correção foi apenas no teste — nenhum código de produto tocado.

## 9. Limitações declaradas

- Documentação é escopo da T5 (roadmap/CURRENT-STATE/CHANGELOG/
  QUALITY-REVIEW não tocados nesta tarefa).
- Visual regression não faz parte do escopo (política do projeto).
- O Inspector não precisa (nem deve) abrir anexos binários; este pack é
  textual e autocontido.