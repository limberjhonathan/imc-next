"use client";

import { useEffect } from "react";

/** Registra o service worker. Só em produção, para não atrapalhar o hot reload do `next dev`. */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // Sem service worker o site continua funcionando, só não fica disponível offline.
    });
  }, []);

  return null;
}
