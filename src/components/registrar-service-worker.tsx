"use client";

import { useEffect } from "react";

// Registra o service worker (public/sw.js), necessário para instalar o app,
// receber notificações e guardar em cache as fotos já vistas.
export function RegistrarServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch((erro) => console.error("Falha ao registrar o service worker", erro));
  }, []);
  return null;
}
