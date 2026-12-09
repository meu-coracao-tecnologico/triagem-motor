# Análise de consistência: Motor da Matriz v1

**Data**: 2026-12-09

| ID | Gravidade | Resumo | Ação |
|---|---|---|---|
| A1 | RESOLVIDO | Sintoma isolado sem dor no peito dava verde, contra a linha Verde | Amarelo, decisão da equipe em 09/12 (T006) |
| A2 | MÉDIA | Testes sem o ID do caso no nome | T003 |
| A3 | BAIXA | Regras duplicadas no `triagem-api` | Aceito; conferir antes de cada entrega |

**A1. Sintoma isolado sem dor no peito (resolvido em 09/12/2026).** A linha Verde da tabela 3.4 exige "ausência dos demais sintomas considerados", mas o código devolvia verde para falta de ar, suor frio ou desmaio "sim" sem dor no peito. A equipe decidiu que esse caso fica amarelo. Aplicado no `triagem-motor` e no `triagem-api` no mesmo dia, com testes (CT18).

Cobertura: FR-001 e FR-005 (T001, T005), FR-002 e FR-003 (T002, T003), FR-004 (T004). Sem violações da constituição. Tarefas: 7 (1 concluída).
