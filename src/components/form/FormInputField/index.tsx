"use client";

import { ReactNode } from "react";
import { Box, InputBase, Typography } from "@mui/material";
import { useField } from "formik";
import { COLORS } from "@/styles/colors";

interface FormInputFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  suffix?: ReactNode;
  hint?: string;
  inputMode?: "text" | "decimal" | "numeric";
  autoFocus?: boolean;
}

export default function FormInputField({
  name,
  label,
  placeholder = "",
  suffix,
  hint,
  inputMode = "text",
  autoFocus,
}: FormInputFieldProps) {
  const [field, meta] = useField<string>(name);
  const hasError = meta.touched && !!meta.error;
  const describedBy = hasError ? `${name}-erro` : hint ? `${name}-dica` : undefined;

  return (
    <Box>
      <Typography
        component="label"
        htmlFor={name}
        sx={{ display: "block", mb: 1, fontSize: "14px", fontWeight: 600, color: COLORS.gray[800] }}
      >
        {label}
      </Typography>

      <InputBase
        id={name}
        {...field}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        fullWidth
        endAdornment={
          suffix && (
            <Typography component="span" sx={{ color: COLORS.gray[500], fontSize: "15px", fontWeight: 500, ml: 1 }}>
              {suffix}
            </Typography>
          )
        }
        inputProps={{
          inputMode,
          "aria-invalid": hasError,
          "aria-describedby": describedBy,
        }}
        sx={{
          height: 56,
          px: 2,
          borderRadius: "12px",
          border: "1.5px solid",
          borderColor: hasError ? COLORS.status.error.main : COLORS.gray[300],
          backgroundColor: COLORS.white,
          color: COLORS.gray[900],
          fontSize: "20px",
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
          transition: "border-color .2s ease, box-shadow .2s ease",
          "& input::placeholder": { color: COLORS.gray[400], opacity: 1, fontWeight: 500 },
          "&:hover": { borderColor: hasError ? COLORS.status.error.main : COLORS.gray[400] },
          "&.Mui-focused": {
            borderColor: hasError ? COLORS.status.error.main : COLORS.primary[800],
            boxShadow: `0 0 0 4px ${hasError ? COLORS.status.error.light : COLORS.primary[300]}`,
          },
        }}
      />

      {hasError ? (
        <Typography id={`${name}-erro`} role="alert" sx={{ mt: 0.75, fontSize: "13px", color: COLORS.status.error.dark }}>
          {meta.error}
        </Typography>
      ) : (
        hint && (
          <Typography id={`${name}-dica`} sx={{ mt: 0.75, fontSize: "13px", color: COLORS.gray[500] }}>
            {hint}
          </Typography>
        )
      )}
    </Box>
  );
}
