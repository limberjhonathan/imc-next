import { Box, Typography } from "@mui/material";
import { ESCALA_IMC, SEGMENTOS_ESCALA } from "@/consts/imc";
import type { ImcClassificacao } from "@/services/imc/types";
import { COLORS } from "@/styles/colors";
import { formatDecimal } from "@/utils/formatNumber";
import * as S from "./style";

interface ImcEscalaProps {
  imc?: number;
  classificacao?: ImcClassificacao;
}

const LIMITES = [18.5, 24.9, 30];

function posicao(valor: number): number {
  const limitado = Math.min(Math.max(valor, ESCALA_IMC.min), ESCALA_IMC.max);
  return ((limitado - ESCALA_IMC.min) / (ESCALA_IMC.max - ESCALA_IMC.min)) * 100;
}

/** Régua colorida das faixas de IMC, com marcador opcional. */
export default function ImcEscala({ imc, classificacao }: ImcEscalaProps) {
  const temMarcador = imc !== undefined && classificacao !== undefined;

  return (
    <Box sx={S.wrapper} aria-hidden>
      <Box sx={S.bar}>
        {SEGMENTOS_ESCALA.map((segmento) => (
          <Box
            key={segmento.classificacao}
            sx={[
              S.segment,
              {
                flexGrow: segmento.fim - segmento.inicio,
                backgroundColor: COLORS.imc[segmento.classificacao].main,
                opacity: !temMarcador || segmento.classificacao === classificacao ? 1 : 0.3,
              },
            ]}
          />
        ))}
      </Box>

      {temMarcador && (
        <Box sx={[S.marker, { left: `${posicao(imc)}%`, borderColor: COLORS.imc[classificacao].main }]} />
      )}

      {LIMITES.map((limite) => (
        <Typography key={limite} sx={[S.tick, { left: `${posicao(limite)}%` }]}>
          {formatDecimal(limite, 1)}
        </Typography>
      ))}
    </Box>
  );
}
