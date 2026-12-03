import type { ImcClassificacao } from "@/services/imc/types";

export interface FaixaImc {
  classificacao: ImcClassificacao;
  faixa: string;
  descricao: string;
  orientacao: string;
}

/** Faixas do enunciado da atividade. */
export const FAIXAS_IMC: ReadonlyArray<FaixaImc> = [
  {
    classificacao: "Magreza",
    faixa: "Menor que 18,5",
    descricao: "Abaixo do peso considerado saudável.",
    orientacao: "Vale conversar com um profissional de saúde sobre alimentação e ganho de massa.",
  },
  {
    classificacao: "Normal",
    faixa: "18,5 a 24,9",
    descricao: "Peso dentro da faixa considerada saudável.",
    orientacao: "Continue com alimentação equilibrada e atividade física regular.",
  },
  {
    classificacao: "Sobrepeso",
    faixa: "24,9 a 30",
    descricao: "Acima da faixa considerada saudável.",
    orientacao: "Pequenas mudanças de rotina já ajudam. Um acompanhamento profissional faz diferença.",
  },
  {
    classificacao: "Obesidade",
    faixa: "Maior que 30",
    descricao: "Bem acima da faixa considerada saudável.",
    orientacao: "Procure acompanhamento médico para um plano de cuidado individual.",
  },
];

/** Limites visuais da régua de IMC. */
export const ESCALA_IMC = { min: 15, max: 40 } as const;

/** Onde cada faixa começa na régua (para desenhar os segmentos). */
export const SEGMENTOS_ESCALA: ReadonlyArray<{ classificacao: ImcClassificacao; inicio: number; fim: number }> = [
  { classificacao: "Magreza", inicio: ESCALA_IMC.min, fim: 18.5 },
  { classificacao: "Normal", inicio: 18.5, fim: 24.9 },
  { classificacao: "Sobrepeso", inicio: 24.9, fim: 30 },
  { classificacao: "Obesidade", inicio: 30, fim: ESCALA_IMC.max },
];
