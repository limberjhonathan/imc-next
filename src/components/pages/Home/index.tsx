import { Box } from "@mui/material";
import Header from "./Header";
import Hero from "./Hero";
import ComoFunciona from "./ComoFunciona";
import ModelosDistribuicao from "./ModelosDistribuicao";
import FaixasImc from "./FaixasImc";
import Footer from "./Footer";
import * as S from "./style";

/**
 * Página principal: Server Component.
 * Todo o HTML desta tela sai pronto do servidor; só o formulário hidrata no navegador.
 */
export default function HomePage() {
  return (
    <Box sx={S.page}>
      <Header />
      <Box component="main">
        <Hero />
        <ComoFunciona />
        <ModelosDistribuicao />
        <FaixasImc />
      </Box>
      <Footer />
    </Box>
  );
}
