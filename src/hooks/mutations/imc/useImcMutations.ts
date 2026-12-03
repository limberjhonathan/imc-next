"use client";

import { useMutation } from "@tanstack/react-query";
import { ImcService } from "@/services/imc";
import type { ICalcularImcPayload, ImcFieldErrors } from "@/services/imc/types";

const imcService = new ImcService();

export class ImcMutationError extends Error {
  constructor(
    message: string,
    public readonly fieldErrors?: ImcFieldErrors,
  ) {
    super(message);
    this.name = "ImcMutationError";
  }
}

export function useCalcularImc() {
  return useMutation({
    mutationFn: async (payload: ICalcularImcPayload) => {
      const result = await imcService.calcularImc(payload);
      if (!result.ok) throw new ImcMutationError(result.message, result.fieldErrors);
      return result.value;
    },
  });
}
