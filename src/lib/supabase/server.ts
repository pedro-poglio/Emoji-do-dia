import "server-only";

import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

// Cliente do Supabase para o servidor (componentes de servidor, rotas e Server Actions),
// agindo como a pessoa logada: as regras de acesso (RLS) valem normalmente.
export async function supabaseServidor(): Promise<SupabaseClient> {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(lista) {
          try {
            lista.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Componentes de servidor não gravam cookies; a sessão é renovada no proxy.
          }
        },
      },
    },
  );
}

// Cliente com a chave secreta (service_role), que ignora o RLS.
// Só para tarefas do servidor, como o disparo das notificações. Nunca importar no navegador.
export function supabaseAdmin(): SupabaseClient {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
