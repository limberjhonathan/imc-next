import type { ICalcularImcPayload, ICalcularImcResponse, ImcClassificacao } from "../types";

/** Regra de negócio do IMC. Roda só no servidor (Server Action e rota /api/imc). */
export class ImcCalculator {
  calcular({ peso, altura }: ICalcularImcPayload): ICalcularImcResponse {
    const imc = peso / (altura * altura);

    return {
      peso,
      altura,
      imc: Math.round(imc * 100) / 100,
      classificacao: this.classificar(imc),
    };
  }

  /** Faixas do enunciado: Magreza < 18,5 · Normal até 24,9 · Sobrepeso até 30 · Obesidade > 30 */
  classificar(imc: number): ImcClassificacao {
    if (imc < 18.5) return "Magreza";
    if (imc <= 24.9) return "Normal";
    if (imc <= 30) return "Sobrepeso";
    return "Obesidade";
  }
}
