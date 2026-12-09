# Tarefas: Motor da Matriz v1

Formato: `[ID] [P?] Descrição (issue)`. Marque `[x]` só depois de verificar.

- [x] T001 Lógica da Matriz v1 em `src/matriz.js` com testes iniciais (#1)
- [ ] T002 [P] Conferir a tabela de leitura literal com a seção 3.6 e levar ao documento de limitações (#2)
- [ ] T003 [P] Um teste por caso CT01 a CT17, com o ID no nome, em `test/matriz.test.js` (#3)
- [ ] T004 Avisos do RNF03 ("apenas meio de teste") em todo resultado (#5)
- [ ] T005 Teste de que o motor não usa storage, rede nem `console` com respostas (#6)
- [ ] T006 Registrar a decisão sobre A1 em #2 e aplicar aqui e no `triagem-api` no mesmo dia
- [ ] T007 Tag e release `v1.0.0` (#4)

Dependências: T002 a T006 antes de T007. T004 muda o texto dos avisos: replicar no `triagem-api`.
