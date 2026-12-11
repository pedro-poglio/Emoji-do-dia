// Service worker do app.
// Etapa 0: só instala e assume o controle das páginas.
// Notificações (etapa 8) e cache das fotos já vistas entram depois, aqui mesmo.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
