# Checklist LGPD do motor (RNF02)

Apenas respostas fictícias. Verificação de `classificar` em `test/privacidade.test.js`:

- [x] Nenhum acesso a console, localStorage ou sessionStorage.
- [x] Nenhum acesso a document, incluindo document.cookie.
- [x] Nenhum acesso a fetch.
- [x] Objeto de entrada comparado antes/depois e aceito congelado.
- [x] Caminhos verde, amarelo, vermelho, menor de idade e formulário vazio cobertos.

Execução com a main conciliada após os PRs #8, #9 e #10: `npm test` — 57 testes aprovados, incluindo smoke, em 10/12/2026. Descritores globais restaurados em `finally`.

Este checklist verifica somente o motor; não atesta a hospedagem.
