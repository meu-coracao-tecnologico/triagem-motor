# Limitações e riscos da Matriz v1

Motor da versão original, só no navegador (plano B). Apenas testes da equipe com respostas fictícias; sem diagnóstico e sem validação clínica. Não usar com pessoas reais.

## Leitura literal registrada pela equipe

Conferência baseada na issue #2 e na especificação aprovada em `specs/001-motor-matriz-v1/spec.md`, que resume a Fase 2 v2.0. O PDF original continua sendo a fonte de verdade; este registro não cria critérios clínicos.

| Ponto da Fase 2 | Como o motor aplica | Cobertura em test/matriz.test.js |
|---|---|---|
| "dor intensa no peito" | Vermelho, com ou sem dor atual | dor atual + dor intensa; dor intensa sem dor atual |
| "dor persistente por 15 minutos ou mais" | Vermelho, com ou sem dor atual | dor atual + 15 min; 15 min sem dor atual |
| Falta de ar, suor frio ou desmaio | Vermelho só junto com dor no peito atual | associação com dor atual; associação com dor encerrada |
| Desmaio, falta de ar ou suor frio sem dor no peito | Amarelo: a linha Verde exige ausência dos demais sintomas (decisão da equipe, 09/12/2026) | CT18, nas três variantes |
| Início repentino e irradiação | Coletados; a tabela não os usa para definir o nível | início repentino e irradiação sem mudar nível ou critérios |
| "Combinação de sinais importantes" | Sem definição no PDF; não aplicada | combinação sem definição não cria critério vermelho |
| "Não sei" em desmaio | Amarelo: desconhecido não é ausência | não sabe se desmaiou |
| Hipertensão e diabetes | Fatores de risco; não mudam o nível sozinhas | verde com hipertensão e diabetes |
| Resposta faltando | Nunca verde (regra 6) | respostas incompletas; complementares da dor ausentes |

As duas primeiras linhas não estão na seção 3.6 da Fase 2 v2.0: seguem a leitura literal da linha vermelha da tabela 3.4. Não representam validação de profissional de saúde.

O registro compartilhado entre as versões está em [limitações e riscos do projeto](https://github.com/meu-coracao-tecnologico/triagem-front-api/blob/main/docs/limitacoes-e-riscos.md). Não foi necessário modificar as regras de classificação.

## Riscos

A leitura literal pode não representar uma decisão clínica adequada. Por isso `MATRIZ_VALIDADA` permanece `false`, e participantes veem somente cenários manuais, sem relação com suas respostas.
