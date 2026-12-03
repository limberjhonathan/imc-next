import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { mqTablet, mqTabletSm } from "@/utils/mediaQuery";
import { card, headingFont } from "../style";

export const steps: Sx = {
  listStyle: "none",
  p: 0,
  m: 0,
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: 2.5,
  counterReset: "passo",
  [mqTablet]: { gridTemplateColumns: "repeat(2, 1fr)" },
  [mqTabletSm]: { gridTemplateColumns: "1fr" },
};

export const step: Sx = {
  ...card,
  p: 3,
  position: "relative",
};

export const stepTop: Sx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  mb: 2.5,
};

export const stepIcon: Sx = {
  width: 44,
  height: 44,
  borderRadius: "12px",
  display: "grid",
  placeItems: "center",
  color: COLORS.primary[800],
  backgroundColor: COLORS.primary[300],
};

export const stepNumber: Sx = {
  fontFamily: headingFont,
  fontSize: "32px",
  fontWeight: 700,
  color: COLORS.gray[200],
  lineHeight: 1,
};

export const stepTitle: Sx = {
  fontFamily: headingFont,
  fontSize: "18px",
  fontWeight: 600,
  color: COLORS.gray[900],
  mb: 1,
};

export const stepText: Sx = {
  fontSize: "14px",
  lineHeight: 1.6,
  color: COLORS.gray[600],
};

export const bottom: Sx = {
  mt: 3,
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.15fr)",
  gap: 2.5,
  [mqTabletSm]: { gridTemplateColumns: "1fr" },
};

export const prosCard: Sx = {
  ...card,
  p: 3.5,
};

export const listTitle: Sx = {
  fontFamily: headingFont,
  fontSize: "18px",
  fontWeight: 600,
  color: COLORS.gray[900],
  mb: 2,
};

export const list: Sx = {
  listStyle: "none",
  p: 0,
  m: 0,
  display: "grid",
  gap: 1.5,
};

export const listItem: Sx = {
  display: "flex",
  gap: 1.25,
  fontSize: "14px",
  lineHeight: 1.5,
  color: COLORS.gray[700],
  "& svg": { flexShrink: 0, mt: "2px" },
};

export const divider: Sx = {
  my: 2.5,
  borderTop: `1px solid ${COLORS.gray[200]}`,
};

export const codeCard: Sx = {
  borderRadius: "14px",
  overflow: "hidden",
  backgroundColor: COLORS.code.background,
  border: `1px solid ${COLORS.code.border}`,
};

export const codeBar: Sx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  px: 2.5,
  py: 1.5,
  borderBottom: `1px solid ${COLORS.code.border}`,
  fontSize: "12px",
  color: COLORS.code.muted,
  "& i": { width: 10, height: 10, borderRadius: "50%", backgroundColor: COLORS.code.border },
};

export const pre: Sx = {
  m: 0,
  p: 2.5,
  overflowX: "auto",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  fontSize: "13.5px",
  lineHeight: 1.75,
  color: COLORS.code.text,
};

export const tokens = {
  muted: { color: COLORS.code.muted },
  key: { color: COLORS.code.key },
  string: { color: COLORS.code.string },
  number: { color: COLORS.code.number },
  method: { color: COLORS.white, fontWeight: 700 },
  ok: { color: COLORS.status.success.main, fontWeight: 700 },
} satisfies Record<string, Sx>;
