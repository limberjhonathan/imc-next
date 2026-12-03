import { Box, Typography } from "@mui/material";
import { HeartPulse } from "lucide-react";
import InstallPwaButton from "@/components/shared/InstallPwaButton";
import * as S from "./style";

const LINKS = [
  { href: "#calculadora", label: "Calculadora" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#modelos", label: "Modelos" },
  { href: "#faixas", label: "Faixas" },
];

export default function Header() {
  return (
    <Box component="header" sx={S.header}>
      <Box sx={S.inner}>
        <Box component="a" href="#calculadora" sx={S.brand} aria-label="Calculadora de IMC, início">
          <Box sx={S.logoMark}>
            <HeartPulse size={20} strokeWidth={2.2} aria-hidden />
          </Box>
          <Box>
            <Typography sx={S.brandName}>IMC Server</Typography>
            <Typography sx={S.brandSub}>Intelligent Web Development</Typography>
          </Box>
        </Box>

        <Box component="nav" aria-label="Seções" sx={S.nav}>
          {LINKS.map((link) => (
            <Box key={link.href} component="a" href={link.href} sx={S.navLink}>
              {link.label}
            </Box>
          ))}
        </Box>

        <InstallPwaButton fallback={<Box sx={S.stackChip}>Next.js 16 · SSR + PWA</Box>} />
      </Box>
    </Box>
  );
}
