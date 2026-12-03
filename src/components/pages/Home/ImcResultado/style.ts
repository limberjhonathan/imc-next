import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { headingFont } from "../style";

export const resultado: Sx = {
  p: 2.5,
  borderRadius: "12px",
  border: "1px solid",
  animation: "surgir .2s ease-out",
  "@keyframes surgir": {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
};

export const topo: Sx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 2,
  flexWrap: "wrap",
};

export const valor: Sx = {
  fontFamily: headingFont,
  fontSize: "48px",
  fontWeight: 700,
  lineHeight: 1,
  letterSpacing: "-0.03em",
  color: COLORS.gray[900],
  fontVariantNumeric: "tabular-nums",
  "& small": { ml: 0.75, fontSize: "16px", fontWeight: 500, color: COLORS.gray[500], letterSpacing: 0 },
};

export const chip: Sx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  px: 1.5,
  py: 0.75,
  borderRadius: "999px",
  fontSize: "14px",
  fontWeight: 700,
  color: COLORS.white,
};

export const descricao: Sx = {
  mt: 1.5,
  fontSize: "15px",
  fontWeight: 600,
  color: COLORS.gray[800],
};

export const orientacao: Sx = {
  fontSize: "14px",
  lineHeight: 1.55,
  color: COLORS.gray[600],
};

export const rodape: Sx = {
  mt: 2,
  pt: 1.75,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 1,
  flexWrap: "wrap",
  borderTop: `1px solid ${COLORS.gray[200]}`,
  fontSize: "12px",
  color: COLORS.gray[500],
  "& strong": { color: COLORS.gray[700], fontVariantNumeric: "tabular-nums" },
};

export const rodapeItem: Sx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
};
