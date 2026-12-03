"use client";

import type { FormikHelpers } from "formik";
import { toast } from "react-toastify";
import { ImcMutationError, useCalcularImc } from "@/hooks/mutations/imc/useImcMutations";
import { parseDecimal } from "@/utils/parseDecimal";
import { initialValues } from "./values";
import type { ImcFormValues } from "./values";

export function useImcForm() {
  const calcularImc = useCalcularImc();

  const handleSubmit = async (values: ImcFormValues, { setFieldError }: FormikHelpers<ImcFormValues>) => {
    try {
      await calcularImc.mutateAsync({
        peso: parseDecimal(values.peso),
        altura: parseDecimal(values.altura),
      });
    } catch (error) {
      if (error instanceof ImcMutationError && error.fieldErrors) {
        const { peso, altura } = error.fieldErrors;
        if (peso) setFieldError("peso", peso);
        if (altura) setFieldError("altura", altura);
        if (peso || altura) return;
      }
      toast.error(error instanceof Error ? error.message : "Não foi possível calcular o IMC.");
    }
  };

  return {
    initialValues,
    handleSubmit,
    resultado: calcularImc.data,
    isLoading: calcularImc.isPending,
  };
}
