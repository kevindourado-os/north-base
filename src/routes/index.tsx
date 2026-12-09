import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/")({ component: Inicio });

function Inicio() {
  const sessao = useQuery({
    queryKey: ["sessao"],
    queryFn: async () => (await supabase.auth.getSession()).data.session,
  });
  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-semibold tracking-tight">Plataforma no ar.</h1>
      <p className="text-black/70">
        {sessao.isPending ? "Conferindo a sessão…" : sessao.data ? `Você entrou como ${sessao.data.user.email}.` : "Você ainda não entrou."}
      </p>
    </section>
  );
}
