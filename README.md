# triagem-motor

Motor de classificação da **Matriz de Decisão Clínica v1** do projeto *Meu Coração é Tecnológico* (FAMETRO, Unidade Cachoeirinha).

> **Proposta acadêmica, sem validação clínica.** Os critérios da v1 foram montados pela equipe com base em informações públicas do Ministério da Saúde e não passaram por validação de profissional de saúde (a etapa de aprovação pela Enfermagem foi retirada do projeto em 09/12/2026). Todo resultado é experimental, não é diagnóstico e não substitui avaliação médica.

Este repositório é o motor da **versão original, só no navegador (plano B)**. A Matriz v1 serve apenas como meio de teste da equipe, com respostas fictícias, e não deve ser usada com pessoas reais. A versão com back-end é mantida em `triagem-api` e `triagem-front-api`.

## Por que este repositório não é um servidor

O escopo exige processamento apenas no navegador, sem banco de dados e sem integrações externas (LGPD). Por isso o "back" do projeto é um módulo JavaScript puro: recebe as respostas do formulário, devolve o nível de alerta e não guarda nada. Não faz requisições de rede.

## Uso no front

> **Fonte de verdade: PDF da Fase 2.** O fluxograma (seções 2.2 e 2.3) diz que, sem critérios clínicos validados, o sistema não emite nível clínico automático. Enquanto `MATRIZ_VALIDADA` for `false`, o front mantém os cenários demonstrativos escolhidos manualmente e não mostra o retorno de `classificar` como resultado da triagem. A função `classificar` é usada somente em testes da equipe com respostas fictícias (Fase 2, seção 1.4).

Copie `src/matriz.js` para o front (por exemplo `js/motor/matriz.js`) e importe como módulo:

```html
<script type="module">
  import { classificar } from './js/motor/matriz.js';
  const resultado = classificar(respostas);
</script>
```

### Formato das respostas

| Campo | Valores | Quando |
|---|---|---|
| `idade` | número inteiro | sempre |
| `sexo` | texto | sempre |
| `dorNoPeito` | `sim` / `nao` | sempre |
| `dorAtual` | `sim` / `nao` | se `dorNoPeito = sim` |
| `tempoDor` | `menos15` / `15oumais` / `naosabe` | se `dorNoPeito = sim` |
| `intensidade` | `leve` / `moderada` / `intensa` / `naosabe` | se `dorNoPeito = sim` |
| `inicioRepentino` | `sim` / `nao` / `naosabe` | se `dorNoPeito = sim` |
| `irradiacao` | `sim` / `nao` | se `dorNoPeito = sim` |
| `localIrradiacao` | texto (opcional) | se `irradiacao = sim` |
| `faltaDeAr`, `suorFrio`, `tontura`, `palpitacoes` | `sim` / `nao` | sempre |
| `desmaio` | `sim` / `nao` / `naosabe` | sempre |
| `hipertensao`, `diabetes` | `sim` / `nao` / `naosabe` | sempre |

### Resultado

```js
{
  elegivel: true,            // false se idade < 18
  nivel: 'amarelo',          // 'vermelho' | 'amarelo' | 'verde' | null
  criterios: ['tontura'],    // por que caiu nesse nível
  fatoresDeRisco: [],        // hipertensão / diabetes (não mudam o nível sozinhos)
  pendentes: [],             // campos faltando ou inválidos
  orientacao: '...',
  matrizVersao: 'v1',
  matrizValidada: false,
  avisos: ['...não é um diagnóstico...', '...classificação experimental...']
}
```

O front deve mostrar **todos** os textos de `avisos` na tela de resultado.

## Regras implementadas (Matriz v1, seção 3.4 e 3.5)

O PDF da Fase 2 é a fonte de verdade. Onde ele é ambíguo, o motor segue a leitura mais literal do texto e não cria regras novas.

Ordem de análise: vermelho, amarelo, verde.

- **Vermelho**: dor no peito atual com falta de ar, suor frio ou desmaio; dor intensa no peito; dor persistente por 15 minutos ou mais. "Combinação de sinais importantes" não tem definição no PDF e não é aplicada.
- **Amarelo**: dor atual sem critério vermelho; episódio de dor que já cessou; tontura ou palpitações; não sabe se desmaiou; falta de ar, suor frio ou desmaio sem dor no peito; qualquer resposta faltando (regra 6: informação insuficiente nunca vira verde).
- **Verde**: nenhum dos anteriores.
- Hipertensão e diabetes são registradas como fatores de risco e não alteram o nível sozinhas.
- Menores de 18 anos: triagem encerrada, sem nível.

A leitura literal de cada ponto ambíguo está registrada na issue com a label `limitação clínica`.

## Testes

Requer Node 18 ou mais recente. Sem dependências.

```bash
npm test
```

Critério de aceitação do escopo: 100% dos casos de teste da Matriz retornam o nível esperado.

## Responsáveis

- Lógica de classificação: Bianca (Desenvolvedora de Lógica), apoio Thalison
- Critérios da matriz: Vitória e Bruna (Analistas de Requisitos)
- Testes e LGPD: Pedro (QA e LGPD)
