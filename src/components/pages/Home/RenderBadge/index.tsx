import { Box } from "@mui/material";
import { connection } from "next/server";
import { formatHora } from "@/utils/formatHora";
import * as S from "./style";

/**
 * Server Component dinâmico: roda no servidor a CADA requisição.
 * Recarregue a página e o horário muda, porque o HTML é gerado de novo.
 */
export default async function RenderBadge() {
  await connection(); // não pré-renderiza no build: espera a requisição chegar

  return (
    <Box sx={S.badge}>
      <Box component="span" sx={S.dot} aria-hidden />
      <span>
        Página renderizada no servidor às{" "}
        <Box component="time" sx={S.hora}>
          {formatHora()}
        </Box>
      </span>
    </Box>
  );
}

export function RenderBadgeSkeleton() {
  return <Box sx={S.skeleton}>Renderizando no servidor...</Box>;
}
