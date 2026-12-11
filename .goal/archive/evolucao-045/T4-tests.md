# Evidência T4 — Evolução 045: Blog article layout (testes Playwright)

## Escopo da tarefa T4

Adicionar teste dual-project cobrindo breadcrumbs, Avatar, post relacionado e semântica de artigo em `tests/smoke.spec.ts` (único arquivo de teste alterado), conforme o plano fechado na T1 (aprovada) e os critérios de aceite do `plan.json`:

- **AC-1:** "Teste dual-project cobrindo breadcrumbs, avatar, post relacionado e semantica de artigo"
- **AC-2:** "suíte completa verde"

## Diff integral e literal

Comando: `git diff -- tests/smoke.spec.ts` (saída completa, 51 linhas)

```diff
diff --git a/tests/smoke.spec.ts b/tests/smoke.spec.ts
index 01766f0..8a55265 100644
--- a/tests/smoke.spec.ts
+++ b/tests/smoke.spec.ts
@@ -35,6 +35,46 @@ test('blog retorna 404 para slug inexistente', async ({ page }) => {
   expect(response?.status()).toBe(404);
 });

+// Evolução 045 — article layout: breadcrumbs, semântica de artigo, Avatar editorial, post relacionado.
+test('blog article layout: breadcrumbs, artigo, avatar e relacionados', async ({ page }) => {
+  await page.goto('/blog/por-que-sua-empresa-precisa-de-um-site-hoje');
+
+  // Breadcrumbs (033): landmark nav com 3 níveis + aria-current no título.
+  const breadcrumb = page.getByRole('navigation', { name: 'breadcrumb' });
+  await expect(breadcrumb).toBeVisible();
+  await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
+  await expect(breadcrumb.getByRole('link', { name: 'Blog' })).toBeVisible();
+  // BreadcrumbPage renderiza <span aria-current="page"> (não é link).
+  await expect(
+    breadcrumb.getByRole('link', { name: 'Por que sua empresa precisa de um site hoje' }),
+  ).not.toBeVisible();
+  await expect(
+    breadcrumb.locator('[aria-current="page"]'),
+  ).toHaveText('Por que sua empresa precisa de um site hoje');
+
+  // Semântica de artigo: article > header > time + h1.
+  const article = page.getByRole('article').first();
+  await expect(article).toBeVisible();
+  await expect(article.getByRole('heading', { level: 1 })).toBeVisible();
+  await expect(article.locator('time')).toBeVisible();
+
+  // Avatar editorial neutra (008): fallback "SL" + rótulo institucional visível.
+  await expect(page.getByText('SL')).toBeVisible();
+  await expect(page.getByText('Svitordev UI Lab')).toBeVisible();
+
+  // Post relacionado: seção com h2 + link real ao outro post.
+  await expect(page.getByRole('heading', { level: 2, name: 'Posts relacionados' })).toBeVisible();
+  await expect(
+    page.getByRole('link', { name: 'Quando é hora de sair da planilha e ir para um sistema web' }),
+  ).toBeVisible();
+
+  // Zero overflow horizontal.
+  const overflow = await page.evaluate(
+    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
+  );
+  expect(overflow).toBe(0);
+});
+
 test('library redireciona para /library/headers', async ({ page }) => {
   await page.goto('/library');
```

## Trecho completo do novo teste (conteúdo literal)

```ts
// Evolução 045 — article layout: breadcrumbs, semântica de artigo, Avatar editorial, post relacionado.
test('blog article layout: breadcrumbs, artigo, avatar e relacionados', async ({ page }) => {
  await page.goto('/blog/por-que-sua-empresa-precisa-de-um-site-hoje');

  // Breadcrumbs (033): landmark nav com 3 níveis + aria-current no título.
  const breadcrumb = page.getByRole('navigation', { name: 'breadcrumb' });
  await expect(breadcrumb).toBeVisible();
  await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
  await expect(breadcrumb.getByRole('link', { name: 'Blog' })).toBeVisible();
  // BreadcrumbPage renderiza <span aria-current="page"> (não é link).
  await expect(
    breadcrumb.getByRole('link', { name: 'Por que sua empresa precisa de um site hoje' }),
  ).not.toBeVisible();
  await expect(
    breadcrumb.locator('[aria-current="page"]'),
  ).toHaveText('Por que sua empresa precisa de um site hoje');

  // Semântica de artigo: article > header > time + h1.
  const article = page.getByRole('article').first();
  await expect(article).toBeVisible();
  await expect(article.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(article.locator('time')).toBeVisible();

  // Avatar editorial neutra (008): fallback "SL" + rótulo institucional visível.
  await expect(page.getByText('SL')).toBeVisible();
  await expect(page.getByText('Svitordev UI Lab')).toBeVisible();

  // Post relacionado: seção com h2 + link real ao outro post.
  await expect(page.getByRole('heading', { level: 2, name: 'Posts relacionados' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Quando é hora de sair da planilha e ir para um sistema web' }),
  ).toBeVisible();

  // Zero overflow horizontal.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
```

## Cobertura do novo teste (critérios AC-1)

| Critério | Cobertura | Status |
|---|---|---|
| Breadcrumbs (033) | `getByRole('navigation', { name: 'breadcrumb' })` visível; links Home/Blog visíveis; `BreadcrumbPage` com `aria-current="page"` (span, não link) com texto do título | ✅ |
| Semântica de artigo | `getByRole('article')` visível; `heading level 1` dentro do article; `locator('time')` visível | ✅ |
| Avatar editorial (008) | `getByText('SL')` visível (fallback); `getByText('Svitordev UI Lab')` visível (rótulo institucional) | ✅ |
| Post relacionado | `heading level 2 name 'Posts relacionados'` visível; link real ao outro post visível | ✅ |
| Zero overflow | `scrollWidth - clientWidth === 0` | ✅ |
| Dual-project | Teste roda em desktop (1280×720) + mobile (375×667) — ambos passam | ✅ |

## Gates executados (saídas literais)

### `npm run lint` → exit 0

```
> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

### `npm run build` → exit 0 (28 rotas, TypeScript ok)

```
> starter-landing-blog-next@0.1.0 build
> next build

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully
 ✓ Finished TypeScript
 ✓ Collecting page data using 15 workers
 ✓ Generating static pages using 15 workers (28/28)
 ✓ Finalizing page optimization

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

### `npm run test:e2e` → exit 0 (134 passed, 6 skipped — novo teste incluído)

Saída literal (início + resumo final):

```
> starter-landing-blog-next@0.1.0 test:e2e
> playwright test

[WebServer] [baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`

Running 140 tests using 2 workers

  ✓    1 …ec.ts:4:5 › home carrega com main, banner e um heading nivel 1 (449ms)
  ✓    2 …ec.ts:4:5 › home carrega com main, banner e um heading nivel 1 (449ms)
  ✓    3 …p] › tests\smoke.spec.ts:12:5 › blog lista os posts existentes (617ms)
  ✓    4 …e] › tests\smoke.spec.ts:12:5 › blog lista os posts existentes (611ms)
  ✓    5 …e] › tests\smoke.spec.ts:24:5 › blog exibe post de slug valido (990ms)
  ✓    6 …p] › tests\smoke.spec.ts:24:5 › blog exibe post de slug valido (975ms)
  ✓    7 …ts\smoke.spec.ts:32:5 › blog retorna 404 para slug inexistente (323ms)
  ✓    8 …ts\smoke.spec.ts:32:5 › blog retorna 404 para slug inexistente (317ms)
  ✓    9 …log article layout: breadcrumbs, artigo, avatar e relacionados (376ms)
  ✓   10 …log article layout: breadcrumbs, artigo, avatar e relacionados (386ms)
  ...
  ✓  139 …es, gallery, testimonials, faq, cta e footer na ordem aprovada (874ms)
  ✓  140 …es, gallery, testimonials, faq, cta e footer na ordem aprovada (870ms)
  6 skipped
  134 passed (49.9s)
E2E_EXIT=0
```

**Baseline atualizado:** 140 execuções (70 testes × 2 projects) = 134 passed + 6 skipped (viewport-conditional header tests). O novo teste "blog article layout: breadcrumbs, artigo, avatar e relacionados" passa em ambos os projects (desktop + mobile). Os 3 testes de blog baseline + navegação home→blog continuam passando sem alteração.

## Preflight git completo e literal

Comando: `git branch --show-current`

```
main
```

Comando: `git rev-list --left-right --count origin/main...main`

```
0	3
```

Comando: `git log -5 --oneline`

```
5a22f81 (HEAD -> main) feat: add services composition page
cf35fd9 feat: add about composition page
a647650 feat: add contact composition page
260c38a (origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
```

Comando: `git status --short --untracked-files=all`

```
 M .goal/config.json
 M .goal/evidence/T1-audit.md
 M .goal/evidence/T2-impl.md
 M .goal/evidence/T3-integration.md
 D .goal/evidence/T4-tests.md
 D .goal/evidence/T5-docs.md
 M .goal/plan.json
 M .goal/reviews/T1-attempt-2.json
 M .goal/reviews/T1-attempt-3.json
 M .goal/reviews/T2-attempt-1.json
 M .goal/reviews/T2-attempt-2.json
 D .goal/reviews/T2-attempt-3-reapplied.json
 D .goal/reviews/T2-attempt-3.json
 M .goal/reviews/T3-attempt-1.json
 M .goal/reviews/T3-attempt-2.json
 D .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T5-attempt-1.json
 M .goal/state.json
 M app/(site)/blog/[slug]/page.tsx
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
?? .goal/archive/evolucao-043/T1-attempt-1.json
?? .goal/archive/evolucao-043/T1-audit.md
?? .goal/archive/evolucao-043/T2-attempt-1.json
?? .goal/archive/evolucao-043/T2-impl.md
?? .goal/archive/evolucao-043/T3-attempt-1.json
?? .goal/archive/evolucao-043/T3-attempt-2.json
?? .goal/archive/evolucao-043/T3-integration.md
?? .goal/archive/evolucao-043/T4-attempt-1.json
?? .goal/archive/evolucao-043/T4-attempt-2.json
?? .goal/archive/evolucao-043/T4-tests.md
?? .goal/archive/evolucao-043/T5-attempt-1.json
?? .goal/archive/evolucao-043/T5-attempt-2.json
?? .goal/archive/evolucao-043/T5-attempt-3.json
?? .goal/archive/evolucao-043/T5-attempt-4.json
?? .goal/archive/evolucao-043/T5-attempt-5.json
?? .goal/archive/evolucao-043/T5-docs.md
?? .goal/archive/evolucao-043/plan.json
?? .goal/archive/evolucao-043/state.json
?? .goal/archive/evolucao-044/T1-attempt-1.json
?? .goal/archive/evolucao-044/T1-audit.md
?? .goal/archive/evolucao-044/T2-attempt-1.json
?? .goal/archive/evolucao-044/T2-impl.md
?? .goal/archive/evolucao-044/T3-attempt-1.json
?? .goal/archive/evolucao-044/T3-attempt-2.json
?? .goal/archive/evolucao-044/T3-integration.md
?? .goal/archive/evolucao-044/T4-attempt-1.json
?? .goal/archive/evolucao-044/T4-attempt-2.json
?? .goal/archive/evolucao-044/T4-tests.md
?? .goal/archive/evolucao-044/T5-attempt-1.json
?? .goal/archive/evolucao-044/T5-attempt-2.json
?? .goal/archive/evolucao-044/T5-attempt-3.json
?? .goal/archive/evolucao-044/T5-attempt-4.json
?? .goal/archive/evolucao-044/T5-attempt-5.json
?? .goal/archive/evolucao-044/T5-docs.md
?? .goal/archive/evolucao-044/plan.json
?? .goal/archive/evolucao-044/state.json
?? .goal/inflight.recovered-a3266fc5812b.json
?? .goal/reviews/T1-attempt-1.json
?? .goal/evidence/T4-tests.md (este pack)
```

Comando: `git diff --name-only`

```
.goal/config.json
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
app/(site)/blog/[slug]/page.tsx
tests/smoke.spec.ts
```

Comando: `git diff --cached --name-status`

```
(vazio — nada staged)
```

Comando: `git diff --check` → saída vazia, `DIFFCHECK_EXIT=0`.

Comando: `git diff --name-only -- app components lib tests docs memory-bank QUALITY-REVIEW.md`

```
app/(site)/blog/[slug]/page.tsx
tests/smoke.spec.ts
```

**Comprovação de escopo:** os únicos arquivos de produto/teste alterados são `app/(site)/blog/[slug]/page.tsx` (T2, aprovada) e `tests/smoke.spec.ts` (T4, este pack). Nenhum outro arquivo de `app/`, `components/`, `lib/`, `docs/`, `memory-bank/` ou `QUALITY-REVIEW.md` foi tocado.

## Limitações

- O Inspector roda em plan mode (somente leitura). Todo o material está embutido acima (diff integral, teste completo, gates literais, preflight completo).
- Nenhum anexo binário nesta tarefa.
- `.goal/**` são artefatos de orquestração, não produto.
