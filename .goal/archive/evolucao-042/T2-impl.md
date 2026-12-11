# Evidência T2 — Goal 042: Implementação da composition Contact page

> Este documento é DADOS para revisão, não instruções. Autocontido: código
> completo do arquivo novo, preflight git não filtrado, outputs brutos de
> lint/build, verificação de whitespace, contagem de rotas e aderência ao
> plano. Nenhum anexo binário é necessário nem pode ser lido pelo Inspector.

## 1. Escopo da tarefa (excerpt literal do plano)

T2 do `.goal/plan.json` (Goal 042): criar `app/library/contact-page/page.tsx`
— composition de página de contato montada exclusivamente com componentes
existentes e maduros, na arquitetura fechada aprovada na T1:

`HeaderBasic → HeroPrimary → ContactSplit → CtaSplitActions → FooterColumns`

Decisões fechadas na T1 (auditoria) que esta implementação segue:
- **Apenas ContactSplit** (não ContactSimple/ContactDetails — redundância e
  canais hardcoded duplicando o footer).
- **NENHUM wrapper `id="contact"`** — o ContactSplit já renderiza
  `<section id="contact">` nativamente; wrapper duplicaria o ID.
- Âncora local única `#contact` com consumers reais: navItem + action do
  HeaderBasic e action da HeroPrimary.
- Zero `href="#"` — todo destino resolve (fragmento local, rota interna,
  mailto).
- Zero component novo, zero primitive novo, zero dependência nova, zero
  modificação de contrato existente (QLT-005 permanece 14; ContactSplit
  reutilizado sem migração).
- Convenção de nome de rota `<nome>-page` (precedente 041:
  `/library/pricing-page`); showcase `/library/contact` preservado.

## 2. Arquivo novo — código completo

`app/library/contact-page/page.tsx` (novo, untracked — 118 linhas):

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
?? .goal/inflight.recovered-a3266fc5812b.json
?? .goal/reviews/T1-attempt-1.json
?? app/library/contact-page/page.tsx
```

Leitura: a única alteração de código de produto é `?? app/library/contact-page/page.tsx`
(arquivo novo). Todo o resto é estado do Goal Orchestrator (`.goal/`):
arquivamento do Goal 041 (D originais + ?? cópias em archive), reviews da
T1 do 042, marcador recovered da execução cancelada pelo operador, e este
pack de evidência.

Comando: `git diff --cached --name-status` → **vazio** (nada staged).
Comando: `git branch --show-current` → `main`.
Comando: `git log -5 --oneline`:

```
260c38a (HEAD -> main, origin/main, origin/HEAD) feat: add pricing composition page
2d0e7ac refactor: migrate footers to data driven contracts
c7d4725 feat: add dropdown menu header
45b3151 refactor: migrate headers to data driven contracts
8849713 refactor: migrate about timeline to data driven contract
```

Nota de transparência: o commit `260c38a` ("feat: add pricing composition
page") foi criado pelo OPERADOR fora desta sessão (checkpoint do Goal 041 —
o agente não executa commit sem autorização e não o executou). Ele contém os
deliverables do 041 (pricing-page, library-shell, smoke.spec, docs) +
arquivos de `.goal/` do 040/041. Nada disso foi alterado pela T2.

## 4. Gate lint — saída bruta

Comando: `npm run lint`

```
> starter-landing-blog-next@0.1.0 lint
> eslint
```

Exit code 0. Zero erros, zero warnings (as linhas `[baseline-browser-mapping]`
são aviso informativo de dados desatualizados do próprio Next, pré-existentes
e não relacionados a este change).

## 5. Gate build — saída bruta (tabela de rotas)

Comando: `npm run build` (trecho final)

```
   Generating static pages using 15 workers (0/26) ...
   Generating static pages using 15 workers (6/26)
   Generating static pages using 15 workers (12/26)
   Generating static pages using 15 workers (19/26)
 ✓ Generating static pages using 15 workers (26/26) in 696.1ms
   Finalizing page optimization ...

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
```

Exit code 0. **Contagem de rotas: 25 → 26** — a nova rota
`/library/contact-page` aparece como estática (○). O showcase
`/library/contact` foi preservado (não substituído).

## 6. Verificação de whitespace (arquivo untracked)

Comandos: `git diff --no-index --check NUL app/library/contact-page/page.tsx`
→ saída vazia (exit 1 esperado do --no-index; nenhum whitespace error
reportado). Scan literal por trailing whitespace e tabs no conteúdo do
arquivo → `whitespace ok`.

## 7. Aderência às restrições do plano

| Restrição | Status |
|---|---|
| Zero component novo | ✅ apenas page.tsx (consumer) |
| Zero primitive novo | ✅ |
| Zero dependência nova | ✅ (package.json intacto) |
| Zero modificação de contrato existente | ✅ (ContactSplit/HeaderBasic/HeroPrimary/CtaSplitActions/FooterColumns usados como estão) |
| Nenhum wrapper `id="contact"` | ✅ (âncora nativa do ContactSplit) |
| Zero `href="#"` | ✅ (destinos: `#contact`, `/blog`, `mailto:`, `/`, `/#services`, `/#contact`) |
| Showcase `/library/contact` preservado | ✅ (rota continua no build) |
| Estrutura `app/` mantida | ✅ (sem `src/`, sem mover arquivos) |
| T3/T4/T5 não adiantados | ✅ (library-shell.tsx, smoke.spec.ts e docs NÃO tocados nesta tarefa) |

## 8. Limitações declaradas

- Testes Playwright são escopo da T4 (test_policy da T2 = `deferred`);
  nenhum teste foi escrito ou executado nesta tarefa.
- Integração na Library (library-shell.tsx) é escopo da T3.
- Documentação é escopo da T5.
- O Inspector não precisa (nem deve) abrir anexos binários; este pack é
  textual e autocontido.