# north-base

Modelo de plataforma nova da North. Uma plataforma nasce daqui com CI, revisão de PR, regras para os agentes, entrada por link, base multi-tenant com RLS e deploy na Vercel. Depois disso, a fábrica de agentes do JARVIS constrói as fatias do brief em PRs, e o Kevin aprova.

## Nascer uma plataforma

Os passos com (Kevin) são os portões: criam conta, custam dinheiro ou guardam segredo.

1. (Kevin) Aprovar o brief no JARVIS.
2. (Kevin) GitHub: **Use this template** → repositório privado em `kevindourado-os`.
3. (Kevin) Supabase: projeto novo. Em Authentication, desligar "Allow new users to sign up". Aplicar `supabase/migrations/` (`supabase link` e `supabase db push`).
4. (Kevin) Vercel: importar o repositório, Root Directory na raiz, e as variáveis do `.env.example` em Production.
5. (Kevin) GitHub do repositório novo: secret `CLAUDE_CODE_OAUTH_TOKEN` (revisão de PR) e acrescentar o repositório ao token da fábrica (`fabrica-north`) e ao `JARVIS_GH_TOKEN`.
6. (JARVIS) PR no arm: o produto no registro (`north/bot/lib/produtos.ts`) e em `REPOS_FABRICA` (`agente.yml`). O merge é do Kevin.
7. (JARVIS) Primeiro PR no repositório novo: `docs/brief.md` e `CLAUDE.md` preenchidos a partir do brief.
8. (JARVIS) Uma fatia por PR, com o agente de código; o Aragorn varre toda segunda; o merge é do Kevin.

## Desenvolver

```
bun install
cp .env.example .env.local   # preencha
bun run dev
```
