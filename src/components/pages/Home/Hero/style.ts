import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { mqMobile, mqTabletSm } from "@/utils/mediaQuery";
import { card, container, headingFont } from "../style";

export const hero: Sx = {
  ...container,
  pt: 10,
  pb: 12,
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 480px)",
  gap: 8,
  alignItems: "center",
  scrollMarginTop: "80px",
  [mqTabletSm]: { gridTemplateColumns: "1fr", gap: 6, pt: 6 },
  [mqMobile]: { px: 2.5, pb: 8 },
};

export const eyebrow: Sx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  px: 1.5,
  py: 0.75,
  mb: 3,
  borderRadius: "999px",
  fontSize: "13px",
  fontWeight: 600,
  color: COLORS.primary[900],
  backgroundColor: COLORS.primary[300],
  border: `1px solid ${COLORS.primary[400]}`,
};

export const title: Sx = {
  fontFamily: headingFont,
  fontSize: "58px",
  fontWeight: 700,
  lineHeight: 1.05,
  letterSpacing: "-0.035em",
  color: COLORS.gray[900],
  [mqTabletSm]: { fontSize: "46px" },
  [mqMobile]: { fontSize: "38px" },
};

export const highlight: Sx = {
  color: COLORS.primary[800],
};

export const lead: Sx = {
  mt: 3,
  maxWidth: 540,
  fontSize: "18px",
  lineHeight: 1.65,
  color: COLORS.gray[600],
};

export const bullets: Sx = {
  listStyle: "none",
  p: 0,
  m: 0,
  mt: 4,
  mb: 4,
  display: "grid",
  gap: 1.5,
};

export const bullet: Sx = {
  display: "flex",
  alignItems: "flex-start",
  gap: 1.5,
  fontSize: "15px",
  color: COLORS.gray[700],
  "& svg": { flexShrink: 0, color: COLORS.status.success.main, mt: "2px" },
  "& code": {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "13px",
    px: 0.75,
    py: 0.25,
    borderRadius: "6px",
    backgroundColor: COLORS.gray[100],
    color: COLORS.primary[900],
  },
};

export const calculatorCard: Sx = {
  ...card,
  p: 4,
  [mqMobile]: { p: 2.5 },
};

export const cardHeader: Sx = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 2,
  mb: 3.5,
};

export const cardTitle: Sx = {
  fontFamily: headingFont,
  fontSize: "22px",
  fontWeight: 600,
  color: COLORS.gray[900],
};

export const cardSub: Sx = {
  mt: 0.5,
  fontSize: "14px",
  color: COLORS.gray[500],
};

export const formula: Sx = {
  flexShrink: 0,
  px: 1.5,
  py: 0.75,
  borderRadius: "10px",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
  fontSize: "13px",
  fontWeight: 600,
  color: COLORS.primary[900],
  backgroundColor: COLORS.primary[200],
  border: `1px solid ${COLORS.primary[400]}`,
};
