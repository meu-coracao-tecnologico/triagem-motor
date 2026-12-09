# Análise de consistência: Motor da Matriz v1

**Data**: 2026-12-09

| ID | Gravidade | Resumo | Ação |
|---|---|---|---|
| A1 | ALTA | Sintoma isolado sem dor no peito dá verde, mas a linha Verde exige ausência dos demais sintomas | T006 |
| A2 | MÉDIA | Testes sem o ID do caso no nome | T003 |
| A3 | BAIXA | Regras duplicadas no `triagem-api` | Aceito; conferir antes de cada entrega |

**A1. Sintoma isolado sem dor no peito (ALTA).** A linha Verde da tabela 3.4 exige "ausência dos demais sintomas considerados", mas o código atual devolve verde para falta de ar, suor frio ou desmaio "sim" sem dor no peito (CT18), porque essas respostas só aparecem no vermelho junto com dor atual. A tabela não diz qual nível usar nesse caso, e a seção 3.6 não trata o ponto. Não foi alterado aqui porque mudar exigiria decidir uma regra. Decisão a registrar na issue de leitura literal do `triagem-motor` (#2) e aplicar nos dois repositórios ao mesmo tempo (issue #3 do `triagem-api`).

Cobertura: FR-001 e FR-005 (T001, T005), FR-002 e FR-003 (T002, T003), FR-004 (T004). Sem violações da constituição. Tarefas: 7 (1 concluída).
