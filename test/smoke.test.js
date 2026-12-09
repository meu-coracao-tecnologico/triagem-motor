import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classificar, NIVEIS } from '../src/matriz.js';

// Smoke: o módulo carrega e classifica um caso fictício simples, com os avisos.
test('smoke: caso fictício sem sintomas sai verde e com avisos', () => {
  const r = classificar({
    idade: 40,
    sexo: 'feminino',
    dorNoPeito: 'nao',
    faltaDeAr: 'nao',
    suorFrio: 'nao',
    tontura: 'nao',
    palpitacoes: 'nao',
    desmaio: 'nao',
    hipertensao: 'nao',
    diabetes: 'nao',
  });
  assert.equal(r.nivel, NIVEIS.VERDE);
  assert.ok(r.avisos.length >= 2);
});
