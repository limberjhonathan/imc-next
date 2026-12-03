import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";

export const wrapper: Sx = {
  position: "relative",
  pt: 1.5,
  pb: 3.5,
};

export const bar: Sx = {
  display: "flex",
  gap: "3px",
  height: 10,
};

export const segment: Sx = {
  flexBasis: 0,
  transition: "opacity .4s ease",
  "&:first-of-type": { borderRadius: "999px 0 0 999px" },
  "&:last-of-type": { borderRadius: "0 999px 999px 0" },
};

export const marker: Sx = {
  position: "absolute",
  top: "7px",
  width: 20,
  height: 20,
  borderRadius: "50%",
  backgroundColor: COLORS.white,
  borderWidth: 4,
  borderStyle: "solid",
  transform: "translateX(-50%)",
  transition: "left .6s cubic-bezier(.22, 1, .36, 1), border-color .3s ease",
};

export const tick: Sx = {
  position: "absolute",
  bottom: 0,
  transform: "translateX(-50%)",
  fontSize: "12px",
  fontWeight: 500,
  color: COLORS.gray[500],
  fontVariantNumeric: "tabular-nums",
};
