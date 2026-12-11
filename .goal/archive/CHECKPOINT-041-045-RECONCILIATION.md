# CHECKPOINT 041–045 — Registro de Regularização do Histórico Operacional

> Documento de reconciliação operacional. **Não é uma review do Inspector.** Não contém
> vereditos, fingerprints novos ou chamadas ao provedor. Registra exclusivamente o estado
> verificado durante a regularização autorizada pelo arquiteto em 2026-12-11.

## 1. Commits relacionados

| Commit | Evolução | Situação |
|---|---|---|
| `2d0e7ac` | 040 (baseline anterior) | publicado |
| `260c38a` | 041 — Pricing Composition | publicado (`origin/main`) |
| `a647650` | 042 — Contact Composition | local (não publicado) |
| `cf35fd9` | 043 — About Composition | local (não publicado) |
| `5a22f81` | 044 — Services Composition | local (não publicado) |
| `11339cb` | 045 — Blog article layout | local (não publicado, HEAD) |

Intervalo auditado: `2d0e7ac..HEAD` (041–045). `origin/main` = `260c38a`. HEAD = `11339cb`.
Divergência no preflight: 0 atrás / 4 à frente. Staging vazio. Nenhuma alteração fora de `.goal/`.

## 2. Tasks concluídas

25 tasks concluídas (5 goals × 5 tasks T1–T5), todas com status `COMPLETED` nos states
arquivados. Goal 045 finalizado em `2026-12-10T18:03:22Z`.

## 3. Tentativas registradas nos states

52 tentativas somadas nos states dos 5 goals (campo `attempts` por task):

| Goal | T1 | T2 | T3 | T4 | T5 | Total |
|---|---|---|---|---|---|---|
| 041 | 3 | 4 | 2 | 1 | 1 | 11 |
| 042 | 1 | 1 | 2 | 2 | 2 | 8 |
| 043 | 1 | 1 | 2 | 2 | 5 | 11 |
| 044 | 1 | 1 | 2 | 2 | 3 | 9 |
| 045 | 3 | 2 | 2 | 1 | 5 | 13 |
| **Total** | | | | | | **52** |

## 4. Chamadas registradas no ledger

52 chamadas no ledger global (`review-usage.json`) para os 5 goals (goal_id recalculado
como `sha256[:16]` do campo `goal`, já que os states 041–044 não gravam `goal_id`):

| Goal | goal_id | Chamadas (ledger) |
|---|---|---|
| 041 | `09daa1d1bbf81cef` | 10 |
| 042 | `7aed6cf7b10fc3c9` | 9 |
| 043 | `00bc7af9f4e62a74` | 11 |
| 044 | `fec5d5cb611b9444` | 9 |
| 045 | `427d85ee8d91fdd4` | 13 |
| **Total** | | **52** |

## 5. Diferenças entre tentativas e chamadas

O total coincide (52 = 52), mas há diferenças por goal que refletem a distinção entre
**tentativa do Controller** (cada `submit` incrementa `attempts`, mesmo quando o gate local
bloqueia sem chamar o provedor) e **chamada efetiva ao Inspector** (linha no ledger):

- **041**: attempts=11, ledger=10 (diff +1). A diferença concentra-se em T2: a reaplicação
  manual (`T2-attempt-3-reapplied.json`) incrementou `attempts` para 4, mas **não consumiu
  chamada ao provedor** (ledger T2 = 3). Reaplicação autorizada, sem nova chamada.
- **042**: attempts=8, ledger=9 (diff −1). A diferença concentra-se em T1: o ledger registra
  **2 chamadas** (17:22:58 e 17:27:04, ambas `attempt=1`) para **1 tentativa/1 review**
  (`T1-attempt-1.json`, APPROVED). **Causa não comprovada** — o ledger não guarda payload nem
  motivo de retry. Possíveis hipóteses (não confirmadas): retry de transporte, re-execução
  manual, ou duplicação de registro. **Não se atribui causa.**
- **043, 044, 045**: attempts == ledger (diff 0).

## 6. Reaplicação autorizada da 041 T2

- Review original `T2-attempt-3.json`: `verdict=PENDING_GATE`, `inspector_verdict=PASS`,
  `persisted_by=gate-blocked-payload-preservation`, fingerprint `dfbcb73b...`.
- Review reaplicada `T2-attempt-3-reapplied.json`: `verdict=APPROVED`,
  `reapplied_from="T2-attempt-3.json (PENDING_GATE, inspector_verdict PASS)"`,
  `reapplied_reason` documenta gate corrigido (`test_policy=deferred` sincronizado do plan;
  testes pertencem a T4) e reaplicação autorizada pelo operador **sem nova chamada ao provedor**.
- Ambas preservadas no archive 041 e no histórico Git (`260c38a`). Conteúdo semântico
  (verdict + fingerprint) idêntico entre archive e HEAD; diferença de hash byte a byte
  decorre apenas de line endings (archive CRLF, HEAD LF) — ver seção 11.

## 7. Anomalia de duas chamadas da 042 T1

Registrada sem atribuição de causa (ver seção 5). Limitação de rastreabilidade do ledger
documentada na seção 12.

## 8. Contaminação do archive 044

- `evolucao-044/T5-attempt-4.json` e `evolucao-044/T5-attempt-5.json` eram **cópias byte a
  byte idênticas** (SHA256) dos correspondentes `evolucao-043/T5-attempt-4.json` e
  `evolucao-043/T5-attempt-5.json`.
- O conteúdo dessas reviews referencia explicitamente **"Evolucao 043"** e o HEAD `a647650`
  (pré-044) — ou seja, são artefatos do ciclo 043, não do 044.
- O state 044 T5 é internamente consistente: `attempts=3`, review final
  `T5-attempt-3.json` (`verdict=APPROVED`, fingerprint `8a9618fe...`), correspondendo ao
  fingerprint registrado no state. O ledger 044 T5 tem exatamente 3 chamadas.
- **Conclusão**: as duas cópias no archive 044 são contaminação de arquivamento (não tentativas
  reais do 044). Foram movidas para quarentena fora do repositório (seção 9). Os arquivos
  legítimos da evolução 043 **não foram alterados**.

## 9. Arquivos colocados em quarentena (hashes completos)

Diretório de quarentena: `D:\backups\svitordev-ui-lab-goal\quarantine\` (fora do repositório).

| Arquivo | SHA256 |
|---|---|
| `evolucao-044-T5-attempt-4.json` | `D1F76F461568793D52FEA1CD7AD088CE85D097125A2810634C3D8EB2F408DDB5` |
| `evolucao-044-T5-attempt-5.json` | `806D3710B6B81112FFF73B1A2808FE20D71F947CEEDF7F7A9C743095555637BF` |
| `inflight.recovered-a3266fc5812b.json` | `C4BA7C2E295511E7B968F113543084DC3212CB087502C0F30B897ECDAA730089` |

Hashes verificados como preservados após o move (idênticos antes/depois).

## 10. Restauração dos limites de 5 para 3

`.goal/config.json` restaurado ao baseline do HEAD (`260c38a`):

- `inspector.quota_policy.max_calls_per_task`: 5 → **3**
- `workflow.max_review_attempts`: 5 → **3**

Demais campos preservados (`fail_closed=true`, `require_test_evidence=true`,
`model=gemini-4-carbon-high`, `timeout_seconds=900`, `permissions.allow_commit/push/deploy=false`).
Resultado: `git diff -- .goal/config.json` vazio (config idêntico ao HEAD). O ledger global
**não foi modificado**.

Justificativa: a única autorização formal registrada (state 041 T2) era **temporária**
("3->4 temporariamente... restaurar para 3 imediatamente apos a recuperacao"). Não há
evidência independente de autorização permanente para elevar o limite global. A menção
"4->5" consta apenas como declaração no state 043 T5 (artefato escrito pelo próprio
processo), sem registro externo de autorização.

## 11. Tratamento do marcador residual

`.goal/inflight.recovered-a3266fc5812b.json` (exec_id `a3266fc5812b`, task T1, attempt 1,
pid 8988, `started_at=2026-12-09T20:22:58Z`, `status=running`):

- Processo pid 8988 **não existe** (encerrado).
- Goal 045 concluído (`finished_at=2026-12-10T18:03:22Z`); todas as tasks `COMPLETED`;
  nenhuma task em `BUILDING`/`AWAITING_REVIEW`.
- O único processo `agy` ativo (pid 20912) tem pid **diferente** do marcador e início
  posterior (2026-12-11) — não é a execução referenciada.
- **Conclusão**: marcador residual. Movido para quarentena (seção 9), conteúdo e hash
  preservados. **Não adicionado ao Git.** Nenhum processo foi encerrado.

## 12. Ausência de test_policy no plan 045

O `plan.json` da evolução 045 **não declara** o campo `test_policy` em nenhuma task
(confirmado: string `test_policy` ausente do arquivo). O `state.json` da 045 registra
`test_policy=required` para todas as tasks — resultado da normalização **fail-closed** do
Controller (task sem policy explícita → `required`). Isso gerou `PENDING_GATE` em T1
(audit-only) e contribuiu para o padrão de tasks docs-only (T5) exigirem e2e `not_run`.
**Nenhum plan antigo foi reescrito** para adicionar `test_policy` retroativamente.

## 13. Contradição do relatório sobre PENDING_GATE na T5/045

O relatório consolidado anterior afirmou que a T5 da 045 "atingiu exatamente o limite (5)
sem unblock adicional" e que "não houve unblock na T5 da 045". A verificação por goal/task
confirma: a T5/045 **não tem `unblocked_at`** (state) e possui 5 reviews
(`T5-attempt-1..5.json`: 4 REJECTED + 1 APPROVED), sem `PENDING_GATE` e sem reaplicação.
Portanto **não há contradição real** entre "sem unblock" e "PENDING_GATE" para a T5/045:
os `PENDING_GATE` do goal 045 ocorrem em **T1** (`T1-attempt-2.json`) e **T3**
(`T3-attempt-1.json`), não na T5. O registro anterior que sugeriu PENDING_GATE na T5/045
estava impreciso; a T5/045 teve 4 rejeições legítimas (correction_prompts reais) + 1 aprovação.

## 14. Limitações de rastreabilidade do ledger

- O ledger global (`review-usage.json`) registra apenas `at`, `workspace`, `goal_id`,
  `task_id`, `attempt`, `provider`. **Não guarda payload, motivo de retry nem o veredito.**
- Por isso a anomalia 042 T1 (2 chamadas / 1 review) **não pode ser explicada** apenas com o
  ledger. Não se inventa causa.
- Os states 041–044 **não gravam `goal_id`**; o cruzamento com o ledger exigiu recalcular
  `goal_id = sha256[:16]` do campo `goal`. O cálculo para 045 (`427d85ee8d91fdd4`) coincide
  exatamente com as 13 linhas do ledger, validando o método.
- O ledger **não foi modificado** durante a regularização.

## 15. Backup e quarentena (localização)

- Backup integral de `.goal/` (275 arquivos) antes de qualquer modificação:
  `D:\backups\svitordev-ui-lab-goal\goal-backup-20261211-110604\`
  com manifesto SHA256 `manifest-20261211-110604.sha256` (275 linhas).
- Integridade do backup validada por re-hash: 275/275 arquivos conferidos, 0 erros.
- Quarentena (fora do repositório): `D:\backups\svitordev-ui-lab-goal\quarantine\`.

## 16. Observação sobre line endings (não bloqueante)

Os arquivos de review no archive 041 usam **CRLF** (Windows), enquanto as versões no histórico
Git (`260c38a`) usam **LF**. O conteúdo semântico (verdict, fingerprint, campos) é idêntico;
a diferença de hash byte a byte decorre exclusivamente das quebras de linha (44 bytes = 44
linhas CRLF). Não há alteração de veredito ou fingerprint. Registrado para transparência;
nenhum arquivo foi normalizado.

## 17. Colisão futura do archive 045 (reporte, sem ação)

O `archive/evolucao-045/` já existe e é **byte a byte idêntico** aos arquivos ativos da
evolução 045 (state, plan, evidence e as 13 reviews). Isso indica que o arquivamento da 045
já foi pré-gerado. **Reporte**: se um futuro arquivamento oficial da 045 for executado pelo
Controller, poderá colidir/sobrescrever com o conteúdo pré-existente. Nenhuma ação foi tomada
sobre isso nesta etapa (apenas reporte, conforme instrução). Não se inicia outro Goal.

## 18. Arquivos preservados (histórico oficial)

Preservados e mantidos para versionamento (decisão do arquiteto: manter `.goal` versionado):

- Archives das evoluções 041–045 (com as 2 cópias contaminadas do 044 removidas para quarentena).
- `plan.json` e `state.json` finais da evolução 045.
- Evidências finais (`evidence/T1-audit.md` … `T5-docs.md`).
- Reviews finais e intermediárias legítimas (rejeições e PENDING_GATE legítimos preservados).
- Registros de recuperação e reaplicação autorizados (041 T2 reapplied; unblocks documentados).
- Reviews originais `T2-attempt-3.json` e `T2-attempt-3-reapplied.json` da evolução 041.

Nenhum veredito histórico, fingerprint, attempt, autorização, plan ou state histórico foi
alterado retroativamente.