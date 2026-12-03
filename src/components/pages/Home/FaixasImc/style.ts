import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { mqTablet, mqTabletSm } from "@/utils/mediaQuery";
import { card, headingFont } from "../style";

export const escala: Sx = {
  ...card,
  px: 4,
  pt: 3,
  pb: 2,
  mb: 2.5,
};

export const grid: Sx = {
  listStyle: "none",
  p: 0,
  m: 0,
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: 2.5,
  [mqTablet]: { gridTemplateColumns: "repeat(2, 1fr)" },
  [mqTabletSm]: { gridTemplateColumns: "1fr" },
};

export const faixa: Sx = {
  ...card,
  p: 3,
  position: "relative",
  overflow: "hidden",
  borderTopWidth: 4,
  borderTopStyle: "solid",
};

export const nome: Sx = {
  fontFamily: headingFont,
  fontSize: "20px",
  fontWeight: 600,
  color: COLORS.gray[900],
};

export const intervalo: Sx = {
  mt: 1,
  mb: 1.5,
  fontSize: "15px",
  fontWeight: 700,
  fontVariantNumeric: "tabular-nums",
  "& small": { fontWeight: 500, color: COLORS.gray[500] },
};

export const descricao: Sx = {
  fontSize: "14px",
  lineHeight: 1.55,
  color: COLORS.gray[600],
};
