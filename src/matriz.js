/**
 * Motor de classificação — Matriz de Decisão Clínica v1
 * Projeto "Meu Coração é Tecnológico" (FAMETRO)
 *
 * ATENÇÃO: a Matriz v1 é uma proposta acadêmica e NÃO tem validação de
 * profissional de saúde (aprovação pela Enfermagem retirada do escopo).
 * Serve apenas como meio de teste da equipe, com respostas fictícias.
 * Não deve ser usada com pessoas reais. O resultado não é diagnóstico e
 * não substitui avaliação médica. Em emergência, ligue 192 (SAMU).
 *
 * Este módulo é JavaScript puro (ES module). Roda no navegador, não faz
 * requisições de rede e não guarda nada: recebe as respostas, devolve o
 * resultado e esquece.
 */

export const MATRIZ_VERSAO = 'v1';
export const MATRIZ_VALIDADA = false;

export const AVISO =
  'Este resultado não é um diagnóstico e não substitui a avaliação de um profissional de saúde. ' +
  'Em caso de emergência, ligue 192 (SAMU).';

export const AVISO_NAO_VALIDADA =
  'Classificação experimental: os critérios da Matriz de Decisão v1 são uma proposta acadêmica, sem validação de profissional de saúde. A matriz serve apenas como meio de teste da equipe, com respostas fictícias. Não deve ser usada com pessoas reais.';

export const NIVEIS = Object.freeze({
  VERMELHO: 'vermelho',
  AMARELO: 'amarelo',
  VERDE: 'verde',
});

export const ORIENTACOES = Object.freeze({
  vermelho:
    'Procure atendimento de emergência imediatamente. Em situação de emergência, acione o SAMU pelo 192.',
  amarelo:
    'Procure avaliação de um profissional de saúde. Não adie o atendimento se os sintomas piorarem.',
  verde:
    'Mantenha hábitos saudáveis e acompanhamento periódico de saúde. Este resultado não significa ausência de doença.',
});

const SIM = 'sim';
const NAO = 'nao';
const NAO_SABE = 'naosabe';

const SIM_NAO = [SIM, NAO];
const SIM_NAO_NAOSABE = [SIM, NAO, NAO_SABE];

/** Campos sempre obrigatórios e respostas aceitas. */
const CAMPOS_OBRIGATORIOS = {
  dorNoPeito: SIM_NAO,
  faltaDeAr: SIM_NAO,
  suorFrio: SIM_NAO,
  tontura: SIM_NAO,
  palpitacoes: SIM_NAO,
  desmaio: SIM_NAO_NAOSABE,
  hipertensao: SIM_NAO_NAOSABE,
  diabetes: SIM_NAO_NAOSABE,
};

/** Campos complementares, obrigatórios só quando há dor no peito. */
const CAMPOS_DOR = {
  dorAtual: SIM_NAO,
  tempoDor: ['menos15', '15oumais', NAO_SABE],
  intensidade: ['leve', 'moderada', 'intensa', NAO_SABE],
  inicioRepentino: SIM_NAO_NAOSABE,
  irradiacao: SIM_NAO,
};

export const IDADE_MINIMA = 18;

/**
 * Verifica as respostas e lista o que falta ou está inválido.
 * @param {object} r respostas do formulário
 * @returns {string[]} nomes dos campos ausentes ou inválidos
 */
export function camposPendentes(r = {}) {
  const pendentes = [];
  if (!Number.isInteger(r.idade) || r.idade < 0) pendentes.push('idade');
  if (typeof r.sexo !== 'string' || r.sexo.trim() === '') pendentes.push('sexo');

  for (const [campo, aceitos] of Object.entries(CAMPOS_OBRIGATORIOS)) {
    if (!aceitos.includes(r[campo])) pendentes.push(campo);
  }
  if (r.dorNoPeito === SIM) {
    for (const [campo, aceitos] of Object.entries(CAMPOS_DOR)) {
      if (!aceitos.includes(r[campo])) pendentes.push(campo);
    }
  }
  return pendentes;
}

/**
 * Classifica uma triagem segundo a Matriz de Decisão v1.
 * Ordem de análise: vermelho, amarelo, verde (regra 5).
 *
 * @param {object} r respostas do formulário (ver README para o formato)
 * @returns {{
 *   elegivel: boolean,
 *   nivel: 'vermelho'|'amarelo'|'verde'|null,
 *   criterios: string[],
 *   fatoresDeRisco: string[],
 *   pendentes: string[],
 *   orientacao: string|null,
 *   matrizVersao: string,
 *   matrizValidada: boolean,
 *   avisos: string[]
 * }}
 */
export function classificar(r = {}) {
  const base = {
    matrizVersao: MATRIZ_VERSAO,
    matrizValidada: MATRIZ_VALIDADA,
    avisos: MATRIZ_VALIDADA ? [AVISO] : [AVISO, AVISO_NAO_VALIDADA],
  };

  // Regra 1: só adultos.
  if (Number.isInteger(r.idade) && r.idade < IDADE_MINIMA) {
    return {
      ...base,
      elegivel: false,
      nivel: null,
      criterios: ['idade abaixo de 18 anos: triagem encerrada'],
      fatoresDeRisco: [],
      pendentes: [],
      orientacao: null,
    };
  }

  const pendentes = camposPendentes(r);
  const fatoresDeRisco = [];
  if (r.hipertensao === SIM) fatoresDeRisco.push('hipertensão');
  if (r.diabetes === SIM) fatoresDeRisco.push('diabetes');

  const vermelho = criteriosVermelho(r);
  if (vermelho.length > 0) {
    return resultado(base, NIVEIS.VERMELHO, vermelho, fatoresDeRisco, pendentes);
  }

  const amarelo = criteriosAmarelo(r, pendentes);
  if (amarelo.length > 0) {
    return resultado(base, NIVEIS.AMARELO, amarelo, fatoresDeRisco, pendentes);
  }

  return resultado(
    base,
    NIVEIS.VERDE,
    ['sem dor no peito, sem os demais sintomas e sem episódio recente relatado'],
    fatoresDeRisco,
    pendentes,
  );
}

// Tabela 3.4 da Fase 2, linha Vermelho, lida ao pé da letra:
// "Dor no peito atual associada à falta de ar, suor frio ou desmaio/perda de
// consciência; dor intensa no peito; dor persistente por 15 minutos ou mais".
// "Combinação de sinais importantes" não tem definição no PDF e não é aplicada.
function criteriosVermelho(r) {
  const c = [];
  if (r.dorNoPeito !== SIM) return c;

  if (r.dorAtual === SIM) {
    if (r.faltaDeAr === SIM) c.push('dor no peito atual com falta de ar');
    if (r.suorFrio === SIM) c.push('dor no peito atual com suor frio');
    if (r.desmaio === SIM) c.push('dor no peito atual com desmaio ou perda de consciência');
  }
  if (r.intensidade === 'intensa') c.push('dor intensa no peito');
  if (r.tempoDor === '15oumais') c.push('dor persistente por 15 minutos ou mais');
  return c;
}

function criteriosAmarelo(r, pendentes) {
  const c = [];
  if (r.dorNoPeito === SIM && r.dorAtual === SIM) {
    c.push('dor no peito atual sem critérios de alerta vermelho');
  }
  if (r.dorNoPeito === SIM && r.dorAtual === NAO) {
    c.push('episódio recente de dor no peito que já cessou');
  }
  if (r.tontura === SIM) c.push('tontura');
  if (r.palpitacoes === SIM) c.push('palpitações');
  if (r.desmaio === NAO_SABE) c.push('não sabe se houve desmaio ou perda de consciência');

  // Linha Verde da tabela 3.4: exige ausência dos demais sintomas. Sintoma
  // isolado sem dor no peito fica amarelo (decisão da equipe, 09/12/2026).
  if (r.dorNoPeito !== SIM) {
    if (r.faltaDeAr === SIM) c.push('falta de ar sem dor no peito');
    if (r.suorFrio === SIM) c.push('suor frio sem dor no peito');
    if (r.desmaio === SIM) c.push('desmaio ou perda de consciência sem dor no peito');
  }

  // Regra 6: informação insuficiente nunca resulta em verde.
  if (pendentes.length > 0) c.push(`respostas incompletas: ${pendentes.join(', ')}`);
  return c;
}

function resultado(base, nivel, criterios, fatoresDeRisco, pendentes) {
  return {
    ...base,
    elegivel: true,
    nivel,
    criterios,
    fatoresDeRisco,
    pendentes,
    orientacao: ORIENTACOES[nivel],
  };
}
