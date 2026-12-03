import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";

export const badge: Sx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1.25,
  px: 1.75,
  py: 1,
  borderRadius: "999px",
  backgroundColor: COLORS.white,
  border: `1px solid ${COLORS.gray[200]}`,
  fontSize: "13px",
  color: COLORS.gray[700],
};

export const dot: Sx = {
  position: "relative",
  width: 8,
  height: 8,
  borderRadius: "50%",
  backgroundColor: COLORS.status.success.main,
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: "50%",
    backgroundColor: COLORS.status.success.main,
    animation: "pulso 1.8s ease-out infinite",
  },
  "@keyframes pulso": {
    "0%": { transform: "scale(1)", opacity: 0.7 },
    "100%": { transform: "scale(3)", opacity: 0 },
  },
};

export const hora: Sx = {
  fontWeight: 700,
  color: COLORS.gray[900],
  fontVariantNumeric: "tabular-nums",
};

export const skeleton: Sx = {
  ...badge,
  width: 300,
  height: 38,
  color: COLORS.gray[400],
};
