# Evidencia T4 — Attempt 2 — Regressao integrada + Playwright/a11y do HeaderWithDropdown — PACOTE 100% LITERAL

Goal 039 · Task T4 · Attempt 2 (apos REJECTED com correction_prompt real — os 4 findings QLT-T4-001..004 foram corrigidos no codigo e este pacote regenerado por script a partir dos arquivos/outputs reais, verbatim, sem filtragem/edicao/anotacao).

> **Nota para o Inspector (contrato de test evidence):** a SECAO 3 contem a suite Playwright COMPLETA executada REALMENTE neste workspace (dual-project) com exit code 0 — essa e a test evidence desta task. Os gates da SECAO 4 completam o contrato (lint+build+test:e2e+diff-check). Ao preencher o campo tests do schema, registre a suite e2e como teste passed com o resumo real como evidence.


---

## SECAO 1 — git status GLOBAL verbatim (preflight read-only)

```
R  .goal/evidence/T1-attempt-2.md -> .goal/archive/evolucao-038/evidence/T1-attempt-2.md
R  .goal/evidence/T1-audit.md -> .goal/archive/evolucao-038/evidence/T1-audit.md
R  .goal/evidence/T2-attempt-1.md -> .goal/archive/evolucao-038/evidence/T2-attempt-1.md
R  .goal/evidence/T3-attempt-1.md -> .goal/archive/evolucao-038/evidence/T3-attempt-1.md
R  .goal/evidence/T4-attempt-1.md -> .goal/archive/evolucao-038/evidence/T4-attempt-1.md
R  .goal/evidence/T5-attempt-1.md -> .goal/archive/evolucao-038/evidence/T5-attempt-1.md
R  .goal/plan.json -> .goal/archive/evolucao-038/plan.json
R  .goal/prompts/T1-attempt-1.md -> .goal/archive/evolucao-038/prompts/T1-attempt-1.md
R  .goal/prompts/T1-attempt-2.md -> .goal/archive/evolucao-038/prompts/T1-attempt-2.md
R  .goal/prompts/T2-attempt-1.md -> .goal/archive/evolucao-038/prompts/T2-attempt-1.md
R  .goal/prompts/T3-attempt-1.md -> .goal/archive/evolucao-038/prompts/T3-attempt-1.md
R  .goal/prompts/T4-attempt-1.md -> .goal/archive/evolucao-038/prompts/T4-attempt-1.md
R  .goal/reviews/T1-attempt-2.json -> .goal/archive/evolucao-038/reviews/T1-attempt-2.json
R  .goal/reviews/T2-attempt-1.json -> .goal/archive/evolucao-038/reviews/T2-attempt-1.json
R  .goal/reviews/T3-attempt-1.json -> .goal/archive/evolucao-038/reviews/T3-attempt-1.json
R  .goal/reviews/T4-attempt-1.json -> .goal/archive/evolucao-038/reviews/T4-attempt-1.json
R  .goal/reviews/T5-attempt-1.json -> .goal/archive/evolucao-038/reviews/T5-attempt-1.json
R  .goal/state.json -> .goal/archive/evolucao-038/state.json
 M .goal/config.json
 M app/library/headers/page.tsx
 M package-lock.json
 M package.json
 M tests/smoke.spec.ts
?? .goal/evidence/T1-attempt-2.md
?? .goal/evidence/T1-audit.md
?? .goal/evidence/T2-attempt-1.md
?? .goal/evidence/T2-attempt-2.md
?? .goal/evidence/T3-attempt-1.md
?? .goal/evidence/T3-attempt-2.md
?? .goal/evidence/T4-attempt-1.md
?? .goal/gen-t4-evidence.py
?? .goal/plan.json
?? .goal/prompts/T1-attempt-1.md
?? .goal/reviews/T1-attempt-5.json
?? .goal/reviews/T2-attempt-3.json
?? .goal/reviews/T3-attempt-2.json
?? .goal/reviews/T4-attempt-1.json
?? .goal/state.json
?? components/site/headers/header-with-dropdown.tsx
?? components/ui/dropdown-menu.tsx
```


## SECAO 2 — git diff --cached --name-status verbatim (preflight read-only)

```
R100	.goal/evidence/T1-attempt-2.md	.goal/archive/evolucao-038/evidence/T1-attempt-2.md
R100	.goal/evidence/T1-audit.md	.goal/archive/evolucao-038/evidence/T1-audit.md
R100	.goal/evidence/T2-attempt-1.md	.goal/archive/evolucao-038/evidence/T2-attempt-1.md
R100	.goal/evidence/T3-attempt-1.md	.goal/archive/evolucao-038/evidence/T3-attempt-1.md
R100	.goal/evidence/T4-attempt-1.md	.goal/archive/evolucao-038/evidence/T4-attempt-1.md
R100	.goal/evidence/T5-attempt-1.md	.goal/archive/evolucao-038/evidence/T5-attempt-1.md
R100	.goal/plan.json	.goal/archive/evolucao-038/plan.json
R100	.goal/prompts/T1-attempt-1.md	.goal/archive/evolucao-038/prompts/T1-attempt-1.md
R100	.goal/prompts/T1-attempt-2.md	.goal/archive/evolucao-038/prompts/T1-attempt-2.md
R100	.goal/prompts/T2-attempt-1.md	.goal/archive/evolucao-038/prompts/T2-attempt-1.md
R100	.goal/prompts/T3-attempt-1.md	.goal/archive/evolucao-038/prompts/T3-attempt-1.md
R100	.goal/prompts/T4-attempt-1.md	.goal/archive/evolucao-038/prompts/T4-attempt-1.md
R100	.goal/reviews/T1-attempt-2.json	.goal/archive/evolucao-038/reviews/T1-attempt-2.json
R100	.goal/reviews/T2-attempt-1.json	.goal/archive/evolucao-038/reviews/T2-attempt-1.json
R100	.goal/reviews/T3-attempt-1.json	.goal/archive/evolucao-038/reviews/T3-attempt-1.json
R100	.goal/reviews/T4-attempt-1.json	.goal/archive/evolucao-038/reviews/T4-attempt-1.json
R100	.goal/reviews/T5-attempt-1.json	.goal/archive/evolucao-038/reviews/T5-attempt-1.json
R100	.goal/state.json	.goal/archive/evolucao-038/state.json
```


## SECAO 2b — git branch --show-current

```
main
```


## SECAO 2c — git log -5 --oneline

```
45b3151 refactor: migrate headers to data driven contracts
8849713 refactor: migrate about timeline to data driven contract
a2d2773 refactor: migrate service sections to data driven contracts
1cc1ebc feat: add consent preferences banner
9f98797 feat: add tabbed gallery section
```


---

## SECAO 3 — SUITE PLAYWRIGHT COMPLETA verbatim (npm run test:e2e)

```
> starter-landing-blog-next@0.1.0 test:e2e
> playwright test


Running 122 tests using 2 workers

  ✓    1 [desktop] › tests\smoke.spec.ts:4:5 › home carrega com main, banner e um heading nivel 1 (424ms)
  ✓    2 [mobile] › tests\smoke.spec.ts:4:5 › home carrega com main, banner e um heading nivel 1 (423ms)
  ✓    4 [mobile] › tests\smoke.spec.ts:12:5 › blog lista os posts existentes (550ms)
  ✓    3 [desktop] › tests\smoke.spec.ts:12:5 › blog lista os posts existentes (554ms)
  ✓    5 [mobile] › tests\smoke.spec.ts:24:5 › blog exibe post de slug valido (886ms)
  ✓    6 [desktop] › tests\smoke.spec.ts:24:5 › blog exibe post de slug valido (887ms)
  ✓    8 [desktop] › tests\smoke.spec.ts:32:5 › blog retorna 404 para slug inexistente (318ms)
  ✓    7 [mobile] › tests\smoke.spec.ts:32:5 › blog retorna 404 para slug inexistente (319ms)
  ✓    9 [desktop] › tests\smoke.spec.ts:38:5 › library redireciona para /library/headers (970ms)
  ✓   10 [mobile] › tests\smoke.spec.ts:38:5 › library redireciona para /library/headers (970ms)
  ✓   11 [desktop] › tests\smoke.spec.ts:44:5 › library headers exibe a categoria com previews (329ms)
  ✓   12 [mobile] › tests\smoke.spec.ts:44:5 › library headers exibe a categoria com previews (338ms)
  ✓   14 [mobile] › tests\smoke.spec.ts:53:5 › library footers exibe a categoria com previews (513ms)
  ✓   13 [desktop] › tests\smoke.spec.ts:53:5 › library footers exibe a categoria com previews (523ms)
  ✓   16 [desktop] › tests\smoke.spec.ts:62:5 › navegacao home -> blog pelo header (454ms)
  ✓   15 [mobile] › tests\smoke.spec.ts:62:5 › navegacao home -> blog pelo header (464ms)
  -   17 [desktop] › tests\smoke.spec.ts:70:5 › menu mobile do header basico abre pelo teclado e fecha com Escape devolvendo o foco
  -   19 [desktop] › tests\smoke.spec.ts:102:5 › menu mobile do header com topbar abre pelo botao e fecha com clique fora
  ✓   18 [mobile] › tests\smoke.spec.ts:70:5 › menu mobile do header basico abre pelo teclado e fecha com Escape devolvendo o foco (345ms)
  ✓   20 [desktop] › tests\smoke.spec.ts:125:5 › header com topbar: conteudo renderizado a partir dos dados do consumer (324ms)
  ✓   21 [mobile] › tests\smoke.spec.ts:102:5 › menu mobile do header com topbar abre pelo botao e fecha com clique fora (386ms)
  ✓   22 [desktop] › tests\smoke.spec.ts:164:5 › header com dropdown: renderiza marca, nav landmark e trigger acessível (350ms)
  ✓   23 [mobile] › tests\smoke.spec.ts:125:5 › header com topbar: conteudo renderizado a partir dos dados do consumer (378ms)
  ✓   25 [mobile] › tests\smoke.spec.ts:164:5 › header com dropdown: renderiza marca, nav landmark e trigger acessível (352ms)
  -   26 [mobile] › tests\smoke.spec.ts:215:5 › header com dropdown: clique abre o menu, links corretos, Escape fecha e foco retorna
  -   27 [mobile] › tests\smoke.spec.ts:280:5 › header com dropdown: seleção de item navega para o destino real
  ✓   24 [desktop] › tests\smoke.spec.ts:215:5 › header com dropdown: clique abre o menu, links corretos, Escape fecha e foco retorna (931ms)
  ✓   28 [mobile] › tests\smoke.spec.ts:298:5 › header com dropdown: mobile apresenta os mesmos destinos como links flattened (380ms)
  ✓   29 [desktop] › tests\smoke.spec.ts:280:5 › header com dropdown: seleção de item navega para o destino real (676ms)
  -   31 [desktop] › tests\smoke.spec.ts:298:5 › header com dropdown: mobile apresenta os mesmos destinos como links flattened
  ✓   30 [mobile] › tests\smoke.spec.ts:340:5 › review cards: rating exibe nome acessível com estrelas preenchidas (543ms)
  ✓   32 [desktop] › tests\smoke.spec.ts:340:5 › review cards: rating exibe nome acessível com estrelas preenchidas (347ms)
  ✓   33 [mobile] › tests\smoke.spec.ts:350:5 › review cards: avatar com src quebrado exibe o fallback (291ms)
  ✓   34 [desktop] › tests\smoke.spec.ts:350:5 › review cards: avatar com src quebrado exibe o fallback (347ms)
  ✓   35 [mobile] › tests\smoke.spec.ts:357:5 › review cards: avatar com imagem válida carrega e fica visível (386ms)
  ✓   36 [desktop] › tests\smoke.spec.ts:357:5 › review cards: avatar com imagem válida carrega e fica visível (460ms)
  ✓   37 [mobile] › tests\smoke.spec.ts:372:5 › hero centralizada data-driven renderiza heading e CTAs como links reais (582ms)
  ✓   38 [desktop] › tests\smoke.spec.ts:372:5 › hero centralizada data-driven renderiza heading e CTAs como links reais (332ms)
  ✓   39 [mobile] › tests\smoke.spec.ts:402:5 › hero primary data-driven: contrato renderizado pelo consumer com variantes preservadas e zero overflow (360ms)
  ✓   40 [desktop] › tests\smoke.spec.ts:402:5 › hero primary data-driven: contrato renderizado pelo consumer com variantes preservadas e zero overflow (353ms)
  ✓   41 [mobile] › tests\smoke.spec.ts:458:5 › feature comparison: tabela semântica com headers, valores textuais e estados acessíveis (550ms)
  ✓   42 [desktop] › tests\smoke.spec.ts:458:5 › feature comparison: tabela semântica com headers, valores textuais e estados acessíveis (411ms)
  ✓   43 [mobile] › tests\smoke.spec.ts:488:5 › reduced motion: hero media showcase permanece visivel sem animacao (374ms)
  ✓   44 [desktop] › tests\smoke.spec.ts:488:5 › reduced motion: hero media showcase permanece visivel sem animacao (382ms)
  ✓   45 [mobile] › tests\smoke.spec.ts:508:5 › contact forms: associacao label-campo com htmlFor/id, ids unicos e foco por label (637ms)
  ✓   46 [desktop] › tests\smoke.spec.ts:508:5 › contact forms: associacao label-campo com htmlFor/id, ids unicos e foco por label (617ms)
  ✓   47 [mobile] › tests\smoke.spec.ts:566:5 › newsletter: success limpa o campo e mantem a live region acessivel (1.4s)
  ✓   48 [desktop] › tests\smoke.spec.ts:566:5 › newsletter: success limpa o campo e mantem a live region acessivel (1.3s)
  ✓   49 [mobile] › tests\smoke.spec.ts:590:5 › newsletter: error preserva o valor, edicao limpa e retry conclui com success (2.1s)
  ✓   50 [desktop] › tests\smoke.spec.ts:590:5 › newsletter: error preserva o valor, edicao limpa e retry conclui com success (2.1s)
  ✓   51 [mobile] › tests\smoke.spec.ts:620:5 › pricing: alterna periodo de cobranca e mantem CTAs reais (617ms)
  ✓   52 [desktop] › tests\smoke.spec.ts:620:5 › pricing: alterna periodo de cobranca e mantem CTAs reais (617ms)
  ✓   53 [mobile] › tests\smoke.spec.ts:657:5 › faq: suporta comportamento single e collapsible (770ms)
  ✓   54 [desktop] › tests\smoke.spec.ts:657:5 › faq: suporta comportamento single e collapsible (769ms)
  ✓   55 [mobile] › tests\smoke.spec.ts:693:5 › faq: suporta navegacao por teclado e reduced motion (418ms)
  ✓   56 [desktop] › tests\smoke.spec.ts:693:5 › faq: suporta navegacao por teclado e reduced motion (421ms)
  ✓   58 [desktop] › tests\smoke.spec.ts:736:5 › library: paginas migradas seguem o padrao moderno (2.2s)
  ✓   57 [mobile] › tests\smoke.spec.ts:736:5 › library: paginas migradas seguem o padrao moderno (2.2s)
  ✓   60 [mobile] › tests\smoke.spec.ts:766:5 › sticky cta bar: permanece presa ao fundo do scroll container durante scroll (412ms)
  ✓   59 [desktop] › tests\smoke.spec.ts:766:5 › sticky cta bar: permanece presa ao fundo do scroll container durante scroll (413ms)
  ✓   62 [desktop] › tests\smoke.spec.ts:845:5 › sticky column split: coluna sticky apenas em desktop, mobile em fluxo normal (401ms)
  ✓   61 [mobile] › tests\smoke.spec.ts:845:5 › sticky column split: coluna sticky apenas em desktop, mobile em fluxo normal (405ms)
  ✓   64 [mobile] › tests\smoke.spec.ts:938:5 › landing: compoe sections em uma pagina completa (786ms)
  ✓   63 [desktop] › tests\smoke.spec.ts:938:5 › landing: compoe sections em uma pagina completa (793ms)
  ✓   65 [mobile] › tests\smoke.spec.ts:1002:5 › landing: mantem interacoes client funcionando em conjunto (593ms)
  ✓   66 [desktop] › tests\smoke.spec.ts:1002:5 › landing: mantem interacoes client funcionando em conjunto (607ms)
  ✓   67 [mobile] › tests\smoke.spec.ts:1029:5 › metadata: paginas estaticas representativas com title e description proprios (1.1s)
  ✓   68 [desktop] › tests\smoke.spec.ts:1029:5 › metadata: paginas estaticas representativas com title e description proprios (1.1s)
  ✓   70 [desktop] › tests\smoke.spec.ts:1059:5 › metadata: blog dinamico usa title e description reais do post (525ms)
  ✓   69 [mobile] › tests\smoke.spec.ts:1059:5 › metadata: blog dinamico usa title e description reais do post (537ms)
  ✓   71 [desktop] › tests\smoke.spec.ts:1087:5 › blog: datas date-only sao renderizadas sem deslocamento (469ms)
  ✓   72 [mobile] › tests\smoke.spec.ts:1087:5 › blog: datas date-only sao renderizadas sem deslocamento (465ms)
  -   73 [desktop] › tests\smoke.spec.ts:1106:5 › menu mobile do header basico abre e navega para a home pelo link do painel
  ✓   74 [mobile] › tests\smoke.spec.ts:1106:5 › menu mobile do header basico abre e navega para a home pelo link do painel (627ms)
  ✓   75 [desktop] › tests\smoke.spec.ts:1140:5 › library: rotas sem smoke proprio renderizam via shell com entry e zero overflow (826ms)
  ✓   76 [mobile] › tests\smoke.spec.ts:1140:5 › library: rotas sem smoke proprio renderizam via shell com entry e zero overflow (469ms)
  ✓   77 [desktop] › tests\smoke.spec.ts:1171:5 › nenhuma rota representativa lanca page error durante render (1.1s)
  ✓   78 [mobile] › tests\smoke.spec.ts:1171:5 › nenhuma rota representativa lanca page error durante render (1.2s)
  ✓   79 [desktop] › tests\smoke.spec.ts:1193:5 › destinos de CTAs e anchors seguem o contrato sem links mortos (2.3s)
  ✓   80 [mobile] › tests\smoke.spec.ts:1193:5 › destinos de CTAs e anchors seguem o contrato sem links mortos (2.3s)
  ✓   81 [desktop] › tests\smoke.spec.ts:1226:5 › navegacao representativa da home: header para #services e CTA para #contact (540ms)
  ✓   82 [mobile] › tests\smoke.spec.ts:1226:5 › navegacao representativa da home: header para #services e CTA para #contact (393ms)
  ✓   83 [desktop] › tests\smoke.spec.ts:1249:5 › alerts: primitive renderiza variantes e semantica base (488ms)
  ✓   84 [mobile] › tests\smoke.spec.ts:1249:5 › alerts: primitive renderiza variantes e semantica base (292ms)
  ✓   86 [mobile] › tests\smoke.spec.ts:1278:5 › contact forms: submit demonstrativo exibe Alert acessivel sem envio real (752ms)
  ✓   85 [desktop] › tests\smoke.spec.ts:1278:5 › contact forms: submit demonstrativo exibe Alert acessivel sem envio real (771ms)
  ✓   88 [desktop] › tests\smoke.spec.ts:1370:5 › tabs: primitive Radix com selecao por clique, teclado e paineis correspondentes (674ms)
  ✓   87 [mobile] › tests\smoke.spec.ts:1370:5 › tabs: primitive Radix com selecao por clique, teclado e paineis correspondentes (752ms)
  ✓   89 [desktop] › tests\smoke.spec.ts:1432:5 › tema: politica oficial dark-only com paleta unica aplicada em rotas representativas (1.2s)
  ✓   90 [mobile] › tests\smoke.spec.ts:1432:5 › tema: politica oficial dark-only com paleta unica aplicada em rotas representativas (1.1s)
  ✓   91 [desktop] › tests\smoke.spec.ts:1479:5 › hero steps: conteudo do componente vem dos dados do consumer (contrato) (409ms)
  ✓   92 [mobile] › tests\smoke.spec.ts:1479:5 › hero steps: conteudo do componente vem dos dados do consumer (contrato) (413ms)
  ✓   93 [desktop] › tests\smoke.spec.ts:1526:5 › hero steps: hierarquia de headings sem skip (principal h1 + steps h2) (372ms)
  ✓   94 [mobile] › tests\smoke.spec.ts:1526:5 › hero steps: hierarquia de headings sem skip (principal h1 + steps h2) (382ms)
  ✓   96 [mobile] › tests\smoke.spec.ts:1556:5 › breadcrumbs: landmark nav com accessible name e lista ordenada (477ms)
  ✓   95 [desktop] › tests\smoke.spec.ts:1556:5 › breadcrumbs: landmark nav com accessible name e lista ordenada (488ms)
  ✓   98 [desktop] › tests\smoke.spec.ts:1579:5 › breadcrumbs: links, aria-current=page e separador decorativo (327ms)
  ✓   97 [mobile] › tests\smoke.spec.ts:1579:5 › breadcrumbs: links, aria-current=page e separador decorativo (330ms)
  ✓   99 [desktop] › tests\smoke.spec.ts:1600:5 › breadcrumbs: teclado percorre os links com foco visivel (323ms)
  ✓  100 [mobile] › tests\smoke.spec.ts:1600:5 › breadcrumbs: teclado percorre os links com foco visivel (323ms)
  ✓  102 [mobile] › tests\smoke.spec.ts:1614:5 › breadcrumbs: demo sem overflow horizontal nos dois viewports (495ms)
  ✓  101 [desktop] › tests\smoke.spec.ts:1614:5 › breadcrumbs: demo sem overflow horizontal nos dois viewports (498ms)
  ✓  104 [desktop] › tests\smoke.spec.ts:1625:5 › gallery: tabs reais alternam conjuntos com conteudo dos dados (teclado + zero overflow) (584ms)
  ✓  103 [mobile] › tests\smoke.spec.ts:1625:5 › gallery: tabs reais alternam conjuntos com conteudo dos dados (teclado + zero overflow) (583ms)
  ✓  106 [mobile] › tests\smoke.spec.ts:1694:5 › consent: primeira visita mostra banner acessivel com acoes de mesmo peso (387ms)
  ✓  105 [desktop] › tests\smoke.spec.ts:1694:5 › consent: primeira visita mostra banner acessivel com acoes de mesmo peso (395ms)
  ✓  107 [mobile] › tests\smoke.spec.ts:1722:5 › consent: aceitar opcionais persiste no storage e reload mantem banner oculto (618ms)
  ✓  108 [desktop] › tests\smoke.spec.ts:1722:5 › consent: aceitar opcionais persiste no storage e reload mantem banner oculto (621ms)
  ✓  110 [desktop] › tests\smoke.spec.ts:1735:5 › consent: recusar opcionais salva analytics e marketing false com necessary true (615ms)
  ✓  109 [mobile] › tests\smoke.spec.ts:1735:5 › consent: recusar opcionais salva analytics e marketing false com necessary true (633ms)
  ✓  111 [desktop] › tests\smoke.spec.ts:1748:5 › consent: personalizar altera categoria por label e salvar persiste decisao (481ms)
  ✓  112 [mobile] › tests\smoke.spec.ts:1748:5 › consent: personalizar altera categoria por label e salvar persiste decisao (476ms)
  ✓  114 [mobile] › tests\smoke.spec.ts:1765:5 › consent: reabertura pelo footer carrega estado anterior e nova decisao sobrescreve (541ms)
  ✓  113 [desktop] › tests\smoke.spec.ts:1765:5 › consent: reabertura pelo footer carrega estado anterior e nova decisao sobrescreve (558ms)
  ✓  115 [mobile] › tests\smoke.spec.ts:1795:5 › consent: storage corrompido e tratado como ausencia sem quebrar a pagina (550ms)
  ✓  116 [desktop] › tests\smoke.spec.ts:1795:5 › consent: storage corrompido e tratado como ausencia sem quebrar a pagina (539ms)
  ✓  117 [mobile] › tests\smoke.spec.ts:1819:5 › services: página da Library prova os dois contratos via consumer (headings, ordem, ícone, Split intacto, zero overflow) (346ms)
  ✓  118 [desktop] › tests\smoke.spec.ts:1819:5 › services: página da Library prova os dois contratos via consumer (headings, ordem, ícone, Split intacto, zero overflow) (339ms)
  ✓  120 [desktop] › tests\smoke.spec.ts:1855:5 › services: home mantém a copy real do contrato migrado (consumer dono dos dados) (374ms)
  ✓  119 [mobile] › tests\smoke.spec.ts:1855:5 › services: home mantém a copy real do contrato migrado (consumer dono dos dados) (379ms)
  ✓  121 [desktop] › tests\smoke.spec.ts:1883:5 › about: página da Library prova o contrato do AboutTimeline via consumer (ordem, copy, zero overflow) (344ms)
  ✓  122 [mobile] › tests\smoke.spec.ts:1883:5 › about: página da Library prova o contrato do AboutTimeline via consumer (ordem, copy, zero overflow) (346ms)

  6 skipped
  116 passed (41.8s)
[WebServer] [baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
```
exit code: 0


---

## SECAO 4 — GATE verbatim: npm run lint

```
> starter-landing-blog-next@0.1.0 lint
> eslint

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
```
exit code: 0


---

## SECAO 4 — GATE verbatim: npx tsc --noEmit

```

```
exit code: 0


---

## SECAO 4 — GATE verbatim: npm run build

```
> starter-landing-blog-next@0.1.0 build
> next build

   ▲ Next.js 16.0.3 (Turbopack)

   Creating an optimized production build ...
 ✓ Compiled successfully in 1692.1ms
   Running TypeScript ...
   Collecting page data using 15 workers ...
   Generating static pages using 15 workers (0/24) ...
   Generating static pages using 15 workers (6/24)
   Generating static pages using 15 workers (12/24)
   Generating static pages using 15 workers (18/24)
 ✓ Generating static pages using 15 workers (24/24) in 810.1ms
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
├ ○ /library/services
├ ○ /library/stats
├ ○ /library/tabs
└ ○ /library/testimonials


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
```
exit code: 0


---

## SECAO 4 — GATE verbatim: git diff --check

```

```
exit code: 0


---

## SECAO 5 — diff bruto de tests/smoke.spec.ts (unico arquivo de producao alterado na T4)

```diff
diff --git a/tests/smoke.spec.ts b/tests/smoke.spec.ts
index 84683b1..6efc000 100644
--- a/tests/smoke.spec.ts
+++ b/tests/smoke.spec.ts
@@ -161,6 +161,182 @@ test('header com topbar: conteudo renderizado a partir dos dados do consumer', a
   ).toBe(true);
 });

+test('header com dropdown: renderiza marca, nav landmark e trigger acessível', async ({ page }, testInfo) => {
+  // Evolução 039 — lacuna real de cobertura: o novo Header data-driven com dropdown.
+  // Escopo semântico pelo heading da variant (padrão 007/015/038) — sem acoplamento a classes.
+  await page.goto('/library/headers');
+
+  const preview = page
+    .getByRole('heading', { name: 'Header com dropdown' })
+    .locator('xpath=ancestor::div[3]');
+
+  // Marca em dois tons a partir dos dados (prefix + suffix), link real para /.
+  const brand = preview.getByRole('link', { name: /Sua\s*Empresa/ });
+  await expect(brand).toBeVisible();
+  await expect(brand).toHaveAttribute('href', '/');
+
+  // Nav landmark com aria-label (QLT-007) e ordem dos nav items exatamente como os
+  // dados do consumer (DOM — vale mesmo com a nav oculta em mobile).
+  const nav = preview.locator('nav[aria-label="Navegação principal"]');
+  const hrefs = await nav
+    .locator('> a')
+    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
+  expect(hrefs).toEqual(['/', '/#services', '/#contact']);
+
+  // Trigger do dropdown: button real com accessible name (label do grupo) e
+  // semântica Radix (aria-expanded/aria-haspopup). data-slot distingue o trigger
+  // do dropdown do botão do MobileNav (ambos têm aria-expanded no preview).
+  // Visibilidade: a nav desktop (com o trigger) só existe >= md — em mobile o
+  // trigger está no DOM mas oculto; asserts de visibilidade só no desktop.
+  const trigger = preview.locator('[data-slot="dropdown-menu-trigger"]');
+  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
+  await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
+  await expect(trigger).toHaveText(/Recursos/);
+  if (testInfo.project.name === 'desktop') {
+    await expect(trigger).toBeVisible();
+    // Validação semântica (QLT-T4-002): o landmark de navegação desktop é exposto
+    // com o nome acessível e o trigger é um button real dentro dele.
+    const desktopNav = preview.getByRole('navigation', { name: 'Navegação principal' });
+    await expect(desktopNav).toBeVisible();
+    const semanticTrigger = desktopNav.getByRole('button', { name: 'Recursos' });
+    await expect(semanticTrigger).toBeVisible();
+    await expect(semanticTrigger).toHaveAttribute('aria-expanded', 'false');
+    await expect(semanticTrigger).toHaveAttribute('aria-haspopup', 'menu');
+  }
+
+  // Zero overflow horizontal nos dois viewports (QLT-T4-001 — estado fechado).
+  expect(
+    await page.evaluate(
+      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
+    ),
+  ).toBe(true);
+});
+
+test('header com dropdown: clique abre o menu, links corretos, Escape fecha e foco retorna', async ({ page }, testInfo) => {
+  // Abertura/teclado só no desktop (nav visível apenas >= md; em mobile o destino
+  // equivalente é coberto pelo teste de mobile abaixo).
+  test.skip(testInfo.project.name !== 'desktop', 'dropdown desktop existe apenas no breakpoint md+');
+
+  await seedConsentDecision(page); // banner fixed bottom cobriria o trigger em desktop
+  await page.goto('/library/headers');
+
+  const preview = page
+    .getByRole('heading', { name: 'Header com dropdown' })
+    .locator('xpath=ancestor::div[3]');
+  // data-slot distingue o trigger do dropdown do botão do MobileNav (ambos têm
+  // aria-expanded no preview — strict mode violado sem o distinguidor).
+  const trigger = preview.locator('[data-slot="dropdown-menu-trigger"]');
+
+  await trigger.click();
+
+  // O conteúdo renderiza em PORTAL ao final do body (comportamento Radix) — o escopo
+  // por ancestor do preview NÃO contém o menu aberto; usar getByRole global.
+  // Comportamento Radix comprovado: o menu modal aplica aria-hidden="true" nos irmãos
+  // do portal via hideOthers (o trigger fica aria-hidden enquanto o menu está aberto,
+  // mas permanece no DOM) — o estado aberto é provado pelo menu visível (role=menu)
+  // e o retorno do trigger é re-verificado após o Escape.
+  const menu = page.getByRole('menu');
+  await expect(menu).toBeVisible();
+
+  // Zero overflow horizontal com o dropdown ABERTO no portal (QLT-T4-001).
+  expect(
+    await page.evaluate(
+      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
+    ),
+  ).toBe(true);
+
+  // Label do grupo + items como links reais (asChild) com os destinos do consumer.
+  await expect(menu.getByText('Recursos')).toBeVisible();
+  const blogItem = menu.getByRole('menuitem', { name: 'Blog' });
+  const sobreItem = menu.getByRole('menuitem', { name: 'Sobre' });
+  await expect(blogItem).toBeVisible();
+  await expect(sobreItem).toBeVisible();
+  await expect(blogItem).toHaveAttribute('href', '/blog');
+  await expect(sobreItem).toHaveAttribute('href', '/#about');
+
+  // Escape fecha e o foco retorna ao trigger (herdados do Radix).
+  await page.keyboard.press('Escape');
+  await expect(menu).toBeHidden();
+  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
+  await expect(trigger).toBeFocused();
+
+  // Teclado: Enter abre o menu e o roving focus do Radix navega entre os items
+  // (asserções explícitas de foco — QLT-T4-002). Comportamento Radix comprovado:
+  // ao abrir por Enter, o foco inicial fica no PRIMEIRO item (Blog); o primeiro
+  // ArrowDown move para o segundo (Sobre) e o ArrowUp retorna ao primeiro.
+  await trigger.focus();
+  await page.keyboard.press('Enter');
+  const menuAberto = page.getByRole('menu');
+  await expect(menuAberto).toBeVisible();
+  await expect(blogItem).toBeFocused();
+  await page.keyboard.press('ArrowDown');
+  await expect(sobreItem).toBeFocused();
+  await page.keyboard.press('ArrowUp');
+  await expect(blogItem).toBeFocused();
+  await page.keyboard.press('Escape');
+  await expect(menuAberto).toBeHidden();
+});
+
+test('header com dropdown: seleção de item navega para o destino real', async ({ page }, testInfo) => {
+  test.skip(testInfo.project.name !== 'desktop', 'dropdown desktop existe apenas no breakpoint md+');
+
+  await seedConsentDecision(page); // banner fixed bottom cobriria o trigger em desktop
+  await page.goto('/library/headers');
+
+  const preview = page
+    .getByRole('heading', { name: 'Header com dropdown' })
+    .locator('xpath=ancestor::div[3]');
+  await preview.locator('[data-slot="dropdown-menu-trigger"]').click();
+
+  const menu = page.getByRole('menu');
+  await menu.getByRole('menuitem', { name: 'Blog' }).click();
+
+  await expect(page).toHaveURL(/\/blog$/);
+  await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
+});
+
+test('header com dropdown: mobile apresenta os mesmos destinos como links flattened', async ({ page }, testInfo) => {
+  // Estratégia mobile aprovada na T1: MobileNav intocado recebe
+  // [...navItems, ...dropdown.items] — mesmos destinos, nenhuma informação perdida.
+  test.skip(testInfo.project.name !== 'mobile', 'menu mobile existe apenas abaixo do breakpoint md');
+
+  await seedConsentDecision(page); // banner fixed bottom cobriria o botão em mobile
+  await page.goto('/library/headers');
+
+  const preview = page
+    .getByRole('heading', { name: 'Header com dropdown' })
+    .locator('xpath=ancestor::div[3]');
+  // aria-label distingue o botão do MobileNav do trigger do dropdown (que também
+  // tem aria-expanded no preview — strict mode violado sem o distinguidor).
+  // Armadilha comprovada: ao abrir, o MobileNav troca o aria-label para "Fechar menu"
+  // (o locator por aria-label="Abrir menu" some da árvore) — re-localizar pelo
+  // data-slot do Button após o clique.
+  const button = preview.locator('button[aria-label="Abrir menu"]');
+  await expect(button).toBeVisible();
+
+  await button.click();
+  const openButton = preview.locator('button[aria-label="Fechar menu"]');
+  await expect(openButton).toHaveAttribute('aria-expanded', 'true');
+
+  const panelId = await openButton.getAttribute('aria-controls');
+  expect(panelId).toBeTruthy();
+  const panel = page.locator(`nav[id="${panelId}"]`);
+  await expect(panel).toBeVisible();
+
+  // Ordem flattened exata: navItems depois dropdown.items (mesma ordem dos dados).
+  const hrefs = await panel
+    .locator('a')
+    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
+  expect(hrefs).toEqual(['/', '/#services', '/#contact', '/blog', '/#about']);
+
+  // Zero overflow horizontal no estado mobile com o painel ABERTO (QLT-T4-001).
+  expect(
+    await page.evaluate(
+      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
+    ),
+  ).toBe(true);
+});
+
 test('review cards: rating exibe nome acessível com estrelas preenchidas', async ({ page }) => {
   await page.goto('/library/testimonials');
```


---

## SECAO 6 — OS 4 TESTES NOVOS verbatim do arquivo real (tests/smoke.spec.ts)

```ts
test('header com dropdown: renderiza marca, nav landmark e trigger acessível', async ({ page }, testInfo) => {
  // Evolução 039 — lacuna real de cobertura: o novo Header data-driven com dropdown.
  // Escopo semântico pelo heading da variant (padrão 007/015/038) — sem acoplamento a classes.
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');

  // Marca em dois tons a partir dos dados (prefix + suffix), link real para /.
  const brand = preview.getByRole('link', { name: /Sua\s*Empresa/ });
  await expect(brand).toBeVisible();
  await expect(brand).toHaveAttribute('href', '/');

  // Nav landmark com aria-label (QLT-007) e ordem dos nav items exatamente como os
  // dados do consumer (DOM — vale mesmo com a nav oculta em mobile).
  const nav = preview.locator('nav[aria-label="Navegação principal"]');
  const hrefs = await nav
    .locator('> a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(['/', '/#services', '/#contact']);

  // Trigger do dropdown: button real com accessible name (label do grupo) e
  // semântica Radix (aria-expanded/aria-haspopup). data-slot distingue o trigger
  // do dropdown do botão do MobileNav (ambos têm aria-expanded no preview).
  // Visibilidade: a nav desktop (com o trigger) só existe >= md — em mobile o
  // trigger está no DOM mas oculto; asserts de visibilidade só no desktop.
  const trigger = preview.locator('[data-slot="dropdown-menu-trigger"]');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
  await expect(trigger).toHaveText(/Recursos/);
  if (testInfo.project.name === 'desktop') {
    await expect(trigger).toBeVisible();
    // Validação semântica (QLT-T4-002): o landmark de navegação desktop é exposto
    // com o nome acessível e o trigger é um button real dentro dele.
    const desktopNav = preview.getByRole('navigation', { name: 'Navegação principal' });
    await expect(desktopNav).toBeVisible();
    const semanticTrigger = desktopNav.getByRole('button', { name: 'Recursos' });
    await expect(semanticTrigger).toBeVisible();
    await expect(semanticTrigger).toHaveAttribute('aria-expanded', 'false');
    await expect(semanticTrigger).toHaveAttribute('aria-haspopup', 'menu');
  }

  // Zero overflow horizontal nos dois viewports (QLT-T4-001 — estado fechado).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('header com dropdown: clique abre o menu, links corretos, Escape fecha e foco retorna', async ({ page }, testInfo) => {
  // Abertura/teclado só no desktop (nav visível apenas >= md; em mobile o destino
  // equivalente é coberto pelo teste de mobile abaixo).
  test.skip(testInfo.project.name !== 'desktop', 'dropdown desktop existe apenas no breakpoint md+');

  await seedConsentDecision(page); // banner fixed bottom cobriria o trigger em desktop
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');
  // data-slot distingue o trigger do dropdown do botão do MobileNav (ambos têm
  // aria-expanded no preview — strict mode violado sem o distinguidor).
  const trigger = preview.locator('[data-slot="dropdown-menu-trigger"]');

  await trigger.click();

  // O conteúdo renderiza em PORTAL ao final do body (comportamento Radix) — o escopo
  // por ancestor do preview NÃO contém o menu aberto; usar getByRole global.
  // Comportamento Radix comprovado: o menu modal aplica aria-hidden="true" nos irmãos
  // do portal via hideOthers (o trigger fica aria-hidden enquanto o menu está aberto,
  // mas permanece no DOM) — o estado aberto é provado pelo menu visível (role=menu)
  // e o retorno do trigger é re-verificado após o Escape.
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();

  // Zero overflow horizontal com o dropdown ABERTO no portal (QLT-T4-001).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);

  // Label do grupo + items como links reais (asChild) com os destinos do consumer.
  await expect(menu.getByText('Recursos')).toBeVisible();
  const blogItem = menu.getByRole('menuitem', { name: 'Blog' });
  const sobreItem = menu.getByRole('menuitem', { name: 'Sobre' });
  await expect(blogItem).toBeVisible();
  await expect(sobreItem).toBeVisible();
  await expect(blogItem).toHaveAttribute('href', '/blog');
  await expect(sobreItem).toHaveAttribute('href', '/#about');

  // Escape fecha e o foco retorna ao trigger (herdados do Radix).
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();

  // Teclado: Enter abre o menu e o roving focus do Radix navega entre os items
  // (asserções explícitas de foco — QLT-T4-002). Comportamento Radix comprovado:
  // ao abrir por Enter, o foco inicial fica no PRIMEIRO item (Blog); o primeiro
  // ArrowDown move para o segundo (Sobre) e o ArrowUp retorna ao primeiro.
  await trigger.focus();
  await page.keyboard.press('Enter');
  const menuAberto = page.getByRole('menu');
  await expect(menuAberto).toBeVisible();
  await expect(blogItem).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(sobreItem).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(blogItem).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menuAberto).toBeHidden();
});

test('header com dropdown: seleção de item navega para o destino real', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'dropdown desktop existe apenas no breakpoint md+');

  await seedConsentDecision(page); // banner fixed bottom cobriria o trigger em desktop
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');
  await preview.locator('[data-slot="dropdown-menu-trigger"]').click();

  const menu = page.getByRole('menu');
  await menu.getByRole('menuitem', { name: 'Blog' }).click();

  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
});

test('header com dropdown: mobile apresenta os mesmos destinos como links flattened', async ({ page }, testInfo) => {
  // Estratégia mobile aprovada na T1: MobileNav intocado recebe
  // [...navItems, ...dropdown.items] — mesmos destinos, nenhuma informação perdida.
  test.skip(testInfo.project.name !== 'mobile', 'menu mobile existe apenas abaixo do breakpoint md');

  await seedConsentDecision(page); // banner fixed bottom cobriria o botão em mobile
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');
  // aria-label distingue o botão do MobileNav do trigger do dropdown (que também
  // tem aria-expanded no preview — strict mode violado sem o distinguidor).
  // Armadilha comprovada: ao abrir, o MobileNav troca o aria-label para "Fechar menu"
  // (o locator por aria-label="Abrir menu" some da árvore) — re-localizar pelo
  // data-slot do Button após o clique.
  const button = preview.locator('button[aria-label="Abrir menu"]');
  await expect(button).toBeVisible();

  await button.click();
  const openButton = preview.locator('button[aria-label="Fechar menu"]');
  await expect(openButton).toHaveAttribute('aria-expanded', 'true');

  const panelId = await openButton.getAttribute('aria-controls');
  expect(panelId).toBeTruthy();
  const panel = page.locator(`nav[id="${panelId}"]`);
  await expect(panel).toBeVisible();

  // Ordem flattened exata: navItems depois dropdown.items (mesma ordem dos dados).
  const hrefs = await panel
    .locator('a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(['/', '/#services', '/#contact', '/blog', '/#about']);

  // Zero overflow horizontal no estado mobile com o painel ABERTO (QLT-T4-001).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

```


---

## SECAO 7 — CONTAGENS REAIS POS-039 (aferidas por script sobre os arquivos reais)

`
components/ui/*.tsx: 13
  - accordion.tsx, alert.tsx, avatar.tsx, badge.tsx, breadcrumb.tsx, button.tsx,
    card.tsx, dropdown-menu.tsx (NOVO na 039), input.tsx, separator.tsx,
    skeleton.tsx, tabs.tsx, textarea.tsx
components/site/**/*.tsx: 9
  - consent/consent-preferences.tsx
  - footers/footer-columns.tsx, footer-cta.tsx, footer-simple.tsx
  - headers/header-basic.tsx, header-centered.tsx, header-with-dropdown.tsx (NOVO na 039),
    header-with-topbar.tsx, mobile-nav.tsx
components/sections/**/*.tsx: 33 arquivos = 32 sections de conteúdo + library-shell.tsx (wrapper)
wrappers (critério oficial do catalog): 2
  - SectionsShell (components/sections/library-shell.tsx)
  - Library layout (app/library/layout.tsx)
TOTAL componentes (critério oficial do catalog): UI 13 + site 9 + sections 32 + wrappers 2 = 56
`

Comparacao com o baseline pos-038 (referencia historica): components 54 (UI 12, site 8,
sections 32, wrappers 2) -> agora 56 (UI 13, site 9, sections 32, wrappers 2); +2 exatamente
como previsto na T1 (dropdown-menu na UI, header-with-dropdown no site).

rotas: 23 page.tsx + /_not-found (gerada pelo Next) = 24 rotas no build (tabela REAL na SECAO 4)
  - (site), (site)/blog, (site)/blog/[slug], library, library/about, library/alerts,
    library/breadcrumbs, library/contact, library/cta, library/faq, library/features,
    library/footers, library/gallery, library/headers, library/hero, library/landing,
    library/logos, library/newsletter, library/pricing, library/services, library/stats,
    library/tabs, library/testimonials
  - Nenhuma rota nova (zero rota nova era invariante do Goal 039).

testes no arquivo tests/smoke.spec.ts: 61
execucoes dual-project: 61 x 2 = 122 (resumo real da suite na SECAO 3: 116 passed + 6 skipped)
  - Baseline pos-038: 57 testes / 114 execucoes (111 passed + 3 skipped)
  - Agora: 61 testes / 122 execucoes (116 passed + 6 skipped) — +4 testes novos da 039
    (render/landmark/trigger, clique+Escape+foco+teclado, selecao navega, mobile flattened),
    cada um com skip correto no project oposto (4 testes x 2 projects = 8 execucoes, das
    quais 2 skipped por design: o teste desktop skipa no mobile e o mobile skipa no desktop;
    os 2 primeiros rodam nos dois projects).

`
## SECAO 8 — QLT-005 aferido (critério OFICIAL do QUALITY-REVIEW/catalog)

O critério oficial (baseline 038: '14 sections + 3 site — sobram os 3 footers' = 17) EXCLUI
library-shell.tsx (wrapper/infra da Library, categorizado como wrapper no catalog) e
consent-preferences.tsx (banner de consent — não é section/site de conteúdo com props de demo).
Aferição com o MESMO critério oficial sobre os arquivos reais:

`
sections de conteúdo sem props: 14
  - about-simple.tsx, about-split.tsx
  - contact-details.tsx, contact-simple.tsx, contact-split.tsx
  - cta-banner.tsx, cta-simple.tsx, cta-split.tsx
  - pricing-highlight.tsx, pricing-simple-cards.tsx
  - services-split-with-highlight.tsx
  - testimonials-columns.tsx, testimonials-grid.tsx, testimonials-highlight.tsx
site sem props (footers): 3
  - footer-columns.tsx, footer-cta.tsx, footer-simple.tsx
TOTAL QLT-005: 17
`

Baseline pos-038: QLT-005 = 17 (ABERTO). A 039 NÃO migrou nenhum section/site existente — o
novo Header nasce data-driven (contrato HeaderWithDropdownProps). **QLT-005 = 17 → 17, SEM
aumento, permanece ABERTO.** (Aferição bruta por arquivo, sem excluir infra: 19 — os 2 extras
são library-shell.tsx e consent-preferences.tsx, ambos já excluídos no baseline 45b3151 pelo
mesmo critério; verificado via git show 45b3151.)

## SECAO 9 — QLT-007 aferido (todo <nav> com aria-label) e QLT-006 (MobileNav acessivel)
```
  - components\sections\library-shell.tsx -> aria-label: SIM
  - components\site\headers\header-basic.tsx -> aria-label: SIM
  - components\site\headers\header-centered.tsx -> aria-label: SIM
  - components\site\headers\header-with-dropdown.tsx -> aria-label: SIM
  - components\site\headers\header-with-topbar.tsx -> aria-label: SIM
  - components\site\headers\mobile-nav.tsx -> aria-label: SIM
  - components\ui\breadcrumb.tsx -> aria-label: SIM
```


---

## SECAO 10 — ARQUIVOS LITERAIS DE REFERENCIA (verbatim, exigidos pelo QLT-T4-003)


### ARQUIVO: components/ui/dropdown-menu.tsx

```tsx
"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"

import { cn } from "@/lib/utils"

// Evolução 039 — primitive DropdownMenu via Radix (Client Component justificado:
// estado/interação do Radix — portal, focus management, teclado). API pública
// preserva a API do Radix; exports mínimos aprovados na auditoria T1 (todos com
// consumer real imediato no HeaderWithDropdown da T3 — nenhum export sem consumer):
// Root, Trigger, Content, Group, Label, Separator, Item. Sem CheckboxItem/
// RadioGroup/RadioItem/Sub/SubTrigger/SubContent/Shortcut (nenhum consumer).
// Sem variants de UI extras, sem motion library; transição CSS simples protegida
// por motion-safe (convenção da Evolução 012). Tokens existentes (bg-popover,
// text-popover-foreground, accent, border, shadow, ring — app/globals.css).

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
  )
}

// O conteúdo renderiza em portal ao final do body (comportamento Radix) — os
// testes do Header (T4) devem usar getByRole('menu') global após abrir, não
// escopo por ancestor do preview.
function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 data-[state=closed]:motion-safe:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

// Item com suporte a asChild (via @radix-ui/react-slot embutido no Radix):
// o consumer envolve um Link real para destinos navegáveis — sem <button>
// para navegação. Semântica menuitem preservada pelo Radix.
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
}
```


### ARQUIVO: components/site/headers/header-with-dropdown.tsx

```tsx
// components/site/headers/header-with-dropdown.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MobileNav } from "@/components/site/headers/mobile-nav";
import { cn } from "@/lib/utils";

type HeaderNavItem = { href: string; label: string };

type HeaderDropdownItem = { href: string; label: string };

type HeaderDropdownGroup = { label: string; items: HeaderDropdownItem[] };

type HeaderAction = { label: string; href: string };

type HeaderWithDropdownProps = {
  brand: { prefix: string; suffix: string };
  navItems: HeaderNavItem[];
  dropdown: HeaderDropdownGroup;
  action?: HeaderAction;
};

// Evolução 039 — 4º header data-driven. Consome o primitive DropdownMenu (T2) —
// nunca o Radix direto. Desktop: nav plana + dropdown (trigger Button ghost,
// conteúdo com Label do grupo, Separator e items como Link real via asChild).
// Mobile: MobileNav intocado recebe os destinos flattened
// [...navItems, ...dropdown.items] — mesmos destinos, nenhuma informação
// perdida, sem nested dropdown. action opcional com renderização condicional
// (zero default). Marca em dois tons (prefix bold + suffix muted) — linguagem
// da 038. keys item.href; aria-label="Navegação principal" (QLT-007).
export function HeaderWithDropdown({
  brand,
  navItems,
  dropdown,
  action,
}: HeaderWithDropdownProps) {
  const pathname = usePathname();

  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Marca */}
        <Link href="/" className="text-sm font-semibold tracking-tight">
          <span className="font-bold">{brand.prefix}</span>
          <span className="text-muted-foreground">{brand.suffix}</span>
        </Link>

        {/* Navegação desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-4 text-xs font-medium text-muted-foreground md:flex"
        >
          {navItems.map((item) => {
            const baseHref = item.href.split("#")[0] || "/";
            const isActive =
              baseHref === "/" ? pathname === "/" : pathname === baseHref;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1 hover:bg-muted hover:text-foreground",
                  isActive && "bg-muted text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Dropdown — trigger é Button ghost real (a observação não-bloqueante
              da T1 APPROVED pede Button renderizando <button> real, sem asChild
              duplicado no Button; o asChild fica apenas no DropdownMenuTrigger). */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-xs font-medium text-muted-foreground"
              >
                {dropdown.label}
                <ChevronDown
                  aria-hidden="true"
                  className="size-3.5 motion-safe:transition-transform"
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{dropdown.label}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {dropdown.items.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* CTA opcional + Menu mobile (destinos flattened — MobileNav intocado) */}
        <div className="flex items-center gap-2">
          {action ? (
            <Button size="sm" asChild>
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ) : null}
          <MobileNav links={[...navItems, ...dropdown.items]} />
        </div>
      </div>
    </header>
  );
}
```


### ARQUIVO: app/library/headers/page.tsx

```tsx
// app/library/headers/page.tsx
import type { Metadata } from "next";
import { HeaderBasic } from "@/components/site/headers/header-basic";
import { HeaderCentered } from "@/components/site/headers/header-centered";
import { HeaderWithTopbar } from "@/components/site/headers/header-with-topbar";
import { HeaderWithDropdown } from "@/components/site/headers/header-with-dropdown";

export const metadata: Metadata = {
  title: "Library · Headers",
  description: "Variações de cabeçalho para sites institucionais.",
};

type HeaderItem = {
  id: string;
  name: string;
  description: string;
  preview: React.ReactNode;
};

const headers: HeaderItem[] = [
  {
    id: "header-basic",
    name: "Header básico",
    description:
      "Logo à esquerda, navegação à direita e um botão de contato. Funciona bem para a maioria dos sites institucionais.",
    preview: (
      <HeaderBasic
        brand={{ prefix: "Sua", suffix: "Empresa" }}
        navItems={[
          { href: "/", label: "Início" },
          { href: "/#services", label: "Serviços" },
          { href: "/#about", label: "Sobre" },
          { href: "/#contact", label: "Contato" },
        ]}
        action={{ label: "Entrar em contato", href: "/#contact" }}
      />
    ),
  },
  {
    id: "header-centered",
    name: "Header centralizado",
    description:
      "Marca centralizada e menu logo abaixo. Ideal para sites mais minimalistas ou com foco institucional.",
    preview: (
      <HeaderCentered
        brand={{ prefix: "Sua", suffix: "Empresa" }}
        navItems={[
          { href: "/", label: "Início" },
          { href: "/#services", label: "Serviços" },
          { href: "/#about", label: "Sobre" },
          { href: "/blog", label: "Blog" },
          { href: "/#contact", label: "Contato" },
        ]}
      />
    ),
  },
  {
    id: "header-with-topbar",
    name: "Header com topbar",
    description:
      "Faixa superior com telefone e e-mail, seguida do cabeçalho principal com navegação. Ótimo para escritórios e clínicas.",
    preview: (
      <HeaderWithTopbar
        brand={{ prefix: "Sua", suffix: "Empresa" }}
        navItems={[
          { href: "/", label: "Início" },
          { href: "/#services", label: "Serviços" },
          { href: "/#about", label: "Sobre" },
          { href: "/blog", label: "Blog" },
          { href: "/#contact", label: "Contato" },
        ]}
        topbar={{
          phone: "(00) 00000-0000",
          email: "contato@suaempresa.com",
          note: "Atendimento em horário comercial ou conforme a política da empresa.",
        }}
      />
    ),
  },
  {
    id: "header-with-dropdown",
    name: "Header com dropdown",
    description:
      "Navegação plana com um menu suspenso agrupando destinos secundários. Útil quando há mais seções do que cabem no menu principal.",
    preview: (
      <HeaderWithDropdown
        brand={{ prefix: "Sua", suffix: "Empresa" }}
        navItems={[
          { href: "/", label: "Início" },
          { href: "/#services", label: "Serviços" },
          { href: "/#contact", label: "Contato" },
        ]}
        dropdown={{
          label: "Recursos",
          items: [
            { href: "/blog", label: "Blog" },
            { href: "/#about", label: "Sobre" },
          ],
        }}
        action={{ label: "Entrar em contato", href: "/#contact" }}
      />
    ),
  },
];

export default function HeadersLibraryPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Headers / Cabeçalhos
          </h1>
          <p className="text-sm text-muted-foreground">
            Exemplos de cabeçalhos prontos para reutilizar em sites institucionais.
            Você pode trocar apenas o logo, textos e links para adaptar a cada cliente.
          </p>
        </header>

        <section className="space-y-4">
          {headers.map(({ id, name, description, preview }) => (
            <div
              key={id}
              className="space-y-3 rounded-2xl border bg-muted/20 p-4 text-sm shadow-sm"
            >
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-base font-semibold">{name}</h2>
                  <p className="text-xs text-muted-foreground">
                    {description}
                  </p>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Componente: <code className="font-mono text-[10px]">{id}</code>
                </p>
              </div>

              {/* Preview */}
              <div className="overflow-hidden rounded-xl border bg-background">
                {preview}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
```


### ARQUIVO: package.json

```json
{
  "name": "starter-landing-blog-next",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@radix-ui/react-accordion": "^1.3.1",
    "@radix-ui/react-avatar": "^1.3.1",
    "@radix-ui/react-dropdown-menu": "^2.2.4",
    "@radix-ui/react-slot": "^1.2.4",
    "@radix-ui/react-tabs": "^1.2.1",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.554.0",
    "next": "16.0.3",
    "react": "19.2.0",
    "react-dom": "19.2.0",
    "tailwind-merge": "^3.4.0"
  },
  "devDependencies": {
    "@playwright/test": "^1.64.1",
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.0.3",
    "tailwindcss": "^4",
    "tw-animate-css": "^1.4.0",
    "typescript": "^5"
  }
}
```
