export type ImcClassificacao = "Magreza" | "Normal" | "Sobrepeso" | "Obesidade";

export type ImcCampo = "peso" | "altura";

export interface ICalcularImcPayload {
  peso: number;
  altura: number;
}

export interface ICalcularImcResponse {
  peso: number;
  altura: number;
  imc: number;
  classificacao: ImcClassificacao;
}

/** Resultado devolvido pela Server Action: inclui quando e quanto tempo o servidor levou. */
export interface IImcResultado extends ICalcularImcResponse {
  processadoEm: string;
  duracaoMs: number;
}

export type ImcFieldErrors = Partial<Record<ImcCampo, string>>;

export type ActionResult<T> =
  | { ok: true; value: T }
  | { ok: false; message: string; fieldErrors?: ImcFieldErrors };
