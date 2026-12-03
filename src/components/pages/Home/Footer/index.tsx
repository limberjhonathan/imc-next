import { Box, Typography } from "@mui/material";
import { COLORS } from "@/styles/colors";
import type { Sx } from "@/styles/types";
import { container } from "../style";

const INTEGRANTES = ["Limber Jhonathan Mamani Zarate", "Vinicius Franco dos Santos Moreira"];

const footer: Sx = {
  ...container,
  py: 4,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  gap: 3,
  flexWrap: "wrap",
  borderTop: `1px solid ${COLORS.gray[200]}`,
  fontSize: "14px",
  color: COLORS.gray[500],
};

const titulo: Sx = {
  mb: 0.75,
  fontSize: "12px",
  fontWeight: 600,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: COLORS.gray[500],
};

const nomes: Sx = {
  listStyle: "none",
  p: 0,
  m: 0,
  display: "grid",
  gap: 0.25,
  fontSize: "15px",
  fontWeight: 500,
  color: COLORS.gray[800],
};

export default function Footer() {
  return (
    <Box component="footer" sx={footer}>
      <Box>
        <Typography sx={titulo}>Integrantes</Typography>
        <Box component="ul" sx={nomes}>
          {INTEGRANTES.map((nome) => (
            <li key={nome}>{nome}</li>
          ))}
        </Box>
      </Box>

      <Box sx={{ textAlign: "right" }}>
        <Typography sx={{ fontSize: "inherit" }}>
          Intelligent Web Development · MBA ES_31 · Atividade Modelos de distribuição
        </Typography>
        <Typography sx={{ fontSize: "inherit" }}>Next.js 16 · React 19 · MUI · Server Actions · PWA</Typography>
      </Box>
    </Box>
  );
}
