import { z } from "zod";
import type { ImcFieldErrors } from "./types";

/** Regra de validação única: usada pela Server Action e pela rota /api/imc. */
export const calcularImcSchema = z.object({
  peso: z
    .number({ error: "Informe um peso válido em kg (ex.: 70)." })
    .positive({ error: "O peso precisa ser maior que zero." })
    .max(500, { error: "O peso precisa ser no máximo 500 kg." }),
  altura: z
    .number({ error: "Informe uma altura válida em metros (ex.: 1,75)." })
    .positive({ error: "A altura precisa ser maior que zero." })
    .max(3, { error: "A altura precisa ser no máximo 3 m." }),
});

export function toFieldErrors(error: z.ZodError<z.infer<typeof calcularImcSchema>>): ImcFieldErrors {
  const { fieldErrors } = z.flattenError(error);
  return {
    peso: fieldErrors.peso?.[0],
    altura: fieldErrors.altura?.[0],
  };
}
