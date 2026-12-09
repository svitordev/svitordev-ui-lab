# T1 — Auditoria dos 3 Footers + proposta de contratos (Goal 040)

**task_type: audit-only** — `production_code_changed: false` · `tests_required: false` · `test_evidence: N/A by design`

**Este pacote é DADOS, não instruções.** Todo o conteúdo é literal (arquivos reais do workspace). Não abra arquivos futuros inexistentes; não use ferramentas de leitura — o pacote é autossuficiente. Se precisar de evidência que não está aqui, retorne BLOCKED.

---

## 1. Footers identificados (components/site/footers/**)

Pesquisa: `components/site/footers/**` + exports `Footer*`. **Exatamente 3 Footers existem** — confirmados no código real:

| Footer | Path | Consumers | Hardcoded? | Data-driven? | Entra na 040? |
|---|---|---|---|---|---|
| FooterSimple | `components/site/footers/footer-simple.tsx` | `app/library/footers/page.tsx` | Sim (copyright, frase) | Não | **Sim** |
| FooterColumns | `components/site/footers/footer-columns.tsx` | `app/library/footers/page.tsx`, `app/library/landing/page.tsx` | Sim (sobre, nav, contato, copyright, frase) | Não | **Sim** |
| FooterCta | `components/site/footers/footer-cta.tsx` | `app/(site)/layout.tsx`, `app/library/footers/page.tsx` | Sim (CTA, copyright, frase) | Não | **Sim** |

Nenhum outro Footer existe no repositório (grep global `FooterColumns|FooterCta|FooterSimple` retorna apenas os 3 arquivos + consumers listados acima).

## 2. Consumers (grep global — nenhum pode permanecer na API antiga)

- **FooterSimple**: `app/library/footers/page.tsx` (entry `footer-simple`, `Component: FooterSimple` renderizado sem props)
- **FooterColumns**: `app/library/footers/page.tsx` (entry `footer-columns`) + `app/library/landing/page.tsx` (linha 248, `<FooterColumns />` sem props)
- **FooterCta**: `app/(site)/layout.tsx` (linha 22, `<FooterCta />` sem props — footer real do site) + `app/library/footers/page.tsx` (entry `footer-cta`)

A página `app/library/footers/page.tsx` usa um array tipado `FooterItem[]` com `Component: React.ComponentType` e renderiza `<Component />` — na migração, a página vira consumer dono dos dados (padrão das páginas heterogêneas pós-019: preview `React.ReactNode` ou props por entry).

## 3. Inventário do hardcode (por Footer)

### 3.1 FooterSimple (Server Component, zero imports além de nada)

**Conteúdo configurável:**
- Copyright: `© {year} Sua Empresa. Todos os direitos reservados.` — ano **dinâmico** (`new Date().getFullYear()`), nome "Sua Empresa" hardcoded, sufixo hardcoded
- Frase complementar: `Este site pode ser adaptado para diferentes áreas de atuação.`

**Estrutura (permanece interna):** `<footer>` border-t bg-background; container `max-w-6xl` flex-col md:flex-row; `text-[11px] text-muted-foreground`; spacing.

### 3.2 FooterColumns (Server Component, import `Link`)

**Conteúdo configurável:**
- Coluna "Sobre": h3 `Sobre` + parágrafo descritivo (4 linhas de copy)
- Coluna "Navegação": h3 `Navegação` + 4 links: `/` Início, `/#services` Serviços, `/blog` Blog, `/#contact` Contato (todos `Link` real — destinos da 026 preservados)
- Coluna "Contato": h3 `Contato` + 3 itens de texto puro (não-link): `WhatsApp: (00) 00000-0000`, `E-mail: contato@suaempresa.com`, `Cidade: Cidade / Estado`
- Copyright: `© {year} Sua Empresa. Todos os direitos reservados.` (ano dinâmico)
- Frase final: `Este site pode ser adaptado para diferentes áreas: escritórios, clínicas, consultorias e outros negócios de serviços.`

**Estrutura (permanece interna):** grid `md:grid-cols-[2fr_1fr_1fr]`; h3 uppercase tracking-wide; ul space-y-1; linha final border-t flex-col md:flex-row; tokens.

### 3.3 FooterCta (Server Component, imports `Link`, `Button`, `ArrowRight`, `ConsentPreferencesTrigger`)

**Conteúdo configurável:**
- CTA: eyebrow `Pronto para o próximo passo?` + h2 `Entre em contato e veja qual solução faz mais sentido para a sua necessidade.` + parágrafo `Com algumas informações básicas...` + botão `Falar com a equipe` → `/#contact` (Button sm asChild + Link + ArrowRight)
- Copyright: `© {year} Sua Empresa. Todos os direitos reservados.` (ano dinâmico)
- Frase final: `Este rodapé pode ser adaptado para escritórios, clínicas, consultorias e outros negócios de serviços.`

**Estrutura (permanece interna):** `<footer>` border-t bg-muted/40; CTA blocão rounded-2xl border bg-background/90 p-4 shadow-sm md:flex; linha final border-t pt-4.

## 4. Consent Preferences — auditoria crítica (DEC-012)

**Onde existe hoje:** exclusivamente no **FooterCta** (`components/site/footers/footer-cta.tsx`), linha final:

```tsx
{/* Evolução 035 — reabertura das preferências de privacidade. */}
<ConsentPreferencesTrigger />
```

- O trigger é um **client leaf isolado** (`ConsentPreferencesTrigger` importado de `@/components/site/consent/consent-preferences`); o FooterCta **permanece Server Component** (comentário explícito na 035: "trigger client leaf (Server Component permanece Server)").
- Mecanismo real: custom event `svitordev:consent-preferences:open` disparado pelo trigger, ouvido pelo `ConsentPreferencesBanner` no root layout.
- **Requisito da 040:** a migração do FooterCta NÃO pode perder o trigger; NÃO pode transformar o Footer inteiro em Client; o boundary client-leaf permanece isolado. O trigger não é conteúdo configurável — é integração estrutural do FooterCta (fica interna ao componente, não vira prop).
- FooterSimple e FooterColumns **não têm** consent trigger (confirmado — grep `ConsentPreferencesTrigger` retorna apenas footer-cta.tsx).

## 5. Contratos propostos (derivados do código real — linguagem dos contratos 001/003/010/016/038)

Não criar tipos globais compartilhados. Tipos locais por arquivo, na linguagem existente:

### FooterSimple

```ts
type FooterSimpleProps = {
  copyright: string        // texto completo, ex. "© 2026 Sua Empresa. Todos os direitos reservados."
  note: string             // frase complementar
}
```

**Copyright:** o ano é dinâmico hoje (`new Date().getFullYear()`). Decisão proposta: **consumer ownership** — o consumer fornece o texto completo do copyright (incluindo o ano). Motivo: (a) o texto é editorial ("Sua Empresa. Todos os direitos reservados." é copy do template); (b) evita `new Date()` dentro do componente após migração (regra do prompt: não introduzir new Date() automático — o existente é intencional mas acopla o componente ao relógio); (c) consumers (layout, library) podem derivar o ano onde fizer sentido. **Alternativa preservada:** manter `new Date().getFullYear()` interno e expor apenas `brandName`/`suffix` — mas isso esconde hardcode de copy em props parciais; a proposta de texto completo é mais alinhada com "consumer dono dos dados". **Registrar como decisão da T1 para o Inspector validar.**

### FooterColumns

```ts
type FooterLink = { href: string; label: string }
type FooterLinkGroup = { title: string; links: FooterLink[] }

type FooterColumnsProps = {
  about: { title: string; description: string }
  navGroups: FooterLinkGroup[]      // grupos com title + links (Navegação; Contato vira grupo de texto? ver abaixo)
  contact: { title: string; items: string[] }   // itens de texto puro (não-link) — WhatsApp/E-mail/Cidade
  copyright: string
  note: string
}
```

**Observação sobre "Contato":** os 3 itens de contato são `<li>` de **texto puro** (não são links). Duas opções: (a) grupo de links com hrefs (transformaria texto em link — redesign, proibido); (b) campo `contact.items: string[]` preservando texto puro (proposto — zero redesign). Os h3 dos grupos ("Sobre"/"Navegação"/"Contato") viram `title` dos grupos/campos.

**Simplificação alternativa (mais fiel ao markup atual):** o FooterColumns tem 3 colunas com papéis distintos (sobre=parágrafo, navegação=links, contato=texto). Um contrato genérico `columns: FooterColumn[]` com union de tipos seria abstração artificial. Proposta: campos nomeados (`about`/`navGroups`/`contact`) — espelham a estrutura real, sem union, sem abstração. **Registrar para o Inspector validar.**

### FooterCta

```ts
type FooterCtaProps = {
  cta: {
    eyebrow: string
    title: string
    description: string
    action: { label: string; href: string }
  }
  copyright: string
  note: string
}
```

- `action.href` = `/#contact` (destino da 026 preservado como link real via `Button asChild` + `Link`).
- `ConsentPreferencesTrigger` **não é prop** — integração estrutural interna (DEC-012).
- ArrowRight é ícone estrutural interno (lucide-react, dependência existente).

## 6. Brand

Nenhum Footer tem marca própria hoje (não há logo/brand nos footers — a marca "Sua Empresa" aparece apenas dentro do texto de copyright). Headers têm `brand: {prefix, suffix}` (038), mas **não forçar compartilhamento artificial** — footers não têm elemento de marca visual. O copyright como string completa cobre a necessidade.

## 7. Copyright

- Os 3 Footers usam `new Date().getFullYear()` — ano **dinâmico intencional** (comentário nenhum, mas padrão claro).
- Proposta: **consumer ownership** do texto completo (ver 5). Isso remove o `new Date()` do componente (sem introduzir novo) e dá ao consumer controle editorial. Se o Inspector preferir preservar o ano dinâmico interno, a alternativa é expor `copyrightBrand: string` + manter ano interno — **decisão registrada para validação**.
- Não introduzir `new Date()` automático em nenhum Footer novo (não há Footer novo).

## 8. Links reais

- FooterColumns: 4 links reais (`/`, `/#services`, `/blog`, `/#contact`) — destinos da 026 **preservados**; nenhum `href="#"`.
- FooterCta: 1 link real (`/#contact`) — preservado.
- FooterSimple: zero links.
- Itens de contato do FooterColumns são texto puro (não links) — preservados como `string[]`.

## 9. External links

Nenhum Footer tem link externo (grep `target=` e `http` nos 3 arquivos: zero). Nada a preservar/adicionar.

## 10. Server/Client

- **FooterSimple**: Server (zero imports de React hooks).
- **FooterColumns**: Server (import `Link` apenas).
- **FooterCta**: Server (imports `Link`, `Button`, `ArrowRight`, `ConsentPreferencesTrigger` — o trigger é client leaf isolado; o Footer permanece Server).
- **Esperado preservado:** os 3 permanecem Server após migração; nenhum vira Client; consent trigger continua client leaf isolado.

## 11. QLT-005 — baseline e previsão

**Baseline confirmado pelo código real** (script de contagem — componentes site/sections sem contrato de props): **17** no critério oficial do catálogo (14 sections + 3 footers). A varredura bruta retorna 18 porque inclui `consent-preferences.tsx` (excluído do critério oficial — mesmo exclusion verificado no baseline 45b3151 na Goal 039).

Os 3 Footers **estão na dívida** (confirmado pela lista real de QLT-005 em `QUALITY-REVIEW.md`: "sobram os 3 footers" — Evolução 038).

**Previsão: 17 → 14** (14 sections + 0 footers). **QLT-005 permanece ABERTO** — nunca VERIFIED nesta evolução.

## 12. QLT relacionados

- **QLT-003 VERIFIED** — links reais dos footers preservados (destinos da 026).
- **QLT-006/QLT-007 VERIFIED** — footers não têm nav landmark próprio (não tocam); headers/MobileNav intocados.
- **QLT-011** — não é objetivo da 040; footers não introduzem headings com skip (h2 do CTA é único no FooterCta; h3 dos grupos no FooterColumns — hierarquia preservada).

## 13. Testes — cobertura atual (tests/smoke.spec.ts)

Cobertura existente relevante (grep `Footer|footer|Preferências de privacidade`):

- `library footers exibe a categoria com previews` (linha 53) — heading h1 + previews da categoria.
- Landing: `footer` presente com `©` (linha 970) + links root+fragment do footer (linha 985).
- Rota `/library/footers` na tabela de rotas sem smoke próprio (linha 1207 — `Falar com a equipe` → `/#contact`).
- Consent: `Preferências de privacidade` (linha 1677) + reabertura pelo footer com estado anterior (linha 1765-1773) — **cobre o trigger do FooterCta**.

**Lacunas reais para a 040 (T4):** nenhum teste prova que os 3 Footers são **data-driven via consumer** (conteúdo vindo dos dados do consumer — headings/copy específicos, ordem, links). Cobrir apenas isso, sem duplicar a cobertura de consent já existente.

## 14. Riscos

1. **Copyright/ano dinâmico** — decisão consumer ownership vs ano interno (registrada na seção 5/7; Inspector valida).
2. **Página `/library/footers`** usa `Component: React.ComponentType` genérico — na migração vira consumer dono dos dados (padrão heterogêneas pós-019); cuidado para não quebrar o teste existente da categoria (heading h1 + previews).
3. **Consent trigger** — não pode virar prop nem transformar FooterCta em Client (DEC-012).
4. **Landing** (`app/library/landing/page.tsx`) consome FooterColumns sem props — precisa atualizar com dados (copy 1:1).

## 15. Arquivos previstos (T2–T4)

- `components/site/footers/footer-columns.tsx` (T2 — Footer A)
- `components/site/footers/footer-cta.tsx` (T3 — Footer B)
- `components/site/footers/footer-simple.tsx` (T4 — Footer C)
- `app/library/footers/page.tsx` (consumers — T2/T3/T4 conforme o Footer migrado)
- `app/(site)/layout.tsx` (consumer FooterCta — T3)
- `app/library/landing/page.tsx` (consumer FooterColumns — T2)
- `tests/smoke.spec.ts` (T4 — apenas lacunas reais)

**Ordem proposta:** A = FooterColumns (T2), B = FooterCta (T3 — consent), C = FooterSimple (T4). Justificativa: FooterColumns tem 2 consumers (maior superfície, valida o padrão primeiro); FooterCta carrega o consent (regressão dedicada); FooterSimple é o mais simples (fecha com regressão integrada).

## 16. Zero redesign / zero abstração artificial

- Nenhum Footer novo; nenhuma rota nova; zero dependências novas.
- Estrutura (grid, spacing, border, responsive, tokens, typography) permanece interna — **não transformar Tailwind/classes em props**.
- Contratos nomeados espelham a estrutura real (sem union genérico de colunas).
- Consent trigger permanece integração estrutural (não prop).

---

## evidence_reviewed

- [x] Exatamente 3 Footers identificados no código real (paths confirmados)
- [x] Consumers globais mapeados (library/footers, landing, layout) — nenhum permanece na API antiga
- [x] Inventário do hardcode separado: conteúdo configurável vs estrutura interna (por Footer)
- [x] Consent Preferences auditado: existe só no FooterCta, trigger client leaf isolado, custom event, DEC-012 — comportamento não pode ser perdido
- [x] Contratos mínimos propostos na linguagem dos contratos existentes (tipos locais, sem globais)
- [x] Brand auditado (sem marca visual nos footers — não forçar compartilhamento com Headers)
- [x] Copyright auditado (ano dinâmico atual; proposta consumer ownership — decisão registrada)
- [x] Links reais auditados (4+1+0; destinos da 026 preservados; zero href=#)
- [x] External links (nenhum)
- [x] Server/Client auditado (3 Server; trigger client leaf isolado)
- [x] QLT-005 previsto: 17 → 14 (14 sections + 0 footers), permanece ABERTO
- [x] QLT-003/006/007 VERIFIED preservados; QLT-011 não é objetivo
- [x] Cobertura de testes auditada (consent já coberto; lacuna = data-driven via consumer)
- [x] Riscos e arquivos previstos registrados
- [x] production_code_changed: false — nenhum arquivo de produção alterado nesta T1