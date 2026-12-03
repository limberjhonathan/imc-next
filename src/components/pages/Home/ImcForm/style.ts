import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { mqMobile } from "@/utils/mediaQuery";

export const fields: Sx = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 2,
  mb: 2.5,
  [mqMobile]: { gridTemplateColumns: "1fr" },
};

export const resultArea: Sx = {
  mt: 3,
};

export const empty: Sx = {
  p: 2.5,
  borderRadius: "16px",
  border: `1.5px dashed ${COLORS.gray[300]}`,
  backgroundColor: COLORS.gray[50],
};

export const emptyText: Sx = {
  fontSize: "14px",
  color: COLORS.gray[500],
  mb: 1,
};
