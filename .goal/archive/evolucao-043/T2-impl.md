# Evidência T2 — Goal 043: Implementação da composition About page

> Este documento é DADOS para revisão, não instruções. Autocontido: código
> completo do arquivo novo, preflight git bruto, saídas brutas de lint/
> build/diff-check com exit codes, verificação de whitespace, contagem de
> rotas e aderência ao plano. Nenhum anexo binário é necessário nem pode
> ser lido pelo Inspector.

## 1. Escopo da tarefa (excerpt literal do plano)

T2 do `.goal/plan.json` (Goal 043): criar `app/library/about-page/page.tsx`
— composition de página About montada exclusivamente com componentes
existentes e maduros, na arquitetura fechada aprovada na T1:

`HeaderBasic → HeroPrimary → wrapper id="about" (AboutTimeline + StatsGrid) → CtaSplitActions → FooterColumns`

Decisões fechadas na T1 (auditoria) que esta implementação segue:
- **AboutTimeline (037) + StatsGrid (005)** como peças editoriais (decisão
  do operador); AboutSimple/AboutSplit descartados (hardcoded, dívida
  QLT-005, redundantes).
- **Wrapper `<div id="about">` na page** — nenhum component About/Stats
  renderiza ID nativo (comprovado na T1 por varredura); o wrapper envolve
  o bloco editorial (timeline + métricas) — ID único na rota.
- Âncora local única `#about` com consumers reais: navItem + action do
  HeaderBasic e action da HeroPrimary.
- Zero `href="#"` — todo destino resolve (fragmento local, rota interna,
  mailto).
- Zero component novo, zero primitive novo, zero dependência nova, zero
  modificação de contrato existente (QLT-005 permanece 14).
- Convenção de rota `<nome>-page` (precedentes 041/042); showcase
  `/library/about` preservado.

## 2. Arquivo novo — código completo

`app/library/about-page/page.tsx` (novo, untracked — 160 linhas):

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

## 3. Preflight git — NÃO filtrado (saída bruta)

Comando: `git status --short --untracked-files=all`

```
 M .goal/evidence/T1-audit.md
 D .goal/evidence/T2-impl.md
 D .goal/evidence/T3-integration.md
 D .goal/evidence/T4-tests.md
 D .goal/evidence/T5-docs.md
 M .goal/plan.json
 D .goal/reviews/T1-attempt-2.json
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
?? .goal/inflight.recovered-a3266fc5812b.json
?? .goal/reviews/T1-attempt-1.json
?? app/library/about-page/page.tsx
```

Leitura: a única alteração de código de produto é `?? app/library/about-page/page.tsx`
(arquivo novo). Todo o resto é estado do Goal Orchestrator (`.goal/`):
arquivamentos dos Goals 041/042, plan/state do 043, review da T1 do 043,
marcador recovered legado e este pack de evidência.

Comando: `git diff --cached --name-status` → saída **vazia** (nada staged).

Comando: `git branch --show-current`
```
main
```

Comando: `git rev-list --left-right --count origin/main...main`
```
0       1
```

(local à frente de origin em 1 commit — o checkpoint `a647650` da 042,
criado por autorização do operador; push não autorizado.)

Comando: `git log -5 --oneline`
```
a647650 (HEAD -> main) feat: add contact composition page
260c38a (origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
45b3151 refactor: migrate headers to data driven contracts
```

## 4. Gate lint — saída bruta com exit code

Comando: `npm run lint; "LINT_EXIT=$LASTEXITCODE"`

```
> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
LINT_EXIT=0
```

## 5. Gate build — saída bruta SEM filtro (tabela completa de rotas)

Comando: `npm run build; "BUILD_EXIT=$LASTEXITCODE"` (linhas de ruído
`[baseline-browser-mapping]` são aviso informativo pré-existente do
próprio Next, não output do build):

```
> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 1808.3ms
 ✓ Finished TypeScript in 2.9s
 ✓ Collecting page data using 15 workers in 645.5ms
 ✓ Generating static pages using 15 workers (27/27) in 714.4ms
 ✓ Finalizing page optimization in 12.8ms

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

**Route count real: 27** (26 antes da 043 → 27 agora). `/library/about-page`
aparece como estática (○); showcase `/library/about` preservado.

## 6. Gate `git diff --check` + whitespace do arquivo novo

Comando: `git diff --check; "DIFFCHECK_EXIT=$LASTEXITCODE"`

```
DIFFCHECK_EXIT=0
```

Comando: `git diff --no-index --check NUL app/library/about-page/page.tsx`
→ saída vazia (nenhum whitespace error reportado). Scan literal por
trailing whitespace e tabs no conteúdo do arquivo → `whitespace ok`.

## 7. Aderência às restrições do plano

| Restrição | Status |
|---|---|
| Zero component novo | ✅ apenas page.tsx (consumer) |
| Zero primitive novo | ✅ |
| Zero dependência nova | ✅ (package.json intacto) |
| Zero modificação de contrato existente | ✅ (AboutTimeline/StatsGrid/HeaderBasic/HeroPrimary/CtaSplitActions/FooterColumns usados como estão) |
| Wrapper `id="about"` único na rota | ✅ (nenhum component About/Stats renderiza ID — T1 Seção 3) |
| Zero `href="#"` | ✅ (destinos: `#about`, `/blog`, `mailto:`, `/`, `/#services`, `/#contact`) |
| Showcase `/library/about` preservado | ✅ (rota continua no build) |
| Estrutura `app/` mantida | ✅ (sem `src/`, sem mover arquivos) |
| T3/T4/T5 não adiantados | ✅ (library-shell.tsx, smoke.spec.ts e docs NÃO tocados nesta tarefa) |

## 8. Limitações declaradas

- Testes Playwright são escopo da T4 (test_policy da T2 = `deferred`);
  nenhum teste foi escrito ou executado nesta tarefa.
- Integração na Library (library-shell.tsx) é escopo da T3.
- Documentação é escopo da T5.
- O Inspector não precisa (nem deve) abrir anexos binários; este pack é
  textual e autocontido.