import { z } from "zod";

/** E-mail aceito no formulário de entrada, já normalizado. */
export function emailDeEntrada(valor: string): string | undefined {
  const r = z.email().safeParse(valor.trim().toLowerCase());
  return r.success ? r.data : undefined;
}

/**
 * Entrar por link no e-mail, sem criar conta: quem não foi convidado não entra.
 * Cadastro aberto, somado a uma policy "authenticated vê tudo", foi o achado da
 * varredura do Megalink OS (09/12). Aqui o padrão é fechado.
 */
export const OPCOES_DE_ENTRADA = { shouldCreateUser: false } as const;
