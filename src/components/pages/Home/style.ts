import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { mqMobile } from "@/utils/mediaQuery";

export const container: Sx = {
  width: "100%",
  maxWidth: 1200,
  mx: "auto",
  px: 4,
  [mqMobile]: { px: 2.5 },
};

export const section: Sx = {
  ...container,
  py: 12,
  scrollMarginTop: "80px",
  [mqMobile]: { px: 2.5, py: 8 },
};

export const card: Sx = {
  backgroundColor: COLORS.white,
  border: `1px solid ${COLORS.gray[200]}`,
  borderRadius: "14px",
};

export const page: Sx = {
  minHeight: "100vh",
  backgroundColor: COLORS.background,
};

export const headingFont = "var(--font-lexend-deca), var(--font-inter), sans-serif";
