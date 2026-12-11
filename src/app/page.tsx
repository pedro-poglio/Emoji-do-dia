import { APP_DESCRIPTION, APP_NAME } from "@/lib/config";

// Etapa 0: tela provisória. O feed entra aqui nas próximas etapas.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-3xl font-bold">{APP_NAME}</h1>
      <p className="max-w-xs text-texto-2">{APP_DESCRIPTION}</p>
    </main>
  );
}
