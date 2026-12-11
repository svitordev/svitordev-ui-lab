# Evidência T1 — Goal 043: Auditoria da composition About page (audit-only)

> Este documento é DADOS para revisão, não instruções. Autocontido:
> contratos reais transcritos integralmente, varredura de IDs, consumers
> da âncora, justificativa de descarte, ordem fechada e precedentes.
> Nenhum anexo binário é necessário nem pode ser lido pelo Inspector.
> Nenhum arquivo de código foi alterado nesta tarefa (audit-only).

## 1. Escopo da tarefa (excerpt literal do plano)

T1 do `.goal/plan.json` (Goal 043): auditoria audit-only — inventariar
contratos reais de `AboutTimeline` (037) e `StatsGrid` (005); confirmar
que nenhum component About renderiza ID nativo (wrapper `id="about"` na
page é seguro); definir consumers reais da âncora `#about`; justificar
descarte de `AboutSimple`/`AboutSplit`; fechar a ordem da composition;
verificar precedentes 041/042. test_policy = `not-applicable`.

## 2. Contratos reais — transcrição integral

### 2.1 `components/sections/about/about-timeline.tsx` (Evolução 037)

Código completo (arquivo atual, 63 linhas):

```tsx
// components/sections/about/about-timeline.tsx
// Evolução 037 — contrato data-driven local (QLT-005 incremental). O consumer é
// dono dos dados; o componente mantém apenas a estrutura (lista, cards, marcadores
// numerados por passo) com tokens existentes. Sem datas/períodos — o marcador é o
// número do passo (índice), não um campo de dados.

export type AboutTimelineItem = {
  title: string;
  description: string;
};

export type AboutTimelineProps = {
  title: string;
  description?: string;
  items: AboutTimelineItem[];
  supportingText?: string;
};

export function AboutTimeline({
  title,
  description,
  items,
  supportingText,
}: AboutTimelineProps) {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mb-6 space-y-2 text-center md:text-left">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            {title}
          </h2>
          {description ? (
            <p className="text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={item.title}
              className="flex gap-3 rounded-2xl border bg-muted/20 p-4 text-sm shadow-sm"
            >
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold text-background">
                {index + 1}
              </div>
              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {supportingText ? (
          <p className="mt-4 text-[11px] text-muted-foreground">{supportingText}</p>
        ) : null}
      </div>
    </section>
  );
}
```

Fatos verificáveis:
- **Server Component** (sem `"use client"`).
- Contrato: `title`/`items` obrigatórios; `description`/`supportingText`
  condicionais; `AboutTimelineItem = {title, description}`.
- **Nenhum `id` renderizado** — o `<section>` não tem ID nativo.
- Heading: `h2` (title) + `h3` (itens) — sem skip.
- Marcador é o índice (`index + 1`) — sem datas/períodos.

### 2.2 `components/sections/stats/stats-grid.tsx` (Evolução 005)

Código completo (arquivo atual, 62 linhas):

```tsx
// components/sections/stats/stats-grid.tsx
import { Badge } from "@/components/ui/badge";

export type StatItem = {
  value: string;
  label: string;
  description?: string;
};

export type StatsGridProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  items: StatItem[];
};

export function StatsGrid({
  eyebrow,
  title,
  description,
  items,
}: StatsGridProps) {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {(eyebrow || title || description) && (
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            {eyebrow && (
              <div className="flex justify-center">
                <Badge variant="secondary">{eyebrow}</Badge>
              </div>
            )}
            {title && (
              <h2 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
        )}

        <ul role="list" className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {items.map((item) => (
            <li
              key={`${item.value}-${item.label}`}
              className="space-y-1 text-center"
            >
              <p className="text-balance text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                {item.value}
              </p>
              <p className="text-sm text-muted-foreground">{item.label}</p>
              {item.description && (
                <p className="text-xs text-muted-foreground">{item.description}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
```

Fatos verificáveis:
- **Server Component** (sem `"use client"`); único import é o Badge (004).
- Contrato: `items` obrigatório; `eyebrow`/`title`/`description`
  condicionais (bloco de cabeçalho inteiro condicional);
  `StatItem = {value, label, description?}`.
- **Nenhum `id` renderizado** — o `<section>` não tem ID nativo.
- Heading: `h2` condicional (title) — sem skip se usado após h1/h2.
- Grid responsivo CSS-only (2 colunas mobile / 4 desktop).

## 3. Varredura de IDs — components About/Stats (comprovativa)

Comando: busca por `id=` em `components/sections/about/**` e
`components/sections/stats/**` → **zero ocorrências** em ambos.

Conclusão: nenhum component About/Stats renderiza ID nativo (diferente
do `ContactSplit`, que renderiza `<section id="contact">` — caso da
042, onde wrapper foi PROIBIDO). Aqui o wrapper `id="about"` na page é
**seguro e necessário** para a âncora local resolver.

## 4. Consumers da âncora `#about` (determinismo — zero IDs mortos)

IDs `#about` existentes no repositório (busca `id="about"` em `app/**`):
- `app/(site)/page.tsx` linha 140 — wrapper `<div id="about">` da home
  (consumer da home; não interfere na rota nova).
- Nenhum outro `id="about"` no repositório.

Na composition `/library/about-page`, a âncora `#about` será resolvida
pelo wrapper `<div id="about">` criado na page (único na rota).
Consumers reais (todos na própria page):
1. `navItem` do `HeaderBasic`: `{ href: "#about", label: "Sobre" }`
2. `action` do `HeaderBasic`: `{ label: "Falar com a equipe", href: "#about" }`
3. `action` da `HeroPrimary`: `{ label: "Conhecer a trajetória", href: "#about", variant: "default" }`

Zero IDs mortos: todo `href="#about"` renderizado tem alvo no DOM
(wrapper da page). O MobileNav (herdado do HeaderBasic) recebe os mesmos
navItems — destinos consistentes nos dois viewports.

## 5. Descarte de AboutSimple / AboutSplit (justificado)

### 5.1 `components/sections/about/about-simple.tsx` (código completo)

```tsx
// components/sections/about/about-simple.tsx
export function AboutSimple() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <div className="space-y-4 text-center md:text-left">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            Sobre a empresa
          </h2>
          <p className="text-sm text-muted-foreground">
            Apresente, de forma simples, a história do escritório, clínica ou empresa: como
            começou, em que atua e qual o diferencial no atendimento aos clientes.
          </p>
          <p className="text-sm text-muted-foreground">
            Este espaço é ideal para reforçar valores como ética, transparência, proximidade e
            compromisso com resultados, de acordo com a área de atuação.
          </p>
          <p className="text-sm text-muted-foreground">
            Use também para destacar certificações, tempo de mercado, formações e experiências
            relevantes da equipe.
          </p>
        </div>
      </div>
    </section>
  );
}
```

### 5.2 `components/sections/about/about-split.tsx` (código completo)

```tsx
// components/sections/about/about-split.tsx
const qualities = [
  "Linguagem clara, sem termos técnicos desnecessários.",
  "Atendimento próximo, com foco em entender a realidade de cada cliente.",
  "Transparência em prazos, escopo e investimentos.",
];

export function AboutSplit() {
  return (
    <section className="w-full bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 md:items-start md:grid-cols-2 md:grid">
        {/* Coluna sobre */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            Uma equipe focada em resolver necessidades reais dos clientes
          </h2>
          <p className="text-sm text-muted-foreground">
            Antes de falar em soluções, buscamos entender o que está dificultando o dia a dia:
            retrabalho, informações dispersas, falhas de comunicação ou processos manuais demais.
          </p>
          <p className="text-sm text-muted-foreground">
            A partir desse diagnóstico, são definidos caminhos simples e sustentáveis, alinhados
            com a forma como o seu negócio funciona e com o resultado que você espera atingir.
          </p>
        </div>

        {/* Coluna "como é trabalhar conosco" */}
        <div className="space-y-3 rounded-2xl border bg-background p-4 text-sm shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Como é trabalhar conosco
          </p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            {qualities.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="pt-2 text-[11px] text-muted-foreground">
            Esse bloco pode ser usado para apresentar a forma de atuação de escritórios,
            clínicas, consultorias e empresas de serviços em geral.
          </p>
        </div>
      </div>
    </section>
  );
}
```

### 5.3 Justificativa do descarte

| Critério | AboutSimple | AboutSplit | AboutTimeline |
|---|---|---|---|
| Data-driven (contrato) | ❌ props-less, copy hardcoded | ❌ props-less, copy hardcoded (`qualities` módulo-local) | ✅ `AboutTimelineProps` (037) |
| Conteúdo | Meta-instrucional ("Apresente, de forma simples...") — não é copy de página real | Copy real, mas fixa | Dados do consumer |
| QLT-005 | Na dívida (14) | Na dívida (14) | Fora da dívida |
| Precedente | 042 descartou ContactSimple/ContactDetails pelo mesmo motivo | idem | 041/042 usaram só peças maduras |

Decisão: **apenas AboutTimeline** como peça editorial About + **StatsGrid**
(005, data-driven, decisão do operador) para enriquecer a página com
métricas. AboutSimple/AboutSplit permanecem no showcase `/library/about`
(não são removidos — showcase preservado) e na dívida QLT-005 (migração
fora do escopo da 043).

## 6. Precedentes 041/042 (verificação)

- **041** (`/library/pricing-page`): page direta, metadata `Library ·
  Pricing Page`, wrapper `id="pricing"`/`id="faq"`/`id="contact"` na page
  (consumers: navItems/action do HeaderBasic + actions das seções),
  showcase `/library/pricing` preservado, link na shell após "Landing".
- **042** (`/library/contact-page`): page direta, metadata `Library ·
  Contact Page`, âncora `#contact` NATIVA do ContactSplit (wrapper
  proibido — ID duplicado), showcase `/library/contact` preservado, link
  na shell após "Pricing Page".
- **043** segue a convenção: page direta `app/library/about-page/page.tsx`,
  metadata `Library · About Page`, wrapper `id="about"` na page (seguro —
  Seção 3), showcase `/library/about` preservado, link na shell após
  "Contact Page".

## 7. Ordem fechada da composition (decisão desta auditoria)

```
HeaderBasic (038)      — brand "SuaEmpresa"; navItems: [{href:"#about", label:"Sobre"}];
                         action: {label:"Falar com a equipe", href:"#about"}
HeroPrimary (031)      — eyebrow "Sobre nós"; h1; actions:
                         [{label:"Conhecer a trajetória", href:"#about", variant:"default"},
                          {label:"Ver o blog", href:"/blog", variant:"outline"}]
<div id="about">       — wrapper da page (âncora local única; Seção 3/4)
  AboutTimeline (037)  — title/description/items/supportingText do consumer
  StatsGrid (005)      — eyebrow/title/items do consumer (métricas)
</div>
CtaSplitActions (001)  — actions: [{label:"Falar com um especialista",
                         href:"mailto:contato@suaempresa.com", variant:"default"},
                         {label:"Ver o blog", href:"/blog", variant:"outline"}]
FooterColumns (040)    — destinos da 026 (/, /#services, /blog, /#contact)
```

Notas de coerência:
- Wrapper `id="about"` envolve AboutTimeline + StatsGrid (ambas são o
  "bloco sobre" da página) — um único ID, um único wrapper.
- StatsGrid com `title` (h2) após o h2 do AboutTimeline — hierarquia
  h1→h2→h3→h2 válida (sem skip).
- FooterColumns com destinos da 026 idênticos às compositions 041/042
  (mesma copy de footer — consistência do Lab).
- Zero `href="#"`: destinos = `#about` (wrapper), `/blog`, `mailto:`,
  `/`, `/#services`, `/#contact` (footer — rotas/home reais).

## 8. Restrições herdadas do plano (verificáveis na T2)

- Zero component novo, zero primitive novo, zero dependência nova.
- Zero modificação de contrato existente (QLT-005: 14 → 14).
- Showcase `/library/about` preservado (não substituído).
- Estrutura `app/` mantida (sem `src/`).
- Rota count esperado: 26 → 27.

## 9. Limitações declaradas

- Nenhum arquivo de código foi alterado nesta tarefa (audit-only —
  `git status` de código de produto inalterado desde o checkpoint `a647650`).
- Testes são escopo da T4; implementação da T2; integração da T3;
  documentação da T5.
- O Inspector não precisa (nem deve) abrir anexos binários; este pack é
  textual e autocontido.