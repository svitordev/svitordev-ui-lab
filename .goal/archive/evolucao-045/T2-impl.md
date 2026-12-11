# Evidência T2 (v2) — Evolução 045: Blog article layout (implementação)

## Correção aplicada (REJECTED tentativa 1 → v2)

**Finding do Inspector (verbatim):** "Em app/(site)/blog/[slug]/page.tsx (linhas 97-100), corrija o uso proibido de aria-label em <div> com role implícito 'generic' (QLT-001): adicione role="group" ao <div aria-label="Publicação Svitordev UI Lab" className="mt-6 flex items-center gap-3"> (caso o plano fechado na T1 exija esse aria-label no container) ou remova o atributo aria-label do <div> (caso a T1 não o exija, mantendo o rótulo visível <span>Svitordev UI Lab</span>)."

**Correção aplicada:** o plano fechado na T1 (aprovada) exige o `aria-label` descritivo neutro no container da identidade editorial ("O container da identidade editorial usa `aria-label` descritivo neutro (ex.: 'Publicação Svitordev UI Lab') — não expõe autor"). Portanto foi aplicada a **primeira opção** do finding: **`role="group"` adicionado** ao `<div>`, tornando o `aria-label` válido (elemento com role explícito, não mais 'generic'). O rótulo visível `<span>Svitordev UI Lab</span>` foi mantido. **Nenhum outro arquivo de produto alterado; nenhuma semântica de autor pessoal ou Schema.org introduzida.**

Diff da correção (única mudança entre v1 e v2):

```diff
           <div
+            role="group"
             aria-label="Publicação Svitordev UI Lab"
             className="mt-6 flex items-center gap-3"
           >
```

## Escopo da tarefa T2

Implementar a semântica de artigo em `app/(site)/blog/[slug]/page.tsx` (único arquivo de produção alterado), consumindo Breadcrumbs (033) e Avatar (008) com consumer real, conforme o plano fechado na T1 (aprovada).

## Diff integral e literal (v2)

Comando: `git diff -- "app/(site)/blog/[slug]/page.tsx"` (saída completa, 129 linhas)

```diff
diff --git a/app/(site)/blog/[slug]/page.tsx b/app/(site)/blog/[slug]/page.tsx
index 02b6dc7..49674c1 100644
--- a/app/(site)/blog/[slug]/page.tsx
+++ b/app/(site)/blog/[slug]/page.tsx
@@ -1,7 +1,17 @@
 // app/(site)/blog/[slug]/page.tsx
 import type { Metadata } from "next";
+import Link from "next/link";
 import { notFound } from "next/navigation";
-import { getPostBySlug } from "@/lib/blog";
+import {
+  Breadcrumb,
+  BreadcrumbItem,
+  BreadcrumbLink,
+  BreadcrumbList,
+  BreadcrumbPage,
+  BreadcrumbSeparator,
+} from "@/components/ui/breadcrumb";
+import { Avatar, AvatarFallback } from "@/components/ui/avatar";
+import { getPostBySlug, posts } from "@/lib/blog";
 import { formatDateOnly } from "@/lib/format-date";

 // Evolução 023 — metadata dinâmica pela mesma fonte de conteúdo da página
@@ -37,15 +47,97 @@ export default async function BlogPostPage({
     notFound();
   }

+  // Evolução 045 — post relacionados derivados da fonte existente
+  // (posts — nenhum fonte nova, sem paginação artificial).
+  const relatedPosts = posts.filter((p) => p.slug !== post.slug);
+
   return (
     <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
-      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
-        {formatDateOnly(post.date)}
-      </p>
-      <h1 className="mt-1 mb-4 text-2xl font-semibold tracking-tight md:text-3xl">
-        {post.title}
-      </h1>
-      <p className="text-sm text-muted-foreground">{post.excerpt}</p>
+      {/* Evolução 045 — Breadcrumbs (033): primeiro consumer real fora da demo. */}
+      <Breadcrumb className="mb-6">
+        <BreadcrumbList>
+          <BreadcrumbItem>
+            <BreadcrumbLink asChild>
+              <Link href="/">Home</Link>
+            </BreadcrumbLink>
+          </BreadcrumbItem>
+          <BreadcrumbSeparator />
+          <BreadcrumbItem>
+            <BreadcrumbLink asChild>
+              <Link href="/blog">Blog</Link>
+            </BreadcrumbLink>
+          </BreadcrumbItem>
+          <BreadcrumbSeparator />
+          <BreadcrumbItem>
+            <BreadcrumbPage>{post.title}</BreadcrumbPage>
+          </BreadcrumbItem>
+        </BreadcrumbList>
+      </Breadcrumb>
+
+      {/* Evolução 045 — semântica de artigo: article > header > time + h1 +
+          excerpt (renderizado UMA única vez, aqui). Sem seção de conteúdo:
+          a fonte não tem body (nenhuma seção vazia, nenhum body inventado). */}
+      <article>
+        <header>
+          <time
+            dateTime={post.date}
+            className="text-[11px] uppercase tracking-wide text-muted-foreground"
+          >
+            {formatDateOnly(post.date)}
+          </time>
+          <h1 className="mt-1 mb-4 text-2xl font-semibold tracking-tight md:text-3xl">
+            {post.title}
+          </h1>
+          <p className="text-sm text-muted-foreground">{post.excerpt}</p>
+
+          {/* Evolução 045 — identidade editorial neutra da marca (Avatar 008):
+              fallback tipográfico + rótulo institucional visível. Sem
+              AvatarImage com src inventado, sem alegação de autor pessoal,
+              sem rel="author"/itemProp/Schema.org (sem contrato na fonte). */}
+          <div
+            role="group"
+            aria-label="Publicação Svitordev UI Lab"
+            className="mt-6 flex items-center gap-3"
+          >
+            <Avatar className="size-8">
+              <AvatarFallback>SL</AvatarFallback>
+            </Avatar>
+            <span className="text-sm font-medium">Svitordev UI Lab</span>
+          </div>
+        </header>
+      </article>
+
+      {/* Evolução 045 — post relacionados: seção única adicional, derivada da
+          fonte existente. Com 2 posts na fonte → exatamente 1 relacionado;
+          escala naturalmente se a fonte crescer. */}
+      {relatedPosts.length > 0 && (
+        <section aria-labelledby="related-posts" className="mt-12">
+          <h2
+            id="related-posts"
+            className="mb-4 text-lg font-semibold tracking-tight"
+          >
+            Posts relacionados
+          </h2>
+          <div className="space-y-4">
+            {relatedPosts.map((related) => (
+              <article
+                key={related.slug}
+                className="rounded-xl border bg-background p-4 shadow-sm"
+              >
+                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
+                  {formatDateOnly(related.date)}
+                </p>
+                <h3 className="mt-1 text-base font-semibold">
+                  <Link href={`/blog/${related.slug}`}>{related.title}</Link>
+                </h3>
+                <p className="mt-1 text-sm text-muted-foreground">
+                  {related.excerpt}
+                </p>
+              </article>
+            ))}
+          </div>
+        </section>
+      )}
     </div>
   );
 }
\ No newline at end of file
```

## Conteúdo completo final do arquivo alterado (v2)

`app/(site)/blog/[slug]/page.tsx` (144 linhas, conteúdo literal pós-correção):

```tsx
// app/(site)/blog/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getPostBySlug, posts } from "@/lib/blog";
import { formatDateOnly } from "@/lib/format-date";

// Evolução 023 — metadata dinâmica pela mesma fonte de conteúdo da página
// (getPostBySlug — nenhuma fonte nova). Slug inexistente → notFound(),
// coerente com a página: sem metadata enganosa para 404.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Evolução 045 — post relacionados derivados da fonte existente
  // (posts — nenhum fonte nova, sem paginação artificial).
  const relatedPosts = posts.filter((p) => p.slug !== post.slug);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      {/* Evolução 045 — Breadcrumbs (033): primeiro consumer real fora da demo. */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/blog">Blog</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{post.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Evolução 045 — semântica de artigo: article > header > time + h1 +
          excerpt (renderizado UMA única vez, aqui). Sem seção de conteúdo:
          a fonte não tem body (nenhuma seção vazia, nenhum body inventado). */}
      <article>
        <header>
          <time
            dateTime={post.date}
            className="text-[11px] uppercase tracking-wide text-muted-foreground"
          >
            {formatDateOnly(post.date)}
          </time>
          <h1 className="mt-1 mb-4 text-2xl font-semibold tracking-tight md:text-3xl">
            {post.title}
          </h1>
          <p className="text-sm text-muted-foreground">{post.excerpt}</p>

          {/* Evolução 045 — identidade editorial neutra da marca (Avatar 008):
              fallback tipográfico + rótulo institucional visível. Sem
              AvatarImage com src inventado, sem alegação de autor pessoal,
              sem rel="author"/itemProp/Schema.org (sem contrato na fonte). */}
          <div
            role="group"
            aria-label="Publicação Svitordev UI Lab"
            className="mt-6 flex items-center gap-3"
          >
            <Avatar className="size-8">
              <AvatarFallback>SL</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">Svitordev UI Lab</span>
          </div>
        </header>
      </article>

      {/* Evolução 045 — post relacionados: seção única adicional, derivada da
          fonte existente. Com 2 posts na fonte → exatamente 1 relacionado;
          escala naturalmente se a fonte crescer. */}
      {relatedPosts.length > 0 && (
        <section aria-labelledby="related-posts" className="mt-12">
          <h2
            id="related-posts"
            className="mb-4 text-lg font-semibold tracking-tight"
          >
            Posts relacionados
          </h2>
          <div className="space-y-4">
            {relatedPosts.map((related) => (
              <article
                key={related.slug}
                className="rounded-xl border bg-background p-4 shadow-sm"
              >
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {formatDateOnly(related.date)}
                </p>
                <h3 className="mt-1 text-base font-semibold">
                  <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {related.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
```

## Critérios fechados da T1 — verificação item a item (v2)

| Critério (T1) | Implementação | Status |
|---|---|---|
| 1. Breadcrumbs Home → Blog → BreadcrumbPage(título) | `Breadcrumb > BreadcrumbList > BreadcrumbItem` × 3 com `BreadcrumbLink asChild + Link` (`/`, `/blog`) e `BreadcrumbPage` (título, `aria-current="page"` do primitive); `BreadcrumbSeparator` entre itens | ✅ |
| 2. Semântica article/header/time; h1 único preservado | `<article><header>` envolvendo todo o conteúdo; `<time dateTime={post.date}>` (atributo DATE-ONLY bruto, texto via `formatDateOnly`); `h1` único com as mesmas classes/txt originais (teste baseline depende dele) | ✅ |
| 3. Excerpt renderizado UMA única vez; sem seção de conteúdo | `post.excerpt` aparece 1× no `<header>`; nenhuma seção de conteúdo (fonte sem `body`); única seção adicional = "Posts relacionados" | ✅ |
| 4. Avatar identidade editorial neutra (fallback "SL" + rótulo "Svitordev UI Lab"; sem author/schema) | `Avatar className="size-8" > AvatarFallback "SL"` + `<span>Svitordev UI Lab</span>`; container `role="group" aria-label="Publicação Svitordev UI Lab"` (correção QLT-001: role explícito torna o aria-label válido); sem `AvatarImage`, sem `rel="author"`, sem `itemProp`, sem Schema.org | ✅ |
| 5. Post relacionados da fonte existente; sem paginação/mínimo artificial | `posts.filter((p) => p.slug !== post.slug)`; seção `aria-labelledby="related-posts"` com `h2`; cards `article > h3 > Link` reais; com 2 posts → 1 relacionado; sem paginação | ✅ |
| 6. Proibidos: paginação, author/schema, loading.tsx, componentes novos, deps novas, lib/blog.ts e blog/page.tsx intactos | Nenhum desses foi tocado — `git diff --name-only -- app components lib tests docs memory-bank QUALITY-REVIEW.md` lista SOMENTE `app/(site)/blog/[slug]/page.tsx` | ✅ |
| 7. Metadata inalterada | `generateMetadata` idêntico ao original (diff mostra zero alterações nessa região) | ✅ |

## Gates reexecutados após a correção (saídas literais)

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

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 1894.7ms
 ✓ Finished TypeScript in 3.1s
 ✓ Collecting page data using 15 workers  ..
 ✓ Collecting page data using 15 workers in 694.2ms
 ✓ Generating static pages using 15 workers (28/28) in 753.3ms
 ✓ Finalizing page optimization in 14.0ms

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

### `npm run test:e2e` → exit 0 (132 passed, 6 skipped — baseline idêntico ao pós-044)

Saída literal (resumo final + testes de blog — os 3 baseline passam sem alteração):

```
Running 138 tests using 2 workers

  ✓    3 …e] › tests\smoke.spec.ts:12:5 › blog lista os posts existentes (604ms)
  ✓    4 …p] › tests\smoke.spec.ts:12:5 › blog lista os posts existentes (600ms)
  ✓    5 …e] › tests\smoke.spec.ts:24:5 › blog exibe post de slug valido (990ms)
  ✓    6 …p] › tests\smoke.spec.ts:24:5 › blog exibe post de slug valido (987ms)
  ✓    7 …ts\smoke.spec.ts:32:5 › blog retorna 404 para slug inexistente (332ms)
  ✓    8 …ts\smoke.spec.ts:32:5 › blog retorna 404 para slug inexistente (333ms)
  ...
  ✓  138 …es, gallery, testimonials, faq, cta e footer na ordem aprovada (847ms)
  6 skipped
  132 passed (46.7s)
E2E_EXIT=0
```

**Baseline preservado:** 138 execuções (69 testes × 2 projects) = 132 passed + 6 skipped (viewport-conditional header tests — mesmo baseline do pós-044). Os 3 testes de blog baseline passam sem qualquer alteração no arquivo de teste (a T4 adicionará cobertura nova).

## Preflight git completo e literal (v2)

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
 D .goal/evidence/T3-integration.md
 D .goal/evidence/T4-tests.md
 D .goal/evidence/T5-docs.md
 M .goal/plan.json
 M .goal/reviews/T1-attempt-2.json
 M .goal/reviews/T1-attempt-3.json
 M .goal/reviews/T2-attempt-1.json
 D .goal/reviews/T2-attempt-2.json
 D .goal/reviews/T2-attempt-3-reapplied.json
 D .goal/reviews/T2-attempt-3.json
 D .goal/reviews/T3-attempt-1.json
 D .goal/reviews/T3-attempt-2.json
 D .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T5-attempt-1.json
 M .goal/state.json
 M app/(site)/blog/[slug]/page.tsx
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
?? .goal/evidence/T2-impl.md (este pack — reescrito nesta v2)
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
```

Comando: `git diff --cached --name-status`

```
(vazio — nada staged)
```

Comando: `git diff --check` → saída vazia, `DIFFCHECK_EXIT=0`.

Comando: `git diff --name-only -- app components lib tests docs memory-bank QUALITY-REVIEW.md`

```
app/(site)/blog/[slug]/page.tsx
```

**Comprovação de escopo:** o único arquivo de produto alterado é `app/(site)/blog/[slug]/page.tsx` — exatamente o path fechado na T1. Nenhum outro arquivo de `app/`, `components/`, `lib/`, `tests/`, `docs/`, `memory-bank/` ou `QUALITY-REVIEW.md` foi tocado.

## Limitações

- O Inspector roda em plan mode (somente leitura). Todo o material está embutido acima (diff integral v2, arquivo completo, gates literais reexecutados, preflight completo).
- Nenhum anexo binário nesta tarefa.
- `.goal/**` são artefatos de orquestração, não produto.
- A cobertura de teste específica do article layout (breadcrumbs, time, Avatar, relacionados) é adicionada na T4 (task dedicada de testes do plano) — os 3 testes baseline de blog já passam sem alteração.
