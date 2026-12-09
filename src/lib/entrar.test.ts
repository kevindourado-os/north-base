import { describe, expect, it } from "vitest";

import { emailDeEntrada, OPCOES_DE_ENTRADA } from "./entrar.ts";

describe("entrada", () => {
  it("normaliza e valida o e-mail", () => {
    expect(emailDeEntrada("  Kevin@North.dev.br ")).toBe("kevin@north.dev.br");
    expect(emailDeEntrada("não é e-mail")).toBeUndefined();
  });

  it("nunca cria conta pela tela de entrada", () => {
    expect(OPCOES_DE_ENTRADA.shouldCreateUser).toBe(false);
  });
});
