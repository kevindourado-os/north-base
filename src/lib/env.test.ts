import { describe, expect, it } from "vitest";

import { lerEnv } from "./env.ts";

describe("lerEnv", () => {
  it("aceita as variáveis do .env.example preenchidas", () => {
    const env = lerEnv({ VITE_SUPABASE_URL: "https://abc.supabase.co", VITE_SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiJ9.anon.assinatura" });
    expect(env.VITE_NOME_DA_PLATAFORMA).toBe("North");
  });

  it("diz quais variáveis faltam", () => {
    expect(() => lerEnv({})).toThrow(/VITE_SUPABASE_URL/);
  });

  it("recusa a service role no navegador", () => {
    expect(() => lerEnv({ VITE_SUPABASE_URL: "https://abc.supabase.co", VITE_SUPABASE_ANON_KEY: "service_role_xxxxxxxxxxxxxxxx" })).toThrow(/service role/);
  });
});
