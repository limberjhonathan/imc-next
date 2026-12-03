import { Suspense } from "react";
import { Box, Typography } from "@mui/material";
import { CircleCheck, Sparkles } from "lucide-react";
import ImcForm from "../ImcForm";
import RenderBadge, { RenderBadgeSkeleton } from "../RenderBadge";
import * as S from "./style";

const DESTAQUES = [
  <>HTML gerado pelo servidor a cada requisição</>,
  <>Cálculo em Server Action, sem nenhuma API externa</>,
  <>
    A mesma regra também responde em <code>POST /api/imc</code>
  </>,
];

export default function Hero() {
  return (
    <Box component="section" id="calculadora" aria-labelledby="hero-titulo" sx={S.hero}>
      <Box>
        <Box sx={S.eyebrow}>
          <Sparkles size={14} aria-hidden />
          Atividade · Modelos de distribuição
        </Box>

        <Typography id="hero-titulo" component="h1" sx={S.title}>
          Seu IMC, calculado e renderizado{" "}
          <Box component="span" sx={S.highlight}>
            no servidor.
          </Box>
        </Typography>

        <Typography sx={S.lead}>
          Uma calculadora feita com Next.js usando <strong>Server Side Rendering</strong>: a página chega pronta e o
          cálculo acontece no servidor, não no seu navegador.
        </Typography>

        <Box component="ul" sx={S.bullets}>
          {DESTAQUES.map((texto, i) => (
            <Box component="li" key={i} sx={S.bullet}>
              <CircleCheck size={20} aria-hidden />
              <span>{texto}</span>
            </Box>
          ))}
        </Box>

        <Suspense fallback={<RenderBadgeSkeleton />}>
          <RenderBadge />
        </Suspense>
      </Box>

      <Box sx={S.calculatorCard}>
        <Box sx={S.cardHeader}>
          <Box>
            <Typography component="h2" sx={S.cardTitle}>
              Calcule seu IMC
            </Typography>
            <Typography sx={S.cardSub}>Informe seu peso e sua altura.</Typography>
          </Box>
          <Box sx={S.formula} aria-label="Fórmula: IMC igual a peso dividido pela altura ao quadrado">
            peso ÷ altura²
          </Box>
        </Box>

        <ImcForm />
      </Box>
    </Box>
  );
}
