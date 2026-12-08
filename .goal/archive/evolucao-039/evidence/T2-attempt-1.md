# Evidência T2 — Attempt 1 — DropdownMenu primitive (Radix)

Goal 039 · Task T2 · Attempt 1 · Builder: Strata Qwen3.8 Flash Next 256K

```
task_type: implementation
production_code_changed: true
tests_required: gates de qualidade (lint/build/typecheck/diff-check) — Playwright fica na T4
```

## 1. Dependência (versão verificada no registry ANTES de instalar)

```
$ npm view @radix-ui/react-dropdown-menu version
2.2.4
$ npm install @radix-ui/react-dropdown-menu@2.2.4
added 449 packages (deps transitivas do Radix: floating-ui, primitive, compose-refs,
context, id, use-controllable-state, use-effect-event, use-layout-effect, arrow,
dismissable-layer, portal, focus-scope, etc. — 75 entradas node_modules novas no lock)
```

`package.json`: `+ "@radix-ui/react-dropdown-menu": "^2.2.4"` (única linha adicionada).
`package-lock.json`: +1353/−65 (resolução das transitivas; nenhuma outra dependência
direta alterada). Versão NÃO adivinhada — confirmada no registry conforme acceptance.

## 2. Arquivo criado

`components/ui/dropdown-menu.tsx` — único arquivo de produção criado nesta task.

### Exports (exatamente os 7 aprovados na T1 — nenhum export sem consumer)

```
DropdownMenu            (Root)
DropdownMenuTrigger
DropdownMenuContent     (Portal + bg-popover/border/shadow-md/rounded-md/min-w/sideOffset/z-50)
DropdownMenuGroup
DropdownMenuLabel       (inset opcional)
DropdownMenuSeparator
DropdownMenuItem        (inset/variant default|destructive; asChild via Radix Slot)
```

Sem `CheckboxItem`/`RadioGroup`/`RadioItem`/`Sub`/`SubTrigger`/`SubContent`/`Shortcut` —
nenhum consumer (conforme auditoria T1 aprovada).

### Padrões consolidados (conforme T1 §2)

- `"use client"` (Radix exige — mesmo padrão de tabs.tsx/accordion.tsx);
- `React.ComponentProps<typeof DropdownMenuPrimitive.X>` em todos os wrappers;
- `data-slot` em todo export (`dropdown-menu`, `dropdown-menu-trigger`, etc.);
- `cn()` para merge de className;
- Tokens EXISTENTES apenas (`bg-popover`, `text-popover-foreground`, `border`, `accent`,
  `ring`, `shadow-md`, `destructive`) — zero tokens globais novos em globals.css;
- `focus-visible`/`outline-hidden` + `focus:bg-accent focus:text-accent-foreground` no Item
  (padrão shadcn/Radix);
- Transições protegidas por `motion-safe:` (convenção 012);
- `export { ... }` ao final (convenção do Lab);
- Comentário de cabeçalho documentando a evolução, a justificativa Client e a regra
  anti-inflação (primitive existe porque o HeaderWithDropdown da T3 o consome).

## 3. Gates (outputs reais com exit codes)

```
$ npx tsc --noEmit
(exit 0 — sem saída; zero erros de tipo)

$ npm run lint
> eslint
(exit 0 — zero erros, zero warnings; apenas aviso informativo de baseline-browser-mapping
não relacionado)

$ npm run build
Ô£ô Compiled successfully in 1690.1ms
(exit 0 — 24 rotas geradas, nenhuma perdida; /library/headers presente)

$ git diff --check
(exit 0 — sem whitespace errors)
```

## 4. Escopo respeitado

- Zero rota nova; zero Header novo (T3); zero teste novo (T4);
- `components/ui/` agora com 13 primitives (12 anteriores + dropdown-menu);
- Nenhum outro arquivo de produção alterado nesta task;
- Sem commit/push (política do projeto).

## EVIDENCE_REVIEWED (fontes lidas pelo Builder nesta task)

```
package.json
package-lock.json
components/ui/tabs.tsx
components/ui/accordion.tsx
app/globals.css
components/ui/dropdown-menu.tsx (criado nesta task)
```

## FINDINGS

Nenhum finding. Gates verdes; exports exatamente os aprovados; padrões consolidados
seguidos; dependência instalada na versão confirmada no registry.
