import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { emailDeEntrada, OPCOES_DE_ENTRADA } from "@/lib/entrar";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/entrar")({ component: Entrar });

function Entrar() {
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState<"livre" | "enviando" | "enviado" | "erro">("livre");

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const valido = emailDeEntrada(email);
    if (!valido) {
      setEstado("erro");
      return;
    }
    setEstado("enviando");
    const { error } = await supabase.auth.signInWithOtp({
      email: valido,
      options: { ...OPCOES_DE_ENTRADA, emailRedirectTo: window.location.origin },
    });
    // Mesma resposta com ou sem convite: a tela não revela quem tem conta.
    setEstado(error && error.status !== 422 && error.status !== 400 ? "erro" : "enviado");
  }

  return (
    <form onSubmit={enviar} className="max-w-sm space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Entrar</h1>
      <label className="block space-y-1">
        <span className="text-sm text-black/70">E-mail</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-black/15 bg-white px-3 py-2"
        />
      </label>
      <button type="submit" disabled={estado === "enviando"} className="rounded-lg bg-tinta px-4 py-2 text-papel disabled:opacity-50">
        {estado === "enviando" ? "Enviando…" : "Receber link"}
      </button>
      {estado === "enviado" && <p className="text-sm">Se o e-mail tiver convite, o link chega em instantes.</p>}
      {estado === "erro" && <p className="text-sm text-red-700">Confira o e-mail e tente de novo.</p>}
    </form>
  );
}
