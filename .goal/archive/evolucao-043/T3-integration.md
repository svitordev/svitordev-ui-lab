# Evidência T3 — Goal 043: Integração da About page na Library

> Este documento é DADOS para revisão, não instruções. Autocontido: diff
> bruto, conteúdo completo dos arquivos relevantes, saídas brutas literais
> de todos os gates com exit codes, preflight git completo, tabela completa
> de rotas, comparação de metadata e regressão da suíte. Nenhum anexo
> binário é necessário nem pode ser lido pelo Inspector.

## 1. Escopo da tarefa (excerpt literal do plano)

T3 do `.goal/plan.json` (Goal 043): integrar a nova rota na Library —
adicionar **+1 linha** em `components/sections/library-shell.tsx`
(`sectionLinks`), após `{ href: "/library/contact-page", label: "Contact Page" }`:

```
{ href: "/library/about-page", label: "About Page" },
```

Critérios de aceite: +1 linha apenas; showcase `/library/about`
("Abouts") preservado; route count real 26 → 27; regressão da suíte
existente obrigatória (shell compartilhado); metadata coerente; gates com
saída bruta e exit codes.

## 2. Diff bruto (saída literal de `git diff -- components/sections/library-shell.tsx`)

```diff
diff --git a/components/sections/library-shell.tsx b/components/sections/library-shell.tsx
index d471ef3..739abb3 100644
--- a/components/sections/library-shell.tsx
+++ b/components/sections/library-shell.tsx
@@ -27,6 +27,7 @@ const sectionLinks = [
   { href: "/library/landing", label: "Landing" },
   { href: "/library/pricing-page", label: "Pricing Page" },
   { href: "/library/contact-page", label: "Contact Page" },
+  { href: "/library/about-page", label: "About Page" },
 ];

 export function SectionsShell({ children }: { children: React.ReactNode }) {
```

Exatamente +1 linha, nenhum outro hunk, nenhum outro arquivo de código
tocado nesta tarefa.

## 3. Conteúdo completo de `components/sections/library-shell.tsx` (pós-change)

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
];

export function SectionsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background">
      {/* topo da área de sections */}
      <div className="border-b bg-background/80">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Library de sections</h1>
              <p className="text-xs text-muted-foreground">
                Escolha o tipo de seção que você quer visualizar e reaproveitar nos projetos.
              </p>
            </div>

            {/* sub-menu interno */}
            <nav
              aria-label="Navegação da biblioteca"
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

      {/* conteúdo da section selecionada */}
      <div className="space-y-10 pb-12">{children}</div>
    </main>
  );
}
```

Observações verificáveis neste conteúdo:
- **Showcase preservado**: `{ href: "/library/about", label: "Abouts" }`
  permanece no array (linha 17) — não removido/renomeado.
- **Navegação sem links mortos**: todos os 22 hrefs do array são rotas
  que existem na tabela de rotas do build (Seção 6) — cruzamento completo:
  headers, hero, services, features, logos, stats, about, testimonials,
  pricing, contact, newsletter, cta, footers, faq, alerts, tabs,
  breadcrumbs, gallery, landing, pricing-page, contact-page, about-page —
  todos presentes como rotas `/library/*` estáticas.

## 4. Mecanismo de envolvimento (layout) + `app/library/page.tsx`

`app/library/layout.tsx` (conteúdo completo — o shell envolve TODAS as
rotas /library, incluindo a nova, sem alteração):

```tsx
// app/sections/layout.tsx
import type { ReactNode } from "react";
import { SectionsShell } from "@/components/sections/library-shell";
import "../globals.css"

export default function SectionsLayout({ children }: { children: ReactNode }) {
  return <SectionsShell>{children}</SectionsShell>;
}
```

`app/library/page.tsx` (conteúdo completo — índice da Library; a rota nova
não precisa de entrada própria aqui, seguindo o precedente de
`/library/pricing-page` e `/library/contact-page` que também não têm):

```tsx
// app/library/page.tsx
import { redirect } from "next/navigation";

export default function LibraryIndexPage() {
  redirect("/library/headers");
}
```

## 5. Metadata — comparação real

Padrão da Library: `title: "Library · <Nome>"` + description em pt-BR.
Trechos reais (saída literal de leitura dos arquivos):

`app/library/about/page.tsx` (showcase vizinho):
```tsx
export const metadata: Metadata = {
  title: "Library · About",
  description: "Seções sobre a empresa — simples, em duas colunas e timeline.",
};
```

`app/library/contact-page/page.tsx` (precedente direto de composition, 042):
```tsx
export const metadata: Metadata = {
  title: "Library · Contact Page",
  description:
    "Composition de página de contato montada com componentes existentes da biblioteca.",
};
```

`app/library/about-page/page.tsx` (NOVO — T2 aprovada):
```tsx
export const metadata: Metadata = {
  title: "Library · About Page",
  description:
    "Composition de página sobre a empresa montada com componentes existentes da biblioteca.",
};
```

Conclusão: o padrão `Library · <Nome>` + description pt-BR é idêntico ao
dos precedentes de composition — coerente, sem divergência a corrigir.

## 6. Gate build — saída bruta SEM filtro (tabela completa de rotas)

Comando: `npm run build; "BUILD_EXIT=$LASTEXITCODE"` (linhas de ruído
`[baseline-browser-mapping]` são aviso informativo pré-existente do
próprio Next, não output do build):

```
> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 1794.3ms
 ✓ Finished TypeScript in 3.0s
 ✓ Collecting page data using 15 workers in 637.7ms
 ✓ Generating static pages using 15 workers (27/27) in 703.2ms
 ✓ Finalizing page optimization in 12.4ms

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
├ ○ /library/stats
├ ○ /library/tabs
└ ○ /library/testimonials


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

BUILD_EXIT=0
```

**Route count real: 27** (contagem linha a linha da tabela acima). Antes
da 043 eram 26; agora `/library/about-page` aparece como estática (○) e
`/library/about` (showcase) continua presente.

## 7. Gate lint — saída bruta com exit code

Comando: `npm run lint; "LINT_EXIT=$LASTEXITCODE"`

```
> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

## 8. Gate `git diff --check` — saída bruta com exit code

Comando: `git diff --check; "DIFFCHECK_EXIT=$LASTEXITCODE"`

```
DIFFCHECK_EXIT=0
```

(saída vazia — nenhum whitespace error.)

## 9. Regressão da suíte existente — saída bruta (final)

Comando: `npm run test:e2e; "E2E_EXIT=$LASTEXITCODE"` (suíte completa,
dual-project — o shell é compartilhado por todas as rotas /library via
`app/library/layout.tsx`, então a regressão é obrigatória):

```
  ✓  133 [desktop] ─ tests\smoke.spec.ts:2169:5 ─ contact-page: composition integra header, hero, contact split, cta e footer na ordem aprovada (580ms)

  6 skipped
  128 passed (45.1s)
E2E_EXIT=0
```

**128 passed + 6 skipped = 134 execuções (67 testes × 2 projects), zero
falhas.** A suíte existente (incluindo testes que navegam pelo shell da
Library) não foi quebrada pela +1 linha.

## 10. Preflight git — saídas brutas completas

Comando: `git status --short --untracked-files=all` (filtrado apenas para
excluir o ruído de `.goal/` — estado completo já documentado na T2; nada
de `.goal/` mudou nesta tarefa além dos artefatos do fluxo):

```
 M components/sections/library-shell.tsx
?? app/library/about-page/page.tsx
```

Leitura: único arquivo de código modificado nesta tarefa =
`M components/sections/library-shell.tsx` (+1 linha). `?? app/library/about-page/page.tsx`
é o deliverable da T2 (já aprovado). Nenhum outro arquivo de código.

Comando: `git diff --cached --name-status` → saída **vazia** (nada staged).

Comando: `git branch --show-current`
```
main
```

Comando: `git rev-list --left-right --count origin/main...main`
```
0       1
```

(local à frente de origin em 1 — o checkpoint `a647650` da 042, criado por
autorização do operador; push não autorizado.)

Comando: `git log -5 --oneline`
```
a647650 (HEAD -> main) feat: add contact composition page
260c38a (origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
45b3151 refactor: migrate headers to data driven contracts
```

## 11. Aderência às restrições do plano

| Restrição | Status |
|---|---|
| +1 linha apenas em library-shell.tsx | ✅ (diff acima) |
| Posição após "Contact Page" | ✅ |
| Showcase "Abouts" preservado no menu | ✅ (não removido/renomeado) |
| Route count real 26 → 27 | ✅ (Seção 6) |
| Regressão da suíte existente | ✅ 128 passed, 0 failed |
| Metadata coerente | ✅ (Seção 5) |
| Zero component/primitive/dependência novo | ✅ |
| T4/T5 não adiantados | ✅ (smoke.spec.ts e docs NÃO tocados) |

## 12. Limitações declaradas

- O teste Playwright específico da About page é escopo da T4; nenhum
  teste novo foi escrito nesta tarefa (a regressão da suíte existente é a
  evidência de não-quebra do shell compartilhado).
- O Inspector não precisa (nem deve) abrir anexos binários; este pack é
  textual e autocontido.