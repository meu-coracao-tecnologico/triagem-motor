# Plano de testes do motor

Somente respostas fictícias. Executar `npm test` (Node.js 18 ou superior, sem dependências).

## Casos CT01 a CT18

Fonte: especificação aprovada `specs/001-motor-matriz-v1/spec.md` e plano compartilhado em [triagem-front-api](https://github.com/meu-coracao-tecnologico/triagem-front-api/blob/main/docs/plano-de-testes.md).

Base sem sintomas: idade 40, sexo feminino, dorNoPeito, faltaDeAr, suorFrio, tontura, palpitacoes, desmaio, hipertensao e diabetes iguais a `nao`.
Base com dor: a anterior, com dorNoPeito e dorAtual iguais a `sim`, tempoDor `menos15`, intensidade `leve`, inicioRepentino e irradiacao `nao`.
CT17 usa a base com dor e `naosabe` em tempoDor, intensidade, inicioRepentino, desmaio, hipertensao e diabetes. Perguntas binárias mantêm as respostas da base.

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


## Bordas e leitura literal

- CT13 é exercitado para cada campo obrigatório, tanto ausente como vazio.
- EX03 cobre o formulário vazio.
- EX01 e EX02 cobrem intensidade e duração com dor atual.
- Os testes de leitura literal cobrem a tabela de [limitações e riscos](limitacoes-e-riscos.md), inclusive início repentino, irradiação e ausência de regra para combinação indefinida.
- Os testes existentes de avisos e imutabilidade continuam obrigatórios.

Critério: todos os casos devem retornar o esperado. A aprovação técnica não valida os critérios clinicamente.
