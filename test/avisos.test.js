import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classificar, camposPendentes, MATRIZ_VALIDADA, AVISO } from '../src/matriz.js';

/** Caso base: adulto sem nenhum sintoma nem fator de risco. */
const semSintomas = () => ({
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

/** Caso base com dor no peito atual, leve, recente, sem sintomas associados. */
const dorLeveAtual = () => ({
  ...semSintomas(),
  dorNoPeito: 'sim',
  dorAtual: 'sim',
  tempoDor: 'menos15',
  intensidade: 'leve',
  inicioRepentino: 'nao',
  irradiacao: 'nao',
});


test('RNF03 todos os caminhos trazem meio de teste, não diagnóstico e proibição de pessoas reais', () => {
  const entradas = [
    semSintomas(), dorLeveAtual(), { ...dorLeveAtual(), intensidade: 'intensa' },
    { ...semSintomas(), idade: 17 }, {},
  ];
  for (const entrada of entradas) {
    const r = classificar(entrada);
    const texto = r.avisos.join(' ');
    assert.match(texto, /meio de teste/);
    assert.match(texto, /não é um diagnóstico/);
    assert.match(texto, /não deve ser usada com pessoas reais/i);
    assert.match(texto, /respostas fictícias/);
    assert.match(texto, /192 \(SAMU\)/);
    assert.match(texto, /sem validação de profissional de saúde/);
  }
});
