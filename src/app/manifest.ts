import type { MetadataRoute } from "next";
import { COLORS } from "@/styles/colors";

/** Web App Manifest: permite instalar a calculadora como app (PWA). Servido em /manifest.webmanifest. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Calculadora de IMC · SSR",
    short_name: "IMC",
    description: "Calculadora de IMC com Server Side Rendering em Next.js, instalável como app.",
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: COLORS.background,
    theme_color: COLORS.primary[800],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
