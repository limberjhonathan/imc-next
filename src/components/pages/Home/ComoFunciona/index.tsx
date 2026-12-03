import { Box, Typography } from "@mui/material";
import { CircleCheck, Cpu, Globe, MonitorCheck, Send, TriangleAlert } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { COLORS } from "@/styles/colors";
import { section } from "../style";
import * as S from "./style";

const PASSOS = [
  {
    icon: Globe,
    titulo: "Requisição",
    texto: "O navegador pede a página. O Next.js monta o HTML no servidor com React Server Components e entrega a tela pronta.",
  },
  {
    icon: Send,
    titulo: "Envio do formulário",
    texto: "Ao clicar em calcular, o formulário chama uma Server Action. Esse código roda só no servidor.",
  },
  {
    icon: Cpu,
    titulo: "Validação e cálculo",
    texto: "O servidor valida os dados com Zod, aplica IMC = peso ÷ altura² e classifica nas faixas do enunciado.",
  },
  {
    icon: MonitorCheck,
    titulo: "Resposta",
    texto: "O resultado volta para a página e o React atualiza apenas o cartão do resultado.",
  },
];

const VANTAGENS = [
  "A página chega pronta: melhor SEO e primeira exibição mais rápida.",
  "A regra de negócio fica no servidor e não é enviada ao navegador.",
  "Uma única aplicação entrega a interface e a API, sem CORS.",
];

const LIMITACOES = [
  "Cada cálculo depende do servidor: não funciona offline, ao contrário de um PWA.",
  "Gera mais carga no servidor do que um SPA ou SSG servido por CDN.",
];

export default function ComoFunciona() {
  return (
    <Box component="section" id="como-funciona" aria-labelledby="como-funciona-titulo" sx={section}>
      <SectionTitle
        id="como-funciona-titulo"
        eyebrow="Server Side Rendering"
        title="Como o SSR acontece neste projeto"
        description="O conteúdo dinâmico é criado do lado do servidor. O navegador só exibe o resultado."
      />

      <Box component="ol" sx={S.steps}>
        {PASSOS.map(({ icon: Icon, titulo, texto }, i) => (
          <Box component="li" key={titulo} sx={S.step}>
            <Box sx={S.stepTop}>
              <Box sx={S.stepIcon}>
                <Icon size={22} aria-hidden />
              </Box>
              <Typography sx={S.stepNumber} aria-hidden>
                0{i + 1}
              </Typography>
            </Box>
            <Typography component="h3" sx={S.stepTitle}>
              {titulo}
            </Typography>
            <Typography sx={S.stepText}>{texto}</Typography>
          </Box>
        ))}
      </Box>

      <Box sx={S.bottom}>
        <Box sx={S.prosCard}>
          <Typography component="h3" sx={S.listTitle}>
            Vantagens
          </Typography>
          <Box component="ul" sx={S.list}>
            {VANTAGENS.map((texto) => (
              <Box component="li" key={texto} sx={S.listItem}>
                <CircleCheck size={18} color={COLORS.status.success.main} aria-hidden />
                {texto}
              </Box>
            ))}
          </Box>

          <Box sx={S.divider} />

          <Typography component="h3" sx={S.listTitle}>
            Limitações
          </Typography>
          <Box component="ul" sx={S.list}>
            {LIMITACOES.map((texto) => (
              <Box component="li" key={texto} sx={S.listItem}>
                <TriangleAlert size={18} color={COLORS.status.warning.main} aria-hidden />
                {texto}
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={S.codeCard}>
          <Box sx={S.codeBar}>
            <i />
            <i />
            <i />
            <Box component="span" sx={{ ml: 1 }}>
              API interna · src/app/api/imc/route.ts
            </Box>
          </Box>
          <Box component="pre" sx={S.pre}>
            <Box component="span" sx={S.tokens.method}>POST</Box> /api/imc{"\n"}
            <Box component="span" sx={S.tokens.muted}>Content-Type: application/json</Box>{"\n\n"}
            {"{ "}<Box component="span" sx={S.tokens.key}>&quot;peso&quot;</Box>: <Box component="span" sx={S.tokens.number}>70</Box>,{" "}
            <Box component="span" sx={S.tokens.key}>&quot;altura&quot;</Box>: <Box component="span" sx={S.tokens.number}>1.75</Box>{" }"}{"\n\n"}
            <Box component="span" sx={S.tokens.muted}>{"// resposta"}</Box>{"\n"}
            <Box component="span" sx={S.tokens.ok}>200 OK</Box>{"\n"}
            {"{\n  "}<Box component="span" sx={S.tokens.key}>&quot;peso&quot;</Box>: <Box component="span" sx={S.tokens.number}>70</Box>,{"\n  "}
            <Box component="span" sx={S.tokens.key}>&quot;altura&quot;</Box>: <Box component="span" sx={S.tokens.number}>1.75</Box>,{"\n  "}
            <Box component="span" sx={S.tokens.key}>&quot;imc&quot;</Box>: <Box component="span" sx={S.tokens.number}>22.86</Box>,{"\n  "}
            <Box component="span" sx={S.tokens.key}>&quot;classificacao&quot;</Box>: <Box component="span" sx={S.tokens.string}>&quot;Normal&quot;</Box>{"\n}"}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
