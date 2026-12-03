import { Box, Typography } from "@mui/material";
import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { container } from "../style";

const footer: Sx = {
  ...container,
  py: 4,
  display: "flex",
  justifyContent: "space-between",
  gap: 2,
  flexWrap: "wrap",
  borderTop: `1px solid ${COLORS.gray[200]}`,
  fontSize: "14px",
  color: COLORS.gray[500],
};

export default function Footer() {
  return (
    <Box component="footer" sx={footer}>
      <Typography component="span" sx={{ fontSize: "inherit" }}>
        Intelligent Web Development · MBA ES_31 · Atividade Modelos de distribuição
      </Typography>
      <Typography component="span" sx={{ fontSize: "inherit" }}>
        Next.js 16 · React 19 · MUI · Server Actions
      </Typography>
    </Box>
  );
}
