import { Box, Typography } from "@mui/material";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { section } from "../style";
import { MODELOS } from "./modelos";
import * as S from "./style";

export default function ModelosDistribuicao() {
  return (
    <Box component="section" id="modelos" aria-labelledby="modelos-titulo" sx={section}>
      <SectionTitle
        id="modelos-titulo"
        eyebrow="Aula 01"
        title="Os modelos de distribuição"
        description="Cada abordagem decide onde a página é montada. Para esta atividade, a escolhida foi SSR."
      />

      <Box component="ul" sx={S.grid}>
        {MODELOS.map(({ sigla, nome, ondeRenderiza, exemplos, icon: Icon, escolhido, tambemAplicado }) => (
          <Box component="li" key={sigla} sx={escolhido ? S.modeloEscolhido : S.modelo}>
            <Box sx={S.topo}>
              <Box sx={escolhido ? S.iconeEscolhido : S.icone}>
                <Icon size={escolhido ? 26 : 22} aria-hidden />
              </Box>
              {escolhido && <Box sx={S.badge}>Abordagem escolhida</Box>}
              {tambemAplicado && <Box sx={S.badgeSecundario}>Também aplicado</Box>}
            </Box>

            <Typography component="h3" sx={escolhido ? S.siglaEscolhido : S.sigla}>
              {sigla}
            </Typography>
            <Typography sx={escolhido ? S.nomeEscolhido : S.nome}>{nome}</Typography>

            <Typography sx={escolhido ? S.detalheEscolhido : S.detalhe}>
              <strong>Onde renderiza</strong>
              {ondeRenderiza}
            </Typography>
            <Typography sx={escolhido ? S.detalheEscolhido : S.detalhe}>
              <strong>Exemplos</strong>
              {exemplos}
            </Typography>

            {tambemAplicado && (
              <Typography sx={S.complemento}>
                O app pode ser instalado pelo botão “Instalar app” e abre a última página salva sem internet.
              </Typography>
            )}

            {escolhido && (
              <Typography sx={S.porque}>
                O resultado do IMC é um conteúdo dinâmico e depende de uma regra de negócio. Com SSR, a regra fica no
                servidor, a página chega pronta e a interface e a API vivem no mesmo projeto Next.js.
              </Typography>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
