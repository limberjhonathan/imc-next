import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { mqTablet, mqTabletSm } from "@/utils/mediaQuery";
import { card, headingFont } from "../style";

export const grid: Sx = {
  listStyle: "none",
  p: 0,
  m: 0,
  display: "grid",
  gridTemplateColumns: "1.4fr repeat(2, 1fr)",
  gridAutoRows: "1fr",
  gap: 2.5,
  [mqTablet]: { gridTemplateColumns: "repeat(2, 1fr)" },
  [mqTabletSm]: { gridTemplateColumns: "1fr", gridAutoRows: "auto" },
};

export const modelo: Sx = {
  ...card,
  p: 3,
  display: "flex",
  flexDirection: "column",
};

export const modeloEscolhido: Sx = {
  ...modelo,
  gridRow: "span 2",
  p: 4,
  color: COLORS.white,
  border: "none",
  backgroundColor: COLORS.primary[900],
  [mqTablet]: { gridRow: "auto", gridColumn: "1 / -1" },
};

export const topo: Sx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  mb: 2.5,
};

export const icone: Sx = {
  width: 44,
  height: 44,
  borderRadius: "12px",
  display: "grid",
  placeItems: "center",
  color: COLORS.primary[800],
  backgroundColor: COLORS.primary[300],
};

export const iconeEscolhido: Sx = {
  ...icone,
  width: 52,
  height: 52,
  color: COLORS.white,
  backgroundColor: "rgba(255, 255, 255, 0.1)",
};

export const badge: Sx = {
  px: 1.25,
  py: 0.5,
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
  color: COLORS.primary[950],
  backgroundColor: COLORS.primary[400],
};

export const sigla: Sx = {
  fontFamily: headingFont,
  fontSize: "28px",
  fontWeight: 700,
  lineHeight: 1,
  letterSpacing: "-0.02em",
  color: COLORS.gray[900],
};

export const siglaEscolhido: Sx = {
  ...sigla,
  fontSize: "56px",
  color: COLORS.white,
};

export const nome: Sx = {
  mt: 0.75,
  fontSize: "14px",
  fontWeight: 600,
  color: COLORS.gray[500],
};

export const nomeEscolhido: Sx = {
  ...nome,
  fontSize: "16px",
  color: COLORS.primary[400],
};

export const detalhe: Sx = {
  mt: 2,
  fontSize: "14px",
  lineHeight: 1.55,
  color: COLORS.gray[700],
  "& strong": { display: "block", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em", color: COLORS.gray[500], mb: 0.25 },
};

export const detalheEscolhido: Sx = {
  ...detalhe,
  fontSize: "16px",
  color: COLORS.white,
  "& strong": { display: "block", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.06em", color: COLORS.primary[500], mb: 0.25 },
};

export const porque: Sx = {
  mt: "auto",
  pt: 3,
  fontSize: "14px",
  lineHeight: 1.6,
  color: "rgba(255, 255, 255, 0.8)",
};

export const badgeSecundario: Sx = {
  px: 1.25,
  py: 0.5,
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
  color: COLORS.status.success.dark,
  backgroundColor: COLORS.status.success.light,
};

export const complemento: Sx = {
  mt: 2,
  pt: 2,
  borderTop: `1px solid ${COLORS.gray[200]}`,
  fontSize: "13px",
  lineHeight: 1.55,
  color: COLORS.gray[600],
};
