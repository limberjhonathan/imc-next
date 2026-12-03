"use client";

import { Box, Typography } from "@mui/material";
import { Form, Formik } from "formik";
import { ArrowRight } from "lucide-react";
import ButtonPrimary from "@/components/form/Buttons/ButtonPrimary";
import FormInputField from "@/components/form/FormInputField";
import ImcEscala from "../ImcEscala";
import ImcResultado from "../ImcResultado";
import { validationSchema } from "./scheme";
import { useImcForm } from "./useImcForm";
import * as S from "./style";

export default function ImcForm() {
  const { initialValues, handleSubmit, resultado, isLoading } = useImcForm();

  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        validateOnChange={false}
        validateOnBlur={false}
      >
        {({ isSubmitting }) => (
          <Form noValidate>
            <Box sx={S.fields}>
              <FormInputField name="peso" label="Peso" placeholder="70" suffix="kg" inputMode="decimal" />
              <FormInputField name="altura" label="Altura" placeholder="1,75" suffix="m" inputMode="decimal" />
            </Box>

            <ButtonPrimary
              type="submit"
              fullWidth
              label="Calcular IMC"
              loadingLabel="Calculando no servidor..."
              icon={<ArrowRight size={18} aria-hidden />}
              isLoading={isSubmitting || isLoading}
            />
          </Form>
        )}
      </Formik>

      <Box sx={S.resultArea} aria-live="polite">
        {resultado ? (
          <ImcResultado key={`${resultado.processadoEm}-${resultado.imc}`} resultado={resultado} />
        ) : (
          <Box sx={S.empty}>
            <Typography sx={S.emptyText}>Seu resultado aparece aqui, na régua de classificação.</Typography>
            <ImcEscala />
          </Box>
        )}
      </Box>
    </>
  );
}
