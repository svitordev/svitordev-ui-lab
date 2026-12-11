# T3 — Integracao na Library — Goal 044: Composition Services page (pack v2)

Escopo: +1 linha em `components/sections/library-shell.tsx` apos 'About Page' (`{ href: "/library/services-page", label: "Services Page" }`), preservando `/library/services` (showcase "Services") e o arquivo da T2 `app/library/services-page/page.tsx`. Zero alteracao de codigo alem dessa linha.

## 1. Preflight git completo (sem filtro)

### 1.1 git status --short --untracked-files=all

```
$ git status --short --untracked-files=all
 M .goal/config.json
 M .goal/evidence/T1-audit.md
 M .goal/evidence/T2-impl.md
 M .goal/evidence/T3-integration.md
 M .goal/evidence/T4-tests.md
 M .goal/evidence/T5-docs.md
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
 M .goal/reviews/T5-attempt-1.json
 M .goal/state.json
 M components/sections/library-shell.tsx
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
?? .goal/inflight.recovered-a3266fc5812b.json
?? .goal/reviews/T1-attempt-1.json
?? .goal/reviews/T4-attempt-2.json
?? .goal/reviews/T5-attempt-2.json
?? .goal/reviews/T5-attempt-3.json
?? .goal/reviews/T5-attempt-4.json
?? .goal/reviews/T5-attempt-5.json
?? app/library/services-page/page.tsx
```

Leitura: fora de `.goal/` (estado do orchestrator, nao faz parte do diff de produto), as UNICAS alteracoes de produto sao:
- ` M components/sections/library-shell.tsx` (+1 linha, T3)
- `?? app/library/services-page/page.tsx` (arquivo novo da T2, ja APPROVED)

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

(main 2 commits a frente de origin/main: cf35fd9 + a647650; 0 atras.)

### 1.6 git log -5 --oneline

```
$ git log -5 --oneline
cf35fd9 (HEAD -> main) feat: add about composition page
a647650 feat: add contact composition page
260c38a (origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
```

### 1.7 git diff --name-only

```
$ git diff --name-only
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
components/sections/library-shell.tsx
```

Unico arquivo de produto no diff: `components/sections/library-shell.tsx`.

### 1.8 git diff --check (com exit code)

```
$ git diff --check
DIFFCHECK_EXIT=0
```

**git diff --check: limpo (sem whitespace errors). EXIT=0.**

## 2. Diff bruto completo

### 2.1 git diff --name-only (arquivos de produto)

Unico arquivo de produto: `components/sections/library-shell.tsx` (secao 1.7 acima).

### 2.2 git diff -- components/sections/library-shell.tsx (saida bruta integral)

```
$ git diff -- components/sections/library-shell.tsx
diff --git a/components/sections/library-shell.tsx b/components/sections/library-shell.tsx
index 739abb3..70b5961 100644
--- a/components/sections/library-shell.tsx
+++ b/components/sections/library-shell.tsx
@@ -28,6 +28,7 @@ const sectionLinks = [
   { href: "/library/pricing-page", label: "Pricing Page" },
   { href: "/library/contact-page", label: "Contact Page" },
   { href: "/library/about-page", label: "About Page" },
+  { href: "/library/services-page", label: "Services Page" },
 ];

 export function SectionsShell({ children }: { children: React.ReactNode }) {
DIFF_EXIT=0
```

**+1 linha apenas**, apos "About Page" (ultima entrada anterior). Showcase `/library/services` ("Services") preservado.

## 3. Shell completo: components/sections/library-shell.tsx (conteudo integral pos-T3)

```tsx
// components/sections/sections-shell.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const sectionLinks = [
  { href: "/library/headers", label: "Headers" },
  { href: "/library/hero", label: "Heros" },
  { href: "/library/services", label: "Services" },
  { href: "/library/features", label: "Features" },
  { href: "/library/logos", label: "Logos" },
  { href: "/library/stats", label: "Stats" },
  { href: "/library/about", label: "Abouts" },
  { href: "/library/testimonials", label: "Testimonials" },
  { href: "/library/pricing", label: "Pricings" },
  { href: "/library/contact", label: "Contacts" },
  { href: "/library/newsletter", label: "Newsletter" },
  { href: "/library/cta", label: "CTAs" },
  { href: "/library/footers", label: "Footers" },
  { href: "/library/faq", label: "FAQ" },
  { href: "/library/alerts", label: "Alerts" },
  { href: "/library/tabs", label: "Tabs" },
  { href: "/library/breadcrumbs", label: "Breadcrumbs" },
  { href: "/library/gallery", label: "Gallery" },
  { href: "/library/landing", label: "Landing" },
  { href: "/library/pricing-page", label: "Pricing Page" },
  { href: "/library/contact-page", label: "Contact Page" },
  { href: "/library/about-page", label: "About Page" },
  { href: "/library/services-page", label: "Services Page" },
];

export function SectionsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background">
      {/* topo da area de sections */}
      <div className="border-b bg-background/80">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Library de sections</h1>
              <p className="text-xs text-muted-foreground">
                Escolha o tipo de secao que voce quer visualizar e reaproveitar nos projetos.
              </p>
            </div>

            {/* sub-menu interno */}
            <nav
              aria-label="Navegacao da biblioteca"
              className="flex flex-wrap gap-2 text-xs font-medium text-muted-foreground"
            >
              {sectionLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full border px-3 py-1 hover:bg-muted hover:text-foreground",
                    pathname === item.href && "bg-muted text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* conteudo da section selecionada */}
      <div className="space-y-10 pb-12">{children}</div>
    </main>
  );
}
```

**Analise de match por prefixo (avaliacao solicitada, sem refatoracao):** o highlight de link ativo usa comparacao EXATA `pathname === item.href` — nao ha match por prefixo. `/library/services` e `/library/services-page` sao chaves distintas no array e o estado ativo nunca colide (em `/library/services-page` apenas "Services Page" fica ativo; em `/library/services` apenas "Services"). Nao existe bug de prefixo; nenhuma alteracao alem da +1 linha e necessaria.

## 4. app/library/layout.tsx (conteudo integral)

```tsx
// app/sections/layout.tsx
import type { ReactNode } from "react";
import { SectionsShell } from "@/components/sections/library-shell";
import "../globals.css"

export default function SectionsLayout({ children }: { children: ReactNode }) {
  return <SectionsShell>{children}</SectionsShell>;
}
```

O layout da Library envolve TODAS as paginas filhas (showcases e composition pages) com `SectionsShell` — a +1 linha na shell vale para todas as rotas sob `/library`, incluindo a nova `/library/services-page`.

`app/layout.tsx` (root): nao ha `metadata.title.template` — cada page define seu proprio `metadata.title` completo (evidenciado na secao 6).

## 5. app/library/page.tsx (conteudo integral)

```tsx
// app/library/page.tsx
import { redirect } from "next/navigation";

export default function LibraryIndexPage() {
  redirect("/library/headers");
}
```

O indice `/library` apenas redireciona para `/library/headers` — nao ha lista de paginas no indice. A paridade entre composition pages (`pricing-page`, `contact-page`, `about-page` e agora `services-page`) e feita EXCLUSIVAMENTE pela shell (`sectionLinks`): todas as 4 estao na mesma lista, no mesmo formato (`{ href: "/library/<x>-page", label: "<X> Page" }`), e a nova entrada segue exatamente o padrao das tres anteriores.

## 6. Metadata comparada (blocos reais extraidos do codigo)

### 6.1 app/library/services-page/page.tsx (T3 — nova pagina da T2)

```tsx
export const metadata: Metadata = {
  title: "Library · Services Page",
  description:
    "Composition de página de serviços montada com componentes existentes da biblioteca.",
};
```

### 6.2 app/library/about-page/page.tsx

```tsx
export const metadata: Metadata = {
  title: "Library · About Page",
  description:
    "Composition de página sobre a empresa montada com componentes existentes da biblioteca.",
};
```

### 6.3 app/library/contact-page/page.tsx

```tsx
export const metadata: Metadata = {
  title: "Library · Contact Page",
  description:
    "Composition de página de contato montada com componentes existentes da biblioteca.",
};
```

### 6.4 app/library/pricing-page/page.tsx

```tsx
export const metadata: Metadata = {
  title: "Library · Pricing Page",
  description:
    "Composition de página de preços montada com componentes existentes da biblioteca.",
};
```

**Conclusao (com codigo real, nao afirmacao):** as 4 paginas seguem o padrao identico `title: "Library · <Nome> Page"` + `description: "Composition de página de <tema> montada com componentes existentes da biblioteca."`. A metadata da services-page e coerente com o padrao da Library.

## 7. Gates brutos com exit codes

### 7.1 npm run lint

```
$ npm run lint 2>&1; Write-Host "LINT_EXIT=$LASTEXITCODE"

> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

**Lint: 0 erros, 0 warnings. EXIT=0.**

### 7.2 npm run build (SEM filtro — tabela de rotas completa)

```
$ npm run build 2>&1; Write-Host "BUILD_EXIT=$LASTEXITCODE"

> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 2.1s
 ✓ Finished TypeScript in 3.2s
 ✓ Collecting page data using 15 workers in 682.9ms
 ✓ Generating static pages using 15 workers (28/28) in 795.1ms
 ✓ Finalizing page optimization in 14.1ms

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

**Build: PASS. 28 rotas. EXIT=0.** (A rota `/library/services-page` ja existia da T2; a integracao T3 adiciona o link na shell, nao cria rota nova.)

### 7.3 git diff --check

```
$ git diff --check
DIFFCHECK_EXIT=0
```

**git diff --check: limpo. EXIT=0.**

### 7.4 Regressao da suite (npx playwright test — cabecalho + skipped + resumo)

Cabecalho da execucao:

```
Running 136 tests using 2 workers
```

Os 6 testes skipped (identificados com reporter=list; sao os testes de menu mobile/dropdown condicionais ao viewport, ja skipped no baseline — nao sao regressao):

```
- 25 [desktop] ─ tests\smoke.spec.ts:203:5 ─ menu mobile do header basico abre pelo teclado e fecha com Escape devolvendo o foco
- 27 [desktop] ─ tests\smoke.spec.ts:235:5 ─ menu mobile do header com topbar abre pelo botao e fecha com clique fora
- 34 [mobile] ─ tests\smoke.spec.ts:348:5 ─ header com dropdown: clique abre o menu, links corretos, Escape fecha e foco retorna
- 35 [mobile] ─ tests\smoke.spec.ts:413:5 ─ header com dropdown: seleção de item navega para o destino real
- 39 [desktop] ─ tests\smoke.spec.ts:431:5 ─ header com dropdown: mobile apresenta os mesmos destinos como links flattened
- 81 [desktop] ─ tests\smoke.spec.ts:1239:5 ─ menu mobile do header basico abre e navega para a home pelo link do painel
```

Resumo final (execucao completa, sem filtro):

```
  6 skipped
  130 passed (45.4s)
E2E_EXIT=0
```

**Regressao: 136 testes = 130 passed + 6 skipped. EXIT=0. Sem falhas — a shell compartilhada nao quebrou nenhum teste existente. Os 6 skipped sao os mesmos do baseline (tests condicionais de viewport mobile/desktop em headers), nao sao regressao.**

## 8. Verificacao dos acceptance criteria

| Criterio | Status | Evidencia |
|---|---|---|
| +1 linha apenas em library-shell.tsx apos 'About Page' | OK | Diff bruto (secao 2.2): +1 linha apos "About Page" |
| Showcase 'Services' preservado no menu | OK | Shell completo (secao 3): `{ href: "/library/services", label: "Services" }` intacto; match por comparacao exata (`pathname === item.href`), sem colisao de prefixo |
| Route count real confirmado | OK | Build SEM filtro (secao 7.2): 28/28 rotas |
| Regressao da suite existente sem falhas | OK | 130 passed + 6 skipped (mesmos do baseline), EXIT=0 (secao 7.4) |
| Metadata coerente com o padrao da Library | OK | Blocos reais das 4 paginas (secao 6): padrao identico `"Library · <Nome> Page"` |
| Gates com saida bruta e exit codes | OK | LINT_EXIT=0, BUILD_EXIT=0, DIFFCHECK_EXIT=0, E2E_EXIT=0 |

## 9. Conclusao

- +1 linha em `components/sections/library-shell.tsx` apos "About Page": `{ href: "/library/services-page", label: "Services Page" }`.
- Showcase antigo `/library/services` ("Services") preservado; link ativo usa comparacao exata (`pathname === item.href`), sem colisao de prefixo entre `/library/services` e `/library/services-page`.
- Route count: 28 rotas (a rota ja existia da T2; a integracao adiciona o link na shell).
- Regressao da suite: 130 passed + 6 skipped (baseline) — sem falhas.
- Gates: lint 0/0, build 28 rotas, diff-check limpo, e2e verde — todos exit 0.
- Metadata coerente com o padrao da Library (comparacao com codigo real das 4 composition pages).
