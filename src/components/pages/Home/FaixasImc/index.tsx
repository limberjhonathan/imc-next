import { Box, Typography } from "@mui/material";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FAIXAS_IMC } from "@/consts/imc";
import { COLORS } from "@/styles/colors";
import ImcEscala from "../ImcEscala";
import { section } from "../style";
import * as S from "./style";

export default function FaixasImc() {
  return (
    <Box component="section" id="faixas" aria-labelledby="faixas-titulo" sx={section}>
      <SectionTitle
        id="faixas-titulo"
        eyebrow="Classificação"
        title="Faixas de IMC"
        description="Os limites seguem o enunciado da atividade e são aplicados no servidor."
      />

      <Box sx={S.escala}>
        <ImcEscala />
      </Box>

      <Box component="ul" sx={S.grid}>
        {FAIXAS_IMC.map((f) => {
          const cor = COLORS.imc[f.classificacao];
          return (
            <Box component="li" key={f.classificacao} sx={[S.faixa, { borderTopColor: cor.main }]}>
              <Typography component="h3" sx={S.nome}>
                {f.classificacao}
              </Typography>
              <Typography sx={[S.intervalo, { color: cor.dark }]}>
                {f.faixa} <small>kg/m²</small>
              </Typography>
              <Typography sx={S.descricao}>{f.descricao}</Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
