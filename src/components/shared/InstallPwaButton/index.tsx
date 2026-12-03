"use client";

import { ReactNode } from "react";
import { Box } from "@mui/material";
import { CircleCheck, Download, Share } from "lucide-react";
import { toast } from "react-toastify";
import { useInstallPwa } from "@/hooks/pwa/useInstallPwa";
import * as S from "./style";

interface InstallPwaButtonProps {
  /** Mostrado quando o navegador não oferece instalação (ex.: Firefox desktop). */
  fallback?: ReactNode;
}

export default function InstallPwaButton({ fallback = null }: InstallPwaButtonProps) {
  const { isInstalled, canInstall, showIosHint, install } = useInstallPwa();

  if (isInstalled) {
    return (
      <Box sx={S.installed}>
        <CircleCheck size={16} aria-hidden />
        App instalado
      </Box>
    );
  }

  if (canInstall) {
    const handleInstall = async () => {
      if (await install()) toast.success("App instalado! Abra pela tela inicial ou pelo menu de apps.");
    };

    return (
      <Box component="button" type="button" onClick={handleInstall} sx={S.button}>
        <Download size={16} aria-hidden />
        Instalar app
      </Box>
    );
  }

  if (showIosHint) {
    return (
      <Box
        component="button"
        type="button"
        sx={S.button}
        onClick={() => toast.info("No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.")}
      >
        <Share size={16} aria-hidden />
        Instalar app
      </Box>
    );
  }

  return <>{fallback}</>;
}
