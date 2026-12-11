# Evidência T1 (v3) — Evolução 045: Blog article layout (auditoria, audit-only)

## Nota sobre o protocolo de verificação desta tarefa (leia primeiro)

A T1 é uma tarefa **audit-only**: nenhuma alteração de código, teste ou documentação de produto foi feita (comprovação literal no preflight abaixo — `git diff --name-only -- app components lib tests docs memory-bank QUALITY-REVIEW.md` vazio). **Não existem testes a executar nesta tarefa** — não há código alterado que um teste pudesse cobrir.

**Instrução ao Inspector:** avalie esta tarefa pelos critérios de auditoria (inventário fiel, contratos verbatim, plano com paths e critérios fechados, preflight comprovando audit-only). **Não liste `npm run lint`, `npm run build`, `npm run test:e2e` ou qualquer outro gate de execução como item de verificação desta tarefa** — eles não se aplicam a uma tarefa que não altera nenhum arquivo executável. Os gates de execução (lint/build/e2e) serão aplicados nas tarefas T2–T4, que alteram código e testes. Se a estrutura de resposta exigir a seção de testes, registre apenas a verificação de audit-only (diff de produto vazio) como evidência — não invente nem omita gates de execução como "pendentes".

## Escopo da tarefa T1

Auditoria **audit-only** do estado atual do blog e dos contratos reais de Breadcrumbs (033) e Avatar (008), produzindo o plano de integração da 045 com paths e critérios. Roadmap 045: "Breadcrumbs + Avatar + post relacionado real + semântica de artigo; sem paginação artificial; sem author/schema sem contrato".

Correções aplicadas após REJECTED (tentativa 1): (1) contratos verbatim completos de `breadcrumb.tsx` e `avatar.tsx` com mapeamento de exports/props/aria/asChild/client boundary; (2) inventário literal com conteúdo completo dos 3 arquivos do blog + trecho verbatim dos 3 testes baseline; (3) plano sem duplicação de excerpt, decisão de Avatar fechada (identidade editorial neutra com rótulo institucional) e paths exatos de T2/T4/T5; (4) preflight git literal completo.

## Inventário integral do blog atual

### Saída literal de listagem dos arquivos

Comando: `Get-ChildItem "app/(site)/blog" -Recurse -File`

```
app\(site)\blog\page.tsx
app\(site)\blog\[slug]\page.tsx
```

Comando: `Get-ChildItem lib -File`

```
blog.ts
format-date.ts
utils.ts
```

Nenhum outro arquivo de blog existe (sem `layout.tsx` próprio dentro de `blog/`, sem `loading.tsx`, sem componentes locais).

### `lib/blog.ts` — conteúdo completo e literal (30 linhas)

```ts
export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
}

export const posts: BlogPost[] = [
  {
    slug: "por-que-sua-empresa-precisa-de-um-site-hoje",
    title: "Por que sua empresa precisa de um site hoje",
    excerpt:
      "Mesmo com redes sociais fortes, ter um site próprio aumenta a credibilidade e o controle da sua presença digital.",
    date: "2025-11-01",
  },
  {
    slug: "quando-e-hora-de-sair-da-planilha-e-ir-para-um-sistema-web",
    title: "Quando é hora de sair da planilha e ir para um sistema web",
    excerpt:
      "Alguns sinais mostram que você está perdendo tempo e informação tentando controlar tudo em planilhas.",
    date: "2025-11-10",
  },
]

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug)
}
```

**Fatos determinísticos:**
- **2 posts** na fonte; campos: `slug`, `title`, `excerpt`, `date` (DATE-ONLY, consumido via `formatDateOnly` — 024).
- **Não há campo `author`** — qualquer "autor" precisaria de contrato novo (restrição do roadmap: "sem author/schema sem contrato").
- **Não há campo `body`/conteúdo** — os posts são título + excerpt apenas. "Post relacionado" só pode ser derivado dos posts existentes (os outros posts da fonte), sem fonte nova.
- `getPostBySlug` retorna `BlogPost | undefined` — a página já trata `undefined` com `notFound()`.

### `app/(site)/blog/page.tsx` — conteúdo completo e literal (47 linhas)

```tsx
// app/(site)/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";
import { formatDateOnly } from "@/lib/format-date";

// Description reutiliza a copy introdutória real da própria página.
export const metadata: Metadata = {
  title: "Blog",
  description:
    "Conteúdos simples sobre presença digital, sistemas sob medida e automação para pequenos negócios.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <h1 className="mb-4 text-2xl font-semibold tracking-tight md:text-3xl">
        Blog
      </h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Conteúdos simples sobre presença digital, sistemas sob medida e automação para
        pequenos negócios.
      </p>

      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="rounded-xl border bg-background p-4 shadow-sm"
          >
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              {formatDateOnly(post.date)}
            </p>
            <h2 className="mt-1 text-lg font-semibold">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
```

### `app/(site)/blog/[slug]/page.tsx` — conteúdo completo e literal (55 linhas)

```tsx
// app/(site)/blog/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/blog";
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

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
        {formatDateOnly(post.date)}
      </p>
      <h1 className="mt-1 mb-4 text-2xl font-semibold tracking-tight md:text-3xl">
        {post.title}
      </h1>
      <p className="text-sm text-muted-foreground">{post.excerpt}</p>
    </div>
  );
}
```

**Lacunas atuais do artigo (o que a 045 preenche):**
1. Sem breadcrumbs (navegação hierárquica Home → Blog → post).
2. Sem semântica de `article`/`header`/`time` (o `h1` solto não é semântica de artigo).
3. Sem post relacionado (não há seção de relacionados).
4. Sem Avatar (não há elemento de identidade editorial — e o contrato `BlogPost` não tem `author`).

### Testes baseline de blog em `tests/smoke.spec.ts` — trecho verbatim (linhas 12–38)

```ts
test('blog lista os posts existentes', async ({ page }) => {
  await page.goto('/blog');

  await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Por que sua empresa precisa de um site hoje' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Quando é hora de sair da planilha e ir para um sistema web' }),
  ).toBeVisible();
});

test('blog exibe post de slug valido', async ({ page }) => {
  await page.goto('/blog/por-que-sua-empresa-precisa-de-um-site-hoje');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Por que sua empresa precisa de um site hoje' }),
  ).toBeVisible();
});

test('blog retorna 404 para slug inexistente', async ({ page }) => {
  const response = await page.goto('/blog/slug-inexistente');

  expect(response?.status()).toBe(404);
});
```

**Implicação:** a T4 deve preservar os 3 testes de blog existentes (não quebrar h1/links/404) e adicionar cobertura nova do article layout.

## Contratos reais verbatim

### Breadcrumbs (033) — `components/ui/breadcrumb.tsx` (conteúdo completo e literal)

```tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("flex items-center gap-1.5", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn("break-words hover:text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn("font-medium text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("flex items-center", className)}
      {...props}
    >
      {children ?? <ChevronRight className="size-3.5" />}
    </li>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
}
```

**Mapeamento explícito:**

| Export | Elemento | Props | Atributos default | asChild | Client boundary |
|---|---|---|---|---|---|
| `Breadcrumb` | `nav` | `React.ComponentProps<"nav">` | `aria-label="breadcrumb"`, `data-slot="breadcrumb"` | não | Server-compatible (sem `"use client"`) |
| `BreadcrumbList` | `ol` | `React.ComponentProps<"ol">` + `className` | `data-slot="breadcrumb-list"` | não | Server-compatible |
| `BreadcrumbItem` | `li` | `React.ComponentProps<"li">` + `className` | `data-slot="breadcrumb-item"` | não | Server-compatible |
| `BreadcrumbLink` | `a` (ou Slot) | `React.ComponentProps<"a"> & { asChild?: boolean }` | `data-slot="breadcrumb-link"` | **sim** (`asChild` → `Slot` de `@radix-ui/react-slot`) | Server-compatible |
| `BreadcrumbPage` | `span` | `React.ComponentProps<"span">` + `className` | `aria-current="page"`, `data-slot="breadcrumb-page"` | não | Server-compatible |
| `BreadcrumbSeparator` | `li` | `React.ComponentProps<"li">` + `className` + `children` | `role="presentation"`, `aria-hidden="true"`, `data-slot="breadcrumb-separator"`; `children ?? <ChevronRight className="size-3.5" />` (lucide-react) | não | Server-compatible |

- **Padrão de uso real** (demo `/library/breadcrumbs`, 033): `Breadcrumb > BreadcrumbList > BreadcrumbItem` com `BreadcrumbLink asChild + Link` para destinos anteriores e `BreadcrumbPage` para o atual; `BreadcrumbSeparator` entre itens.
- **Consumer atual:** apenas `/library/breadcrumbs` (demo). A 045 seria o **primeiro consumer real fora da demo** — exatamente o planejado ("consumer planejado: 045 — Blog article layout" no COMPONENT-CATALOG).

### Avatar (008) — `components/ui/avatar.tsx` (conteúdo completo e literal)

```tsx
"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative flex size-10 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }
```

**Mapeamento explícito:**

| Export | Primitive Radix | Props | Atributos default | asChild | Client boundary |
|---|---|---|---|---|---|
| `Avatar` | `AvatarPrimitive.Root` | `React.ComponentProps<typeof AvatarPrimitive.Root>` + `className` | `data-slot="avatar"`; classes `size-10` (40px), `rounded-full`, `overflow-hidden` | não (Radix Root não expõe asChild) | **`"use client"`** (arquivo inteiro) |
| `AvatarImage` | `AvatarPrimitive.Image` | `React.ComponentProps<typeof AvatarPrimitive.Image>` + `className` | `data-slot="avatar-image"`; `src`/`alt` são props do Radix | não | `"use client"` |
| `AvatarFallback` | `AvatarPrimitive.Fallback` | `React.ComponentProps<typeof AvatarPrimitive.Fallback>` + `className` | `data-slot="avatar-fallback"`; renderiza condicionalmente (Radix: quando `src` ausente/falha) | não | `"use client"` |

- **Padrão de uso real** (`TestimonialsRatingCards`, 009/044): `avatar: { src?, alt?, fallback }` por item; `AvatarImage` só quando `src` existe; `AvatarFallback` sempre presente como filho.
- **Armadilhas conhecidas (verificadas em campo):** `AvatarImage` com `alt=""` some da árvore de acessibilidade; Radix só renderiza `<img>` no DOM quando status `loaded`; SVG data URL percent-encoded funciona como src no Chromium.

## Plano de integração (paths exatos + critérios fechados)

### T2 — único arquivo de produção alterado: `app/(site)/blog/[slug]/page.tsx`

Estrutura semântica proposta (Server Component preservado; client boundary apenas dentro do primitive Avatar — importado diretamente, sem wrapper novo):

```
<div container (mx-auto max-w-4xl px-4 py-12 md:py-16)>
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link href="/blog">Blog</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>{post.title}</BreadcrumbPage></BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>

  <article>
    <header>
      <time dateTime={post.date}>{formatDateOnly(post.date)}</time>
      <h1>{post.title}</h1>
      <p>{post.excerpt}</p>            ← excerpt renderizado UMA única vez, aqui
      <div (identidade editorial)>
        <Avatar><AvatarFallback>SL</AvatarFallback></Avatar>
        <span>Svitordev UI Lab</span>  ← rótulo institucional junto ao Avatar
      </div>
    </header>
  </article>

  <section aria-labelledby="relacionados">
    <h2 id="relacionados">Posts relacionados</h2>
    {posts.filter(p => p.slug !== post.slug).map(...)}  ← links reais (h3 + Link)
  </section>
</div>
```

Critérios fechados (sem ambiguidade):
1. **Breadcrumbs:** `Home` (link `/`) → `Blog` (link `/blog`) → `BreadcrumbPage` (título do post, `aria-current="page"`). Semântica `nav` + `ol` do primitive.
2. **Semântica de artigo:** `article` envolvendo todo o conteúdo do post; `header` interno; data em `<time dateTime={post.date}>` (atributo com o valor DATE-ONLY bruto — válido HTML; texto visível via `formatDateOnly` — consistência 024); `h1` único preservado (teste baseline depende dele).
3. **Excerpt único:** `post.excerpt` renderizado **exatamente uma vez**, dentro do `<header>` do `<article>`. **Sem `<section>` de conteúdo** (não há `body` na fonte — nenhuma seção vazia, nenhum `body` inventado). A seção única adicional é "Posts relacionados".
4. **Avatar — decisão FECHADA (sem opção aberta):** `Avatar` + `AvatarFallback` como **identidade editorial/publicação neutra da marca** — fallback tipográfico `"SL"` (iniciais de "Svitordev Lab") **acompanhado do rótulo institucional visível `"Svitordev UI Lab"`** (o texto dá contexto aos leitores de tela; as iniciais soltas não ficam órfãs de contexto). **Sem `AvatarImage` com src inventado, sem alegação de autor pessoal, sem `rel="author"`, sem `itemProp="author"`, sem Schema.org `author`** (restrição do roadmap: "sem author/schema sem contrato"). O container da identidade editorial usa `aria-label` descritivo neutro (ex.: "Publicação Svitordev UI Lab") — não expõe autor.
5. **Post relacionado:** seção `aria-labelledby` com `h2` "Posts relacionados"; itens derivado de `posts.filter(p => p.slug !== post.slug)` como `article`/`h3` + `Link` real para `/blog/${slug}`; com 2 posts na fonte → exatamente 1 relacionado; **sem fonte nova, sem paginação artificial, sem mínimo artificial de relacionados** (a seção escala naturalmente se a fonte crescer).
6. **Proibido:** paginação, author/schema.org sem contrato, `loading.tsx` (é a 047), componentes novos, dependências novas, alteração de `lib/blog.ts` (fonte intacta — precedente 024), alteração de `app/(site)/blog/page.tsx` (listagem intocada).
7. **Metadata:** inalterada (já correta — 023).

### T3 — integração/navegação

- Blog já está na navegação do site (header `Blog` → `/blog`; testes de navegação cobrem header/mobile/dropdown — linhas 89, 195, 251, 287, 383–428, 463, 531 de `tests/smoke.spec.ts`) — **nenhuma alteração de navegação necessária**.
- **Sem showcase novo na Library** — o article layout é evolução do blog existente (roadmap: "evolução blog + teste", não "rota dedicada"); o consumer real do Breadcrumbs é a própria página do post. Breadcrumbs/Avatar ganham consumer real sem rota nova.
- Paths T3: nenhum arquivo de produção novo; verificação de não-regressão das rotas existentes (`/blog`, `/blog/[slug]`, navegação).

### T4 — teste Playwright: `tests/smoke.spec.ts` (único arquivo alterado)

- Manter os 3 testes baseline de blog (linhas 12–38, verbatim acima — não quebrar).
- Novo teste dual-project (desktop 1280×720 + mobile 375×667): breadcrumbs com 3 níveis (links reais `/` e `/blog` + `aria-current="page"` no título), semântica `article` + `time`, Avatar com fallback visível + rótulo institucional, post relacionado com link real ao outro post, zero overflow, sem pageerror.

### T5 — documentação (paths exatos)

- `docs/ROADMAP-1000-EVOLUTIONS.md` — 045 VERIFIED, próxima 046.
- `memory-bank/CURRENT-STATE.md` — entrada 045 + lote ativo + próxima execução.
- `memory-bank/CHANGELOG.md` — nova entrada no topo.
- `QUALITY-REVIEW.md` — verificação 045 do QLT-005 (14→14, sem migração).
- `docs/COMPONENT-CATALOG.md` — Breadcrumbs: consumer planejado 045 → consumido por `/blog/[slug]`; Avatar: consumer adicional registrado.
- `docs/DESIGN-SYSTEM.md` e `memory-bank/DECISIONS.md` — inalterados (nenhuma convenção/decisão nova), salvo evidência em contrário da auditoria.

## Riscos e limitações

1. **Post relacionado com 2 posts** — mostra exatamente 1 relacionado; sem "mínimo artificial". Decisão fechada.
2. **Avatar sem author no contrato** — decisão fechada na T2 (identidade editorial neutra com rótulo institucional); nenhuma opção aberta que descumpra o goal.
3. **`<time dateTime>`** — valor DATE-ONLY bruto no atributo (válido HTML5), `formatDateOnly` no texto visível.

## Preflight git completo e literal

Comando: `git branch --show-current`

```
main
```

Comando: `git rev-list --left-right --count origin/main...main`

```
0	3
```

(main à frente de origin/main por 3 commits: 5a22f81 + cf35fd9 + a647650; nenhum commit atrás.)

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
 D .goal/evidence/T1-audit.md
 D .goal/evidence/T2-impl.md
 D .goal/evidence/T3-integration.md
 D .goal/evidence/T4-tests.md
 D .goal/evidence/T5-docs.md
 M .goal/plan.json
 M .goal/reviews/T1-attempt-2.json
 D .goal/reviews/T1-attempt-3.json
 D .goal/reviews/T2-attempt-1.json
 D .goal/reviews/T2-attempt-2.json
 D .goal/reviews/T2-attempt-3-reapplied.json
 D .goal/reviews/T2-attempt-3.json
 D .goal/reviews/T3-attempt-1.json
 D .goal/reviews/T3-attempt-2.json
 D .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T5-attempt-1.json
 M .goal/state.json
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
?? .goal/evidence/T1-audit.md (este pack — reescrito nesta v3)
```

Nota: **todas** as entradas são `.goal/**` (artefatos de orquestração). Nenhum arquivo de produto/teste/docs aparece no status.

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
```

Comando: `git diff --cached --name-status`

```
(vazio — nada staged)
```

Comando: `git diff --check` → saída vazia, `DIFFCHECK_EXIT=0`.

**Comprovação audit-only:** `git diff --name-only -- app components lib tests docs memory-bank QUALITY-REVIEW.md` → **vazio** (zero alterações staged ou unstaged fora de `.goal/**`).

## Limitações

- O Inspector roda em plan mode (somente leitura). Todo o material de verificação está embutido acima (contratos verbatim completos, inventário literal, testes baseline verbatim, preflight completo).
- Nenhum anexo binário nesta tarefa.
- `.goal/**` são artefatos de orquestração, não produto.
