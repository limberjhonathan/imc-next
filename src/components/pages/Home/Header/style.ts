import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { mqTabletSm } from "@/utils/mediaQuery";
import { container, headingFont } from "../style";

export const header: Sx = {
  position: "sticky",
  top: 0,
  zIndex: 10,
  backgroundColor: COLORS.white,
  borderBottom: `1px solid ${COLORS.gray[200]}`,
};

export const inner: Sx = {
  ...container,
  height: 68,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 3,
};

export const brand: Sx = {
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  color: COLORS.gray[900],
  textDecoration: "none",
};

export const logoMark: Sx = {
  width: 36,
  height: 36,
  borderRadius: "10px",
  display: "grid",
  placeItems: "center",
  color: COLORS.white,
  backgroundColor: COLORS.primary[800],
};

export const brandName: Sx = {
  fontFamily: headingFont,
  fontWeight: 600,
  fontSize: "17px",
  lineHeight: 1.1,
};

export const brandSub: Sx = {
  fontSize: "12px",
  color: COLORS.gray[500],
};

export const nav: Sx = {
  display: "flex",
  alignItems: "center",
  gap: 0.5,
  [mqTabletSm]: { display: "none" },
};

export const navLink: Sx = {
  px: 1.5,
  py: 1,
  borderRadius: "8px",
  fontSize: "14px",
  fontWeight: 500,
  color: COLORS.gray[600],
  textDecoration: "none",
  transition: "background-color .15s ease, color .15s ease",
  "&:hover": { backgroundColor: COLORS.primary[300], color: COLORS.primary[900] },
  "&:focus-visible": { outline: `2px solid ${COLORS.primary[800]}`, outlineOffset: 2 },
};

export const stackChip: Sx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  px: 1.5,
  py: 0.75,
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 600,
  color: COLORS.primary[900],
  backgroundColor: COLORS.white,
  border: `1px solid ${COLORS.primary[400]}`,
  whiteSpace: "nowrap",
};
