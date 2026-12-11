# triagem-motor

Motor da Matriz de Decisão v1 em JavaScript puro, versão original (plano B). Spec: `specs/001-motor-matriz-v1/`.

> **Tier**: 1 (função pura, sem servidor e sem armazenamento) · **Entrega**: 18/12/2026 · Somente para teste, não emite diagnóstico.

## Comandos de verificação

```bash
node --test                          # todos (npm test)
node --test --test-name-pattern=verde # só os testes com "verde" no nome
node --test --test-name-pattern=smoke # smoke: o módulo carrega e classifica um caso fictício
npm run format                        # formata com Prettier (aspas simples, 100 colunas; .md fica de fora)
npm run format:check                  # só confere a formatação
npm run lint                          # oxlint; aviso também reprova
```
Prettier e oxlint rodam por `npx` com versão fixa, sem entrar como dependência. O CI confere formatação e lint, roda o smoke e depois todos os testes a cada push na `main` e em todo PR.

## Armadilhas

- **Fonte de verdade**: PDF da Fase 2 v2.0 e escopo v3.0, resumidos em `.specify/memory/constitution.md` e `specs/`. Não crie nem "melhore" regra clínica; lacuna vira pergunta na issue, não código.
- **Aviso em todo resultado**: nunca remova nem encurte os avisos de não diagnóstico, de 192 (SAMU) e de matriz sem validação.
- **Nada é guardado**: sem banco, `localStorage`, `sessionStorage`, cookies, URL ou `console.log` com respostas.
- **Participante vê só cenários manuais**: a Matriz v1 classifica apenas respostas fictícias nos testes da equipe.
- **Regras espelhadas**: `src/matriz.js` tem as mesmas regras de `src/matriz.ts` do `triagem-api`. Mudou aqui, muda lá no mesmo dia.
- **Função pura**: sem rede, sem storage, sem `console`. Não altere o objeto de entrada.
- **`MATRIZ_VALIDADA` fica `false`**: o front não mostra o resultado do motor ao participante.

## Como trabalhar

1. Leia a constituição e o `tasks.md` da feature em `specs/`. Escolha **uma** tarefa ou issue aberta.
2. Rode os comandos de verificação acima antes de mudar algo. Se já falham, conserte isso primeiro.
3. Branch `issue-NUMERO`. Escreva o teste que falha, depois o código.
4. Não afrouxe nem apague teste para passar. Se o teste parece errado, pare e pergunte na issue.
5. Nada fora do spec: rota, campo, dependência ou tela nova só com issue.
6. Fim: verificação verde, `[x]` na tarefa do `tasks.md`, commit em Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`), PR com `Closes #NUMERO`. Outra pessoa revisa.
7. Duas tentativas falhas na mesma coisa: pare, limpe o contexto e recomece com o que aprendeu.
