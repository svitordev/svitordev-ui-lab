# Evidência T1 — Auditoria DropdownMenu + arquitetura do novo Header (attempt 1)

Data: 2026-11-19 · Builder: Strata Qwen3.8 Flash Next 256K · Goal 039

```
Task type: audit-only
Production code changed: no
Tests required in this task: no
Test evidence: not applicable to T1 by design
Future validation: T2–T4
```

## 1. Dependency audit (package.json + package-lock lidos)

- `@radix-ui/react-dropdown-menu`: **NÃO existe** → instalação necessária na T2.
  `npm view @radix-ui/react-dropdown-menu version` no registry ANTES de instalar (não adivinhar
  versão; nada instalado na T1).
- Presentes e auditados: `@radix-ui/react-slot` ^1.2.4, `@radix-ui/react-tabs` ^1.2.1,
  `@radix-ui/react-accordion` ^1.3.1, `@radix-ui/react-avatar` ^1.3.1, `lucide-react` ^0.554.0.
- Radix é padrão consolidado do Lab (Avatar 008, Accordion 017, Tabs 029 — a11y de teclado é a
  justificativa da política de dependências). DropdownMenu Radix fornece semântica
  (`menu`/`menuitem`), focus management, teclado (Enter/Space abre, setas navegam), Escape,
  abertura/fechamento e posicionamento — implementação manual seria complexa e fora do padrão.
  **Dependência justificada.**

## 2. Padrões dos primitives auditados (tabs, accordion, alert, button, breadcrumb)

- `"use client"` quando o Radix exige (tabs/accordion); `React.ComponentProps<typeof Primitive.X>`
  em todos os wrappers; `data-slot` em todo export; `cn()` para merge; tokens existentes
  (`bg-popover`/`text-popover-foreground` **já existem** em `app/globals.css` — linhas 98–102;
  `accent`, `border`, `shadow`, `ring` idem); `focus-visible:border-ring` +
  `focus-visible:ring-ring/50` + `ring-[3px]`; transições protegidas por `motion-safe`
  (convenção 012); exports com `export { ... }` ao final; `asChild` via `@radix-ui/react-slot`
  onde há elemento navegável/composto (button, breadcrumb-link).

## 3. Headers pós-038 (confirmado no disco)

`HeaderBasic` (brand/navItems/action), `HeaderCentered` (brand/navItems), `HeaderWithTopbar`
(brand/navItems/topbar) — **os 3 data-driven** (contratos locais, zero defaults). `MobileNav`
contrato `MobileNavLink {href,label}` / `MobileNavProps {links}` — **não será alterado**
(nenhuma necessidade comprovada; ver §6).

## 4. DropdownMenu — API mínima (exatamente o que o Header 039 consome)

Path: `components/ui/dropdown-menu.tsx` (Client — Radix). Exports (7, todos consumidos pelo
Header):

```
DropdownMenu            (Root)
DropdownMenuTrigger     (asChild → Button ghost no Header)
DropdownMenuContent     (bg-popover, border, shadow, rounded, min-w, side offset, z existente)
DropdownMenuGroup       (agrupa label + items — padrão Radix)
DropdownMenuLabel       (nome do grupo — consumido pelo contrato dropdown.label)
DropdownMenuSeparator   (entre Label e items — padrão shadcn)
DropdownMenuItem        (asChild → Link para destinos navegáveis)
```

Sem `CheckboxItem`/`RadioGroup`/`RadioItem`/`Sub`/`SubTrigger`/`SubContent`/`Shortcut` — nenhum
consumer. Sem `Label` órfão: o Header consome label via grupo rotulado.

## 5. Novo Header — nome/path/contrato

- Nome: **`HeaderWithDropdown`** · path: **`components/site/headers/header-with-dropdown.tsx`**
  (consistente com `header-basic`/`header-centered`/`header-with-topbar` e com o roadmap
  "Header with dropdown navigation").
- Contrato (mesma linguagem da 038 — brand `prefix`/`suffix`, `navItems`, `action {label,href}`;
  tipos locais, sem abstração global, sem `Record<string, unknown>`):

```ts
type HeaderNavItem = { href: string; label: string };
type HeaderDropdownItem = { href: string; label: string };
type HeaderDropdownGroup = { label: string; items: HeaderDropdownItem[] };
type HeaderAction = { label: string; href: string };
type HeaderWithDropdownProps = {
  brand: { prefix: string; suffix: string };
  navItems: HeaderNavItem[];
  dropdown: HeaderDropdownGroup;
  action?: HeaderAction; // opcional com renderização condicional — zero default
};
```

- `"use client"` (usa o primitive Client + `usePathname` para destaque de rota ativa — mesmo
  padrão dos 3 headers); keys `item.href`; `aria-label="Navegação principal"`; marca = link `/`
  em dois tons (prefix bold + suffix muted) — linguagem da 038.
- Desktop: nav com links planos + **dropdown** (trigger = `Button variant="ghost" size="sm"
  asChild` dentro de `DropdownMenuTrigger asChild`; conteúdo: Label do grupo, Separator, items
  como `DropdownMenuItem asChild` + `Link` — nada de `<button>` para destino navegável);
  `action` renderizado à direita quando presente (padrão `Button asChild` da 026/038).

## 6. Mobile strategy (MobileNav intocado)

`MobileNav` aceita apenas links planos. Estratégia mínima: no mobile o Header passa ao
`MobileNav` os links **flattened** `[...navItems, ...dropdown.items]` (mesmos destinos, nenhuma
informação perdida — o label do grupo é agrupamento visual; a ordem dos destinos preservada).
Nenhuma mudança no MobileNav; nenhum nested dropdown no mobile.

## 7. Destinos (todos reais — zero `href="#"`)

Demo na `/library/headers` (copy neutra, sem marcas externas): navItems `/`, `/#services`,
`/#contact`; dropdown grupo "Recursos" com itens `Blog → /blog` e `Sobre → /#about` (âncoras
resolvem na home — alvos reais únicos, QLT-003 VERIFIED); action `Entrar em contato → /#contact`
quando presente.

## 8. Library consumer

`app/library/headers/page.tsx` (já `preview: React.ReactNode` desde a 038): **+1 entry ao
final** (`id: "header-with-dropdown"`, name "Header com dropdown") — ordem basic→centered→topbar
preservada (testes existentes usam `.first()`/`.nth(1)` em `button[aria-expanded]`; adicionar ao
final preserva os índices). Sem rota nova.

## 9. A11y

- Trigger: button real com accessible name (label do grupo); `aria-expanded`/`aria-haspopup`
  fornecidos pelo Radix; conteúdo `role="menu"`, itens `role="menuitem"` (via asChild+Link,
  Radix mantém a semântica); Enter/Space abre, setas navegam, Escape fecha, foco retorna ao
  trigger (herdados do Radix — testados na integração, não re-testados como unidade).
- Header: nav landmark `aria-label="Navegação principal"` (QLT-007), brand link, links reais,
  MobileNav acessível intacto (QLT-006).

## 10. QLT-005 / contagens previstas

```
QLT-005 baseline = 17 → pós-039 = 17 (nasce data-driven; nenhuma dívida nova; ABERTO)
QLT-006/007 VERIFIED preservados · QLT-011 preservado
Catálogo: UI 12 → 13 · site 8 → 9 · sections 32 · wrappers 2 · total 54 → 56
Rotas: 24 (nenhuma nova) · Playwright baseline: 57 testes / 114 execuções (111+3)
```

## 11. Test strategy (T4 — só lacunas reais)

Auditar cobertura existente primeiro; adicionar cobertura do novo Header via `/library/headers`:
render, brand, nav landmark, trigger visível, clique abre, links corretos, seleção navega,
Escape fecha, foco retorna, teclado abre/navega, mobile mantém os mesmos destinos, zero
overflow. **Armadilha documentada:** `DropdownMenuContent` do Radix renderiza em **portal** ao
final do body — o escopo por `ancestor::div[3]` do preview NÃO contém o menu aberto; usar
`getByRole('menu')`/`getByRole('menuitem', { name })` globais após abrir. Sem asserts de classes
Tailwind/pixels. Dual-project.

## 12. Arquivos previstos

- T2: `package.json` + `package-lock.json` (+1 dependência), `components/ui/dropdown-menu.tsx`
- T3: `components/site/headers/header-with-dropdown.tsx`, `app/library/headers/page.tsx`
- T4: `tests/smoke.spec.ts`
- T5: `QUALITY-REVIEW.md`, `docs/COMPONENT-CATALOG.md`, `docs/ROADMAP-1000-EVOLUTIONS.md`,
  `memory-bank/CURRENT-STATE.md`, `memory-bank/CHANGELOG.md` (DESIGN-SYSTEM/DECISIONS só se
  surgir convenção/decisão realmente nova)

## 13. Riscos

- Portal do Radix quebra escopo por ancestor em testes (mitigado em §11).
- Ordem dos previews: novo entry ao final preserva `.first()`/`.nth(1)` existentes.
- Dev server órfão na porta 3000 antes do Playwright (verificar antes de rodar).
- Compatibilidade React 19.2: Radix dropdown-menu suporta React 18/19; versão confirmada no
  registry na T2.
- Zero redesign, zero rota nova, zero segundo Header, 040 não iniciada, sem commit/push.
