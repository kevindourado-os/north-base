import { z } from "zod";

/**
 * As variáveis que o navegador recebe. Tudo com VITE_ é público: chave privada
 * (service role, token de API) nunca entra com esse prefixo.
 */
const esquema = z.object({
  VITE_SUPABASE_URL: z.url({ protocol: /^https?$/ }),
  VITE_SUPABASE_ANON_KEY: z.string().min(20),
  VITE_NOME_DA_PLATAFORMA: z.string().min(1).default("North"),
});

export type Env = z.infer<typeof esquema>;

export function lerEnv(fonte: Record<string, unknown>): Env {
  const r = esquema.safeParse(fonte);
  if (!r.success) {
    const faltam = r.error.issues.map((i) => i.path.join(".")).join(", ");
    throw new Error(`Variáveis de ambiente inválidas ou ausentes: ${faltam}. Veja o .env.example.`);
  }
  if (/service_role/i.test(r.data.VITE_SUPABASE_ANON_KEY)) {
    throw new Error("VITE_SUPABASE_ANON_KEY parece ser a service role: ela não pode ir para o navegador.");
  }
  return r.data;
}
