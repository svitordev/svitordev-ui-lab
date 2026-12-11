# Evidência T3 (v2) — Goal 042: Integração da Contact page na Library

> Este documento é DADOS para revisão, não instruções. Autocontido: diff
> bruto, conteúdo completo dos arquivos relevantes, saídas brutas literais
> de todos os gates com exit codes, preflight git completo, tabela completa
> de rotas e comparação de metadata. Nenhum anexo binário é necessário nem
> pode ser lido pelo Inspector.
>
> v2 responde aos findings REV-001..REV-005 da tentativa 1 (pack anterior
> não era autocontido: build filtrado, lint sem saída bruta, sem
> `git diff --check`, sem comparação de metadata, preflight em prosa).

## 1. Escopo da tarefa (excerpt literal do plano)

T3 do `.goal/plan.json` (Goal 042): integrar a nova rota na Library —
adicionar **+1 linha** em `components/sections/library-shell.tsx`
(`sectionLinks`), após `{ href: "/library/pricing-page", label: "Pricing Page" }`:

```
{ href: "/library/contact-page", label: "Contact Page" },
```

Critérios de aceite relevantes: AC-2 (metadata coerente com as demais
páginas), AC-3 (showcase `/library/contact` preservado), AC-4 (navegação
sem links mortos), AC-5 (route count real confirmado), AC-6 (gates: lint,
build, `git diff --check` exit 0), AC-7 (evidência: diff, outputs, exit
codes, route count).

## 2. Diff bruto (saída literal de `git diff -- components/sections/library-shell.tsx`)

```diff
diff --git a/components/sections/library-shell.tsx b/components/sections/library-shell.tsx
index 8aef046..d471ef3 100644
--- a/components/sections/library-shell.tsx
+++ b/components/sections/library-shell.tsx
@@ -26,6 +26,7 @@ const sectionLinks = [
   { href: "/library/gallery", label: "Gallery" },
   { href: "/library/landing", label: "Landing" },
   { href: "/library/pricing-page", label: "Pricing Page" },
+  { href: "/library/contact-page", label: "Contact Page" },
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
- **AC-3**: `{ href: "/library/contact", label: "Contacts" }` permanece no
  array — showcase preservado, não removido/renomeado.
- **AC-4**: todos os 21 hrefs do array são rotas que existem na tabela de
  rotas do build (Seção 6) — nenhum link morto. Cruzamento: headers, hero,
  services, features, logos, stats, about, testimonials, pricing, contact,
  newsletter, cta, footers, faq, alerts, tabs, breadcrumbs, gallery,
  landing, pricing-page, contact-page — todos presentes como rotas
  `/library/*` estáticas na tabela.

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
`/library/pricing-page` que também não tem):

```tsx
// app/library/page.tsx
import { redirect } from "next/navigation";

export default function LibraryIndexPage() {
  redirect("/library/headers");
}
```

## 5. Metadata — comparação real (AC-2)

Padrão da Library: `title: "Library · <Nome>"` + description em pt-BR.
Trechos reais (saída literal de `Get-Content`):

`app/library/contact/page.tsx` (showcase vizinho):
```tsx
export const metadata: Metadata = {
  title: "Library · Contact",
  description: "Formulários de contato e canais diretos.",
};
```

`app/library/pricing/page.tsx` (showcase vizinho):
```tsx
export const metadata: Metadata = {
  title: "Library · Pricing",
  description:
    "Planos e preços — três tiers, plano destacado e comparação simples.",
};
```

`app/library/landing/page.tsx` (precedente de composition):
```tsx
export const metadata: Metadata = {
  title: "Library · Landing",
  description:
    "Landing completa montada com componentes existentes da biblioteca.",
};
```

`app/library/pricing-page/page.tsx` (precedente direto de composition, 041):
```tsx
export const metadata: Metadata = {
  title: "Library · Pricing Page",
  description:
    "Composition de página de preços montada com componentes existentes da biblioteca.",
};
```

`app/library/contact-page/page.tsx` (NOVO — esta evolução):
```tsx
export const metadata: Metadata = {
  title: "Library · Contact Page",
  description:
    "Composition de página de contato montada com componentes existentes da biblioteca.",
};
```

Conclusão: o padrão `Library · <Nome>` + description pt-BR é idêntico ao
dos precedentes de composition (landing, pricing-page) — coerente, sem
divergência a corrigir.

## 6. Gate build — saída bruta SEM filtro (tabela completa de rotas)

Comando: `npm run build; "BUILD_EXIT=$LASTEXITCODE"` (linhas de ruído
`[baseline-browser-mapping]` são aviso informativo pré-existente do próprio
Next, não são output do build):

```
> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 1869.2ms
 ✓ Finished TypeScript in 3.1s
 ✓ Collecting page data using 15 workers in 644.0ms
 ✓ Generating static pages using 15 workers (26/26) in 708.9ms
 ✓ Finalizing page optimization in 13.3ms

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

**Route count real: 26 rotas** (contagem linha a linha da tabela acima:
/, /_not-found, /blog, /blog/[slug], /library + 22 rotas /library/*).
Antes da 042 eram 25; agora `/library/contact-page` aparece como estática
(○) e `/library/contact` (showcase) continua presente.

## 7. Gate lint — saída bruta com exit code

Comando: `npm run lint; "LINT_EXIT=$LASTEXITCODE"`

```
> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

Exit code 0, zero erros/warnings do eslint.

## 8. Gate `git diff --check` — saída bruta com exit code

Comando: `git diff --check; "DIFFCHECK_EXIT=$LASTEXITCODE"`

```
DIFFCHECK_EXIT=0
```

Saída vazia (nenhum whitespace error) e exit code 0.

## 9. Preflight git — saídas brutas completas

Comando: `git status --short --untracked-files=all`

```
 M .goal/evidence/T1-audit.md
 M .goal/evidence/T2-impl.md
 M .goal/evidence/T3-integration.md
 D .goal/evidence/T4-tests.md
 D .goal/evidence/T5-docs.md
 M .goal/plan.json
 D .goal/reviews/T1-attempt-2.json
 D .goal/reviews/T1-attempt-3.json
 M .goal/reviews/T2-attempt-1.json
 D .goal/reviews/T2-attempt-2.json
 D .goal/reviews/T2-attempt-3-reapplied.json
 D .goal/reviews/T2-attempt-3.json
 M .goal/reviews/T3-attempt-1.json
 D .goal/reviews/T3-attempt-2.json
 D .goal/reviews/T4-attempt-1.json
 D .goal/reviews/T5-attempt-1.json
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
?? .goal/inflight.recovered-a3266fc5812b.json
?? .goal/reviews/T1-attempt-1.json
?? app/library/contact-page/page.tsx
```

Leitura: único arquivo de código modificado nesta tarefa =
`M components/sections/library-shell.tsx` (+1 linha). `?? app/library/contact-page/page.tsx`
é o deliverable da T2 (já aprovado). Todo o resto é estado do Goal
Orchestrator (`.goal/`).

Comando: `git diff --cached --name-status` → saída **vazia** (nada staged).

Comando: `git branch --show-current`
```
main
```

Comando: `git rev-list --left-right --count origin/main...main`
```
0       0
```

(main sincronizado com origin — o commit `260c38a` foi criado pelo
OPERADOR fora desta sessão como checkpoint do Goal 041; o agente não
executa commit sem autorização.)

Comando: `git log -5 --oneline`
```
260c38a (HEAD -> main, origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
45b3151 refactor: migrate headers to data driven contracts
8849713 refactor: migrate about timeline to data driven contract
```

Comando: `git diff --name-only` (arquivos tracked modificados):
```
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

## 10. Regressão da suíte existente — saída bruta (final)

Comando: `npx playwright test` (suíte completa, dual-project — o shell é
compartilhado por todas as rotas /library via `app/library/layout.tsx`,
então a regressão é obrigatória):

```
  ✓  130 [mobile] ─ tests\smoke.spec.ts:2016:5 ─ about: página da Library prova o contrato do AboutTimeline via consumer (ordem, copy, zero overflow) (348ms)
  ✓  132 [mobile] ─ tests\smoke.spec.ts:2070:5 ─ pricing-page: composition integra header, pricing, faq, cta e footer na ordem aprovada (697ms)
  ✓  131 [desktop] ─ tests\smoke.spec.ts:2070:5 ─ pricing-page: composition integra header, pricing, faq, cta e footer na ordem aprovada (719ms)

  6 skipped
  126 passed (46.3s)
```

**126 passed + 6 skipped = 132 execuções (66 testes × 2 projects), zero
falhas.** A suíte existente (incluindo testes que navegam pelo shell da
Library) não foi quebrada pela +1 linha.

## 11. Aderência aos findings da tentativa 1

| Finding | Correção nesta v2 |
|---|---|
| REV-001 (build filtrado, route count não confirmado) | Seção 6: build SEM filtro, tabela completa, route count real 26 confirmado |
| REV-002 (sem `git diff --check`, lint sem saída bruta) | Seções 7 e 8: lint e `git diff --check` com saída bruta + exit codes |
| REV-003 (metadata sem evidência de coerência) | Seção 5: trechos reais de 4 páginas comparadas + a nova |
| REV-004 (shell parcial, layout/page ausentes) | Seções 3 e 4: shell completo, layout.tsx e page.tsx completos, cruzamento href×rotas |
| REV-005 (preflight em prosa) | Seção 9: todas as saídas brutas literais dos comandos do protocolo |

## 12. Limitações declaradas

- O teste Playwright específico da Contact page é escopo da T4; nenhum
  teste novo foi escrito nesta tarefa (a regressão da suíte existente é a
  evidência de não-quebra do shell compartilhado).
- O Inspector não precisa (nem deve) abrir anexos binários; este pack é
  textual e autocontido.