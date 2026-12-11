import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classificar } from '../src/matriz.js';

const adulto = {
  idade: 18,
  sexo: 'feminino',
  dorNoPeito: 'nao',
  faltaDeAr: 'nao',
  suorFrio: 'nao',
  tontura: 'nao',
  palpitacoes: 'nao',
  desmaio: 'nao',
  hipertensao: 'nao',
  diabetes: 'nao',
};
const casos = [
  adulto,
  { ...adulto, tontura: 'sim' },
  { ...adulto, dorNoPeito: 'sim', intensidade: 'intensa' },
  { ...adulto, idade: 17 },
  {},
];

test('RNF02: classificar não acessa console, storage, cookies ou rede em nenhum caminho', () => {
  const nomes = ['console', 'localStorage', 'sessionStorage', 'document', 'fetch'];
  const originais = new Map(
    nomes.map((nome) => [nome, Object.getOwnPropertyDescriptor(globalThis, nome)]),
  );
  const acessos = [];
  try {
    for (const nome of nomes) {
      Object.defineProperty(globalThis, nome, {
        configurable: true,
        get() {
          acessos.push(nome);
          throw new Error('Acesso proibido: ' + nome);
        },
        set() {
          acessos.push(nome);
          throw new Error('Escrita proibida: ' + nome);
        },
      });
    }
    for (const caso of casos) {
      const entrada = structuredClone(caso);
      const antes = structuredClone(entrada);
      classificar(entrada);
      assert.deepEqual(entrada, antes);
      classificar(Object.freeze(entrada));
    }
    assert.deepEqual(acessos, []);
  } finally {
    for (const [nome, descriptor] of originais) {
      if (descriptor) Object.defineProperty(globalThis, nome, descriptor);
      else delete globalThis[nome];
    }
  }
});
