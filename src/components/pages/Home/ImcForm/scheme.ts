import * as Yup from "yup";
import { parseDecimal } from "@/utils/parseDecimal";

function decimalPositivo(obrigatorio: string, invalido: string, maximo: number, msgMaximo: string) {
  return Yup.string()
    .trim()
    .required(obrigatorio)
    .test("decimal", invalido, (valor) => {
      const numero = parseDecimal(valor);
      return Number.isFinite(numero) && numero > 0;
    })
    .test("maximo", msgMaximo, (valor) => !(parseDecimal(valor) > maximo));
}

/** Validação rápida no navegador. A regra oficial roda de novo no servidor (Zod). */
export const validationSchema = Yup.object({
  peso: decimalPositivo("Informe seu peso.", "Use um número, ex.: 70 ou 70,5.", 500, "Máximo de 500 kg."),
  altura: decimalPositivo("Informe sua altura.", "Use metros, ex.: 1,75.", 3, "Use metros, ex.: 1,75."),
});
