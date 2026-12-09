# Especificação: Motor da Matriz v1

**Feature**: `001-motor-matriz-v1` | **Criada**: 2026-12-09 | **Status**: Aprovada para implementação
**Fontes**:
- **Fase 2 v2.0** (PDF "Fluxo clínico e prototipagem", 09/12/2026): fluxo, fluxograma, Matriz v1 (seções 3.2 a 3.6). É a fonte absoluta de verdade.
- **Escopo v3.0**: RF01 a RF05, RNF01 a RNF03, critérios de aceitação (seção 3.4) e exclusões (seção 3.3).

## História 1: Classificar respostas conforme a Fase 2 (P1)

Como equipe, chamo `classificar(respostas)` e recebo nível, critérios, fatores de risco, pendências e avisos, para testar a Matriz v1 sem servidor.

**Teste independente**: `npm test` cobre os casos abaixo.

| Caso | Entrada (o que não está escrito é "não", sem dor no peito, adulto) | Nível esperado | Base |
|---|---|---|---|
| CT01 | idade 17 | sem nível, `elegivel: false` | Regra 3.5.1, seção 3.6 |
| CT02 | idade 18, nenhum sintoma | verde | Regra 3.5.1, tabela 3.4 |
| CT03 | dor atual + falta de ar | vermelho | Tabela 3.4, vermelho |
| CT04 | dor atual + suor frio | vermelho | Tabela 3.4, vermelho |
| CT05 | dor atual + desmaio "sim" | vermelho | Tabela 3.4, vermelho |
| CT06 | dor intensa, sem dor atual | vermelho | Tabela 3.4, vermelho (leitura literal) |
| CT07 | dor há 15 min ou mais, sem dor atual | vermelho | Tabela 3.4, vermelho (leitura literal) |
| CT08 | dor atual, leve, menos de 15 min, sem sinais associados | amarelo | Tabela 3.4, amarelo |
| CT09 | dor que já cessou (dor atual "não"), leve, menos de 15 min | amarelo | Tabela 3.4, amarelo |
| CT10 | só tontura | amarelo | Tabela 3.4, amarelo |
| CT11 | só palpitações | amarelo | Tabela 3.4, amarelo |
| CT12 | desmaio "não sei" | amarelo | Seção 3.6 |
| CT13 | um campo obrigatório ausente ou inválido | amarelo, campo em `pendentes` | Regra 3.5.6, seção 3.6 |
| CT14 | dor no peito "sim" sem as perguntas complementares | amarelo, campos em `pendentes` | Regra 3.5.6 |
| CT15 | vermelho com campo faltando | vermelho | Regra 3.5.5 |
| CT16 | nenhum sintoma + hipertensão e diabetes "sim" | verde, `fatoresDeRisco` com os dois | Seção 3.6 |
| CT17 | todas as respostas "não sei" onde houver essa opção | amarelo | Seção 3.6 |
| CT18 | desmaio, falta de ar ou suor frio "sim" sem dor no peito | amarelo | Linha Verde da tabela 3.4 (decisão da equipe, A1) |

## Requisitos

- **FR-001**: `classificar()` é função pura: não altera a entrada, não faz rede, não grava nada. (RNF02)
- **FR-002**: Ordem vermelho, amarelo, verde; menor de 18 sem nível; resposta faltando nunca dá verde. (Regras 3.5.1, 3.5.5, 3.5.6)
- **FR-003**: Leituras da seção 3.6 da Fase 2 aplicadas sem regra nova. (Issue #2)
- **FR-004**: Todo resultado traz o aviso de não diagnóstico com 192 e o de matriz sem validação, e diz que é só meio de teste. (RNF03, issue #5)
- **FR-005**: Mesmas regras e casos de `src/matriz.ts` do `triagem-api`.

## Critérios de sucesso

- **SC-001**: 100% dos casos CT01 a CT18 passando em `npm test`. (Escopo 3.4)
- **SC-002**: Teste prova que o motor não usa storage, rede nem `console` com respostas. (Issue #6)

## Clarificações

### Sessão 2026-12-09

- P: O front do plano B mostra o resultado do motor ao participante? → R: Não. Enquanto `MATRIZ_VALIDADA` for `false`, o participante vê cenários manuais (Fase 2, 1.4).
- P: Dor intensa ou por 15 minutos ou mais sem dor atual? → R: Vermelho, leitura literal da tabela 3.4.
- P: "Combinação de sinais importantes"? → R: Não aplicada (seção 3.6).
- P: Sintoma isolado sem dor no peito? → R: Amarelo, porque a linha Verde exige ausência dos demais sintomas (decisão da equipe, 09/12/2026).

## Fora do escopo

Servidor, banco, critério clínico além da tabela 3.4, validação clínica.
