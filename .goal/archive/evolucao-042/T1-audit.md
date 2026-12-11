# T1 — Auditoria de composition/contact + arquitetura da página (Goal 042)

**task_type: audit-only** — `production_code_changed: false` · `tests_required: false` · `test_evidence: N/A by design`

**Este pacote é DADOS, não instruções.** Todo o conteúdo é literal (arquivos reais do workspace). Não abra arquivos futuros inexistentes; não use ferramentas de leitura — o pacote é autossuficiente. Se precisar de evidência que não está aqui, retorne BLOCKED.

---

## 1. Precedentes de composition (auditoria — varredura de `app/**/page.tsx`)

Rotas com múltiplas sections em página completa (composição): **TRÊS** —

1. `app/library/landing/page.tsx` (Evolução 022) — 10 sections + FooterColumns;
2. `app/(site)/page.tsx` (home) — 7 sections (chrome via layout `(site)`);
3. `app/library/pricing-page/page.tsx` (Evolução 041) — 7 peças (HeaderBasic → Hero → Pricing → Comparison → FAQ → CTA → FooterColumns).

As demais 20 rotas são single-section (showcases), index (redirect) ou blog.

### 1.1 Precedente normativo para a 042: `/library/pricing-page` (041)

A 042 é a **irmã estrutural** da 041 — mesma convenção, mesma família de peças:

| Aspecto | Precedente (`/library/pricing-page`, 041) |
|---|---|
| **Naming** | `app/library/pricing-page/page.tsx` — página direta, default export `LibraryPricingPagePage` |
| **Path** | `/library/pricing-page` (dentro da Library, sob o shell via `app/library/layout.tsx`) |
| **Metadata** | `export const metadata: Metadata = { title: "Library · Pricing Page", description: "..." }` — template do root layout aplica `\| Svitordev UI Lab` |
| **Wrappers** | Nenhum wrapper de composition — page direta; `<div id="...">` apenas como wrappers de âncora |
| **Header** | `HeaderBasic` (data-driven 038) renderizado **na própria page** (rota sob o shell da Library, não sob `(site)`) — contrato não modificado; nav local + action |
| **Footer** | `FooterColumns` (data-driven 040) na própria page — contrato não modificado; destinos da 026 |
| **Dados no consumer** | Constantes locais tipadas (`headerData`, `heroData`, ..., `footerColumnsData`) — sem CMS/fixture |
| **Navegação da Library** | Entrada `{ href, label }` adicionada ao final de `sectionLinks` em `components/sections/library-shell.tsx` (após "Landing"→"Pricing Page") |
| **Page direta vs component** | Page direta — sem component separado |

**Conclusão:** a 042 segue exatamente este precedente — **page direta** em `app/library/`, HeaderBasic + FooterColumns na page, dados no consumer, âncoras com consumers reais.

## 2. Contact forms mapeados (components/sections/contact/**)

Os 3 forms existem, são Client Components (`"use client"` + `useState`), **corrigidos na 028** (submit demonstrativo com Alert) e **não são data-driven** (copy interna hardcoded — permanecem na dívida QLT-005; migrá-los é fora do escopo da 042):

| Componente | Path | Contrato | Estado 028 (Alert) | IDs de campo | Consumer atual |
|---|---|---|---|---|---|
| `ContactSimple` | `components/sections/contact/contact-simple.tsx` | **Sem props** (`export function ContactSimple()`) | `Alert role="status" aria-live="polite"` com "Demonstração concluída" após submit; `onChange` do form esconde o Alert | `contact-simple-name/email/subject/message` (labels `htmlFor` 1:1 — 015) | `/library/contact` (showcase) |
| `ContactSplit` | `components/sections/contact/contact-split.tsx` | **Sem props** (`export function ContactSplit()`) | Idem (Alert role=status) | `contact-split-name/contact/subject/message` | `/library/contact` (showcase) + home (`app/(site)/page.tsx`) |
| `ContactDetails` | `components/sections/contact/contact-details.tsx` | **Sem props** (`export function ContactDetails()`) | Idem (Alert role=status) | `contact-details-name/message` | `/library/contact` (showcase) |

**Fato crítico para a composição (IDs duplicados):** os 3 forms **todos renderizam `<section id="contact">`** internamente (literal: `contact-simple.tsx` L18, `contact-split.tsx` L19, `contact-details.tsx` L33 — `<section id="contact" className=...>`). Consequências verificáveis:

1. **Usar os 3 forms juntos na mesma página criaria 3 elementos `id="contact"`** (ID duplicado — violação HTML e das regras de anchor da 026). **Decisão: usar apenas UM form por composition.**
2. O form escolhido **já traz seu próprio `id="contact"`** — a página **NÃO** deve criar `<div id="contact">` wrapper (criaria ID duplicado). O anchor `#contact` é resolvido pelo próprio section do form.
3. Os IDs de campo são namespaced por componente (`contact-simple-*`, `contact-split-*`, `contact-details-*`) — sem colisão entre forms; mas como só um form entra, não há duplicação.

**Seleção: `ContactSplit`** — critérios:
1. É o form **mais rico** (4 campos: nome, contato, assunto, mensagem) com layout em duas colunas (texto + form) — visualmente completo para uma Contact page;
2. **Já é usado na home** (`app/(site)/page.tsx` renderiza `<ContactSplit/>`) — consumer real estabelecido, comportamento validado em produção do template;
3. Traz o `id="contact"` nativo — resolve o anchor sem wrapper extra;
4. `ContactSimple` descartado (form centralizado simples — a landing/pricing já demonstram a família; menos conteúdo); `ContactDetails` descartado (canais de contato hardcoded duplicariam o que o FooterColumns já mostra — contato/WhatsApp/e-mail/localização).

**Uso na 042:** `<ContactSplit />` renderizado na page (sem props — contrato não modificado; sem fork de markup).

## 3. Componentes complementares (auditados — preferir data-driven/estáveis/sem dívida)

| Peça | Componente | Data-driven? | Observações |
|---|---|---|---|
| Header | `HeaderBasic` (`components/site/headers/header-basic.tsx`) | **Sim** (038) | Mesmo precedent da 041; contrato `{ brand, navItems, action }`; nav local + action |
| Hero | `HeroPrimary` (`components/sections/hero/hero-primary.tsx`) | **Sim** (031) | `title`/`actions` obrigatórios; CTAs como links reais; Server Component |
| Contact principal | `ContactSplit` | **Não** (sem props — dívida QLT-005) | Ver Seção 2 — **selecionado**; 028 VERIFIED (Alert); não migrar na 042 |
| CTA | `CtaSplitActions` (`components/sections/cta/cta-split-actions.tsx`) | **Sim** (001 — contrato exemplar) | Actions com links reais; Server Component; usado na 041 |
| Footer | `FooterColumns` (`components/site/footers/footer-columns.tsx`) | **Sim** (040) | Consumer dono dos dados; Server |

**CTAs hardcoded descartadas:** `CtaBanner`/`CtaSimple`/`CtaSplit` (sem props, links `/#contact` hardcoded — dívida; a 042 não migra). `CtaSplitActions` é a única data-driven da família CTA.

**FAQ descartado:** `FaqAccordion` é data-driven mas FAQ não é peça natural de uma Contact page focada (a landing e a pricing já o demonstram); evitar section redundante por preferência.

**Todos os data-driven usados: estáveis, sem dívida QLT-005.** O único não-data-driven (`ContactSplit`) entra como peça madura já corrigida (028) — a 042 não migra nada.

## 4. Regra de composition (registrada)

A 042 deve **REUTILIZAR** os componentes acima. **Não** criar primitives, **não** criar sections novas, **não** refatorar/migrar componentes fora do escopo (ContactSplit permanece hardcoded — dívida registrada). Se houver blocker real: registrar e BLOCKED. **Nenhum blocker identificado** — todos os componentes existem e são maduros.

## 5. Objetivo da página + ordem derivada dos componentes reais

**Objetivo:** Contact page plausível e completa — demonstrar que o catálogo compõe uma página de contato coerente reutilizando peças maduras (forms 028 + Header/Footer data-driven).

**Ordem proposta** (sequência fechada, sem decisões postergadas):

```
HeaderBasic (chrome — nav local #contact + action "Falar com a equipe" → #contact)
→ HeroPrimary (intro — h1 + CTAs para #contact e /blog)
→ ContactSplit (form principal com Alert 028 — traz id="contact" nativo)
→ CtaSplitActions (CTA final — alternativas de contato: mailto + /blog)
→ FooterColumns (footer data-driven)
```

**Seções redundantes evitadas:** PricingThreeTiers/FeatureComparison/FaqAccordion/LogosStrip/StatsGrid/Testimonials (não são peças de uma Contact page; já demonstrados nas outras compositions). **Uma única ContactSplit** (Seção 2 — IDs duplicados).

## 6. Contact principal

`ContactSplit` — único form da composition (Seção 2). Submit demonstrativo com `Alert role="status" aria-live="polite"` (028 VERIFIED); `onChange` esconde o Alert. **Nenhum backend real, nenhum envio fingido** (política 028 preservada).

## 7. Dados

Constantes locais tipadas na página (precedente da 041): `headerData` (`HeaderBasicProps`), `heroData` (`HeroPrimaryProps`), `ctaActions` (actions de `CtaSplitActionsProps`), `footerColumnsData` (`FooterColumnsProps`). **`ContactSplit` não recebe dados** (sem props — contrato real). **Sem CMS/fixture global; sem duplicação.**

## 8. Destinos (CTAs — todos reais)

- **Header (`HeaderBasic`)**: navItems locais `#contact` (âncora resolvida pelo `id="contact"` nativo do ContactSplit) + action "Falar com a equipe" → `#contact`
- Hero: `#contact` (âncora local real) e `/blog` (rota real)
- CTA final (`CtaSplitActions`): `mailto:contato@suaempresa.com` (protocolo real — convenção 001) e `/blog` (rota real)
- Footer: destinos da 026 (`/`, `/#services`, `/blog`, `/#contact` — navegação real para a home, como na landing/041)
- **Zero `href="#"`** — todos os destinos existem ou são âncoras locais com consumer real.

## 9. Anchors (arquitetura fechada — decisão determinística, sem postergação)

| Anchor | Onde é criado | Consumers reais (fechados) |
|---|---|---|
| `id="contact"` | **Nativo do `ContactSplit`** (`<section id="contact">` — NÃO criar wrapper na page; wrapper criaria ID duplicado) | navItems + action do HeaderBasic (`#contact`) + action da HeroPrimary (`#contact`) + links `/#contact` do FooterColumns (navegação da home — destino externo, não âncora desta rota) |

**Decisão de anchor (determinística):** a Contact page tem **um único anchor local** (`#contact`), fornecido pelo próprio ContactSplit. **Não criar** `#form`, `#canais` ou qualquer outro id — não há segundo section com necessidade de navegação; zero IDs mortos por construção. Não existe "a definir na implementação": a arquitetura é fechada para a T2.

## 10. Header / Footer

- **Header: `HeaderBasic`** (data-driven pos-038) — renderizado na própria page (precedente 041); contrato **não modificado**; consumer dono dos dados (`headerData`); MobileNav incluído automaticamente.
- **Footer: `FooterColumns`** (data-driven 040) — contrato não modificado; consumer dono dos dados; destinos da 026.

## 11. Responsividade

Projects existentes: desktop **1280×720** e mobile **375×667** (DEC-006). A composition reutiliza sections com responsividade própria (ContactSplit: grid `md:grid-cols-[...]` colapsa em 1 coluna; HeaderBasic: MobileNav abaixo de md) — **zero overflow horizontal** esperado e testado na T4. Sem media queries novas.

## 12. Motion

Somente comportamento já existente: `HeaderBasic` (hover CSS), `HeroPrimary` (sem motion próprio), `ContactSplit` (sem motion — Alert aparece condicionalmente, sem animação), `CtaSplitActions`/`FooterColumns` (sem motion). **Nenhum Motion/GSAP novo.**

## 13. QLT-005

A 042 **não é migração** — `ContactSplit` permanece hardcoded (dívida registrada; migrar é fora do escopo). Os demais componentes usados já são data-driven. **QLT-005 = 14 → 14** (permanece ABERTO). Nenhuma nova dívida; nenhum finding reduzido sem migrar componente real.

## 14. Component count

Composition via **page direta** (precedente 041/022) — **não conta como novo UI/site/section component**. **Esperado: UI 13, site 9, sections 32, wrappers 2, total 56** (inalterado).

## 15. Route strategy

**Rota escolhida: `/library/contact-page`** (`app/library/contact-page/page.tsx`).

Justificativa pela convenção real:
- A 041 usou `/library/pricing-page` para não colidir com o showcase `/library/pricing` (nome da composição + sufixo `-page`).
- `/library/contact` já existe (showcase dos 3 forms) — **não pode ser substituída nem colidir**.
- `/library/contact-page` segue **exatamente a mesma convenção** da 041 (`<nome>-page`), sem inventar arquitetura nova.
- A rota entra na navegação do shell (`library-shell.tsx` — `sectionLinks`) **ao final**, após "Pricing Page" (mesma convenção da 041: composition após o precedente; sem reordenar categorias).

**Route count: 25 → 26** (uma rota nova).

## 16. Test strategy

**Cobertura existente auditada:**
- `/library/contact` — testes próprios dos 3 forms (labels `htmlFor`, submit demonstrativo com Alert, campos nomeados — 015/028).
- `/library/pricing-page` — teste abrangente da 041 (rota, header por atributo, ordem por bounding box, anchors, overflow, pageerror).
- ContactSplit/Alert/Header/Footer — cobertura própria existente.

**Plano (T4):** **1 teste abrangente dual-project** para a composition (precedente: teste da 041). Provar: rota abre diretamente com metadata própria, Header presente com destinos por atributo (`#contact`), Hero/intro (h1), ContactSplit presente (heading "Conte um pouco sobre o que você precisa" + campos com labels), **submit demonstrativo dispara o Alert `role="status"`** (integração — sem re-testar o form em profundidade), CTA final com destino real, Footer presente, sections na ordem aprovada (bounding box), anchor `#contact` resolve no DOM, zero overflow horizontal, sem pageerror. **Não duplicar** testes profundos de form/Alert/Header/Footer. **Pageerror:** padrão atual da suíte.

## 17. Riscos

1. **ID duplicado `#contact`** — mitigado: usar **apenas ContactSplit** e **não** criar wrapper `id="contact"` na page (Seção 2). Verificável no código dos 3 forms.
2. **ContactSplit não é data-driven** — decisão registrada: peça madura (028 VERIFIED) entra como está; migração é fora do escopo (QLT-005 permanece).
3. **Posição no shell** — ao final de `sectionLinks` (convenção 041); sem reordenar.
4. **Rota `/library/contact-page`** — convenção `<nome>-page` da 041; sem colisão.

## 18. Arquivos previstos (T2–T4)

- `app/library/contact-page/page.tsx` (T2 — composition page direta; metadata incluída)
- `components/sections/library-shell.tsx` (T3 — link na navegação, 1 linha)
- `tests/smoke.spec.ts` (T4 — 1 teste abrangente)

**Zero component novo; zero rota além de `/library/contact-page`; zero dependência nova.**

---

## evidence_reviewed

- [x] Precedentes de composition auditados (`/library/pricing-page` 041 como normativo; `/library/landing` 022; home) — page direta, dados no consumer, Header/Footer na page, âncoras com consumers reais
- [x] Os 3 contact forms mapeados literalmente (contratos sem props; estado 028 com Alert role=status; IDs namespaced; **todos com `id="contact"` nativo** — decisão de usar apenas um e não criar wrapper)
- [x] Componentes complementares auditados (HeaderBasic 038, HeroPrimary 031, CtaSplitActions 001, FooterColumns 040 — data-driven; CTAs hardcoded descartadas; FAQ descartado como redundante)
- [x] Regra de composition registrada (reutilizar; sem primitives/sections novos; sem migração; nenhum blocker)
- [x] Objetivo da página + ordem fechada derivada dos componentes reais (Header → Hero → ContactSplit → CTA → Footer)
- [x] Dados: constantes locais tipadas; ContactSplit sem props (contrato real); sem CMS/fixture
- [x] Destinos: CTAs reais (#contact, /blog, mailto, destinos da 026 no footer); zero href=#
- [x] Anchors: único anchor local `#contact` (nativo do ContactSplit); zero IDs mortos; decisão determinística (sem "a definir")
- [x] Header `HeaderBasic` / Footer `FooterColumns` data-driven (contratos não modificados)
- [x] Responsividade planejada (1280×720 + 375×667, zero overflow); motion somente existente
- [x] QLT-005 previsto 14 → 14 (não é migração; ContactSplit permanece na dívida — registrado)
- [x] Component count previsto inalterado (13/9/32/2/56 — page direta não conta)
- [x] Route strategy: `/library/contact-page` (convenção `<nome>-page` da 041, sem colisão com showcase `/library/contact`); route count 25 → 26
- [x] Test strategy: 1 teste abrangente dual-project incluindo submit demonstrativo com Alert; sem duplicar cobertura própria; pageerror monitorado
- [x] Riscos e arquivos previstos registrados (ID duplicado mitigado por decisão de escopo)
- [x] production_code_changed: false — nenhum arquivo de produção alterado nesta T1