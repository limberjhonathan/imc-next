import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";

export const button: Sx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  height: 36,
  px: 1.75,
  borderRadius: "8px",
  border: "none",
  fontFamily: "inherit",
  fontSize: "14px",
  fontWeight: 600,
  whiteSpace: "nowrap",
  cursor: "pointer",
  color: COLORS.white,
  backgroundColor: COLORS.primary[800],
  transition: "background-color .15s ease",
  "&:hover": { backgroundColor: COLORS.primary[900] },
  "&:focus-visible": { outline: `3px solid ${COLORS.primary[500]}`, outlineOffset: 2 },
};

export const installed: Sx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  height: 36,
  px: 1.5,
  borderRadius: "8px",
  fontSize: "13px",
  fontWeight: 600,
  whiteSpace: "nowrap",
  color: COLORS.status.success.dark,
  backgroundColor: COLORS.status.success.light,
};
