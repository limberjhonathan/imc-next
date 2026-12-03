"use server";

import { formatHora } from "@/utils/formatHora";
import { calcularImcSchema, toFieldErrors } from "../schema";
import type { ActionResult, ICalcularImcPayload, IImcResultado } from "../types";
import { ImcCalculator } from "./ImcCalculator";

const calculator = new ImcCalculator();

/**
 * Server Action: o navegador envia peso e altura, o servidor do Next valida,
 * calcula e devolve o resultado. Nenhuma API externa é chamada.
 */
export async function calcularImc(payload: ICalcularImcPayload): Promise<ActionResult<IImcResultado>> {
  const inicio = performance.now();
  const parsed = calcularImcSchema.safeParse(payload);

  if (!parsed.success) {
    return { ok: false, message: "Confira os dados informados.", fieldErrors: toFieldErrors(parsed.error) };
  }

  const resultado = calculator.calcular(parsed.data);

  return {
    ok: true,
    value: {
      ...resultado,
      processadoEm: formatHora(),
      duracaoMs: Math.max(0.01, Math.round((performance.now() - inicio) * 100) / 100),
    },
  };
}
