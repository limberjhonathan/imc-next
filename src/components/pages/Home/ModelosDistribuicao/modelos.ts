import { AppWindow, FileCode, Layers, Server, Smartphone } from "lucide-react";

/** Modelos de distribuição apresentados na Aula 01. */
export const MODELOS = [
  {
    sigla: "SSR",
    nome: "Server Side Rendering",
    ondeRenderiza: "No servidor, a cada requisição.",
    exemplos: "Next.js, NestJS, Spring Boot",
    icon: Server,
    escolhido: true,
    tambemAplicado: false,
  },
  {
    sigla: "SSG",
    nome: "Static Site Generation",
    ondeRenderiza: "No build, em HTML estático distribuído por CDN.",
    exemplos: "Gatsby, Next.js, Scully",
    icon: FileCode,
    escolhido: false,
    tambemAplicado: false,
  },
  {
    sigla: "SPA",
    nome: "Single Page Application",
    ondeRenderiza: "No navegador, buscando dados em serviços web.",
    exemplos: "React, Angular, Svelte",
    icon: AppWindow,
    escolhido: false,
    tambemAplicado: false,
  },
  {
    sigla: "PWA",
    nome: "Progressive Web App",
    ondeRenderiza: "No navegador, com Service Worker, instalação e modo offline.",
    exemplos: "React com template PWA",
    icon: Smartphone,
    escolhido: false,
    tambemAplicado: true,
  },
  {
    sigla: "ISO",
    nome: "Isomorphic Web App",
    ondeRenderiza: "Entregue como página estática, funciona como SPA depois.",
    exemplos: "Next.js",
    icon: Layers,
    escolhido: false,
    tambemAplicado: false,
  },
] as const;
