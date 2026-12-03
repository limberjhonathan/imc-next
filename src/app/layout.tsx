import type { Metadata } from "next";
import { Inter, Lexend_Deca } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import AppProviders from "@/context/AppProviders";
import CustomToast from "@/components/shared/CustomToast";
import "./globals.css";

const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-lexend-deca",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Calculadora de IMC · Next.js SSR",
  description: "Atividade Modelos de distribuição: calculadora de IMC com Server Side Rendering em Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${lexendDeca.variable} ${inter.variable}`}>
        <AppRouterCacheProvider>
          <AppProviders>
            {children}
            <CustomToast />
          </AppProviders>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
