import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Link, Outlet } from "@tanstack/react-router";

import { env } from "@/lib/supabase";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: Raiz,
});

function Raiz() {
  return (
    <div className="min-h-dvh font-sans">
      <header className="flex items-center justify-between border-b border-black/10 px-6 py-4">
        <Link to="/" className="text-lg font-semibold tracking-tight">
          {env.VITE_NOME_DA_PLATAFORMA}
        </Link>
        <Link to="/entrar" className="text-sm text-azul">
          Entrar
        </Link>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
