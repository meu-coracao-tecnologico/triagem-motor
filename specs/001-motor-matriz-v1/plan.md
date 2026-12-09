# Plano: Motor da Matriz v1

**Feature**: `001-motor-matriz-v1` | **Data**: 2026-12-09 | **Spec**: [spec.md](spec.md)

## Contexto técnico

JavaScript (ES module), sem dependências. Testes com `node --test` (Node.js 20+). Arquivos: `src/matriz.js` (regras) e `test/matriz.test.js`. O front do plano B copia `src/matriz.js`.

## Checagem da constituição

Fonte só na Fase 2 (I), avisos em todo resultado (II), não exibido ao participante (III), função pura sem storage (IV), zero dependência (V), casos CT automatizados (VI). Sem violações.

## Verificação

```bash
npm test
```
