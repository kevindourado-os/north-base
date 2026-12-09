import { createClient } from "@supabase/supabase-js";

import { lerEnv } from "./env.ts";

export const env = lerEnv(import.meta.env);

/** Cliente do navegador: só a chave anon. O isolamento entre clientes é RLS no banco. */
export const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true },
});
