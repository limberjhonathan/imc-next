import { Box, Typography } from "@mui/material";
import { Ruler, Server } from "lucide-react";
import { FAIXAS_IMC } from "@/consts/imc";
import type { IImcResultado } from "@/services/imc/types";
import { COLORS } from "@/styles/colors";
import { formatDecimal } from "@/utils/formatNumber";
import ImcEscala from "../ImcEscala";
import * as S from "./style";

interface ImcResultadoProps {
  resultado: IImcResultado;
}

export default function ImcResultado({ resultado }: ImcResultadoProps) {
  const cor = COLORS.imc[resultado.classificacao];
  const faixa = FAIXAS_IMC.find((f) => f.classificacao === resultado.classificacao);

  return (
    <Box
      component="section"
      aria-label="Resultado do IMC"
      sx={[S.resultado, { borderColor: cor.light, backgroundColor: COLORS.white }]}
    >
      <Box sx={S.topo}>
        <Typography sx={S.valor}>
          {formatDecimal(resultado.imc)}
          <small>kg/m²</small>
        </Typography>
        <Box sx={[S.chip, { backgroundColor: cor.main }]}>{resultado.classificacao}</Box>
      </Box>

      {faixa && <Typography sx={S.descricao}>{faixa.descricao}</Typography>}

      <ImcEscala imc={resultado.imc} classificacao={resultado.classificacao} />

      {faixa && <Typography sx={S.orientacao}>{faixa.orientacao}</Typography>}

      <Box sx={S.rodape}>
        <Box component="span" sx={S.rodapeItem}>
          <Server size={14} aria-hidden />
          Calculado no servidor às <strong>{resultado.processadoEm}</strong> em{" "}
          <strong>{formatDecimal(resultado.duracaoMs)} ms</strong>
        </Box>
        <Box component="span" sx={S.rodapeItem}>
          <Ruler size={14} aria-hidden />
          {formatDecimal(resultado.peso, 1)} kg · {formatDecimal(resultado.altura)} m
        </Box>
      </Box>
    </Box>
  );
}
