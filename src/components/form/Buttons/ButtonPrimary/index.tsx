"use client";

import { ReactNode } from "react";
import { Button, ButtonProps } from "@mui/material";
import Spinner from "@/components/ui/Spinner";
import { COLORS } from "@/styles/colors";

type Props = ButtonProps & {
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  label?: string;
  isLoading?: boolean;
  loadingLabel?: string;
};

export default function ButtonPrimary({
  icon,
  iconPosition = "right",
  label,
  children,
  isLoading,
  loadingLabel,
  disabled,
  sx,
  ...props
}: Props) {
  const content = isLoading ? (
    <>
      <Spinner color={COLORS.white} size={18} />
      {loadingLabel && <span style={{ marginLeft: 10 }}>{loadingLabel}</span>}
    </>
  ) : (
    (label ?? children)
  );

  return (
    <Button
      variant="contained"
      disableElevation
      startIcon={!isLoading && icon && iconPosition === "left" ? icon : undefined}
      endIcon={!isLoading && icon && iconPosition === "right" ? icon : undefined}
      disabled={disabled || isLoading}
      sx={{
        backgroundColor: COLORS.primary[800],
        color: COLORS.white,
        borderRadius: "10px",
        height: "52px",
        px: 3,
        fontSize: "16px",
        fontWeight: 600,
        textTransform: "none",
        transition: "background-color .15s ease",
        "&:hover": { backgroundColor: COLORS.primary[900] },
        "&:focus-visible": { outline: `3px solid ${COLORS.primary[500]}`, outlineOffset: 2 },
        "&.Mui-disabled": { backgroundColor: COLORS.primary[700], color: COLORS.white },
        ...sx,
      }}
      {...props}
    >
      {content}
    </Button>
  );
}
