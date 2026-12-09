-- Base multi-tenant da North: todo isolamento entre clientes é RLS no Postgres.
--
-- Regras para toda tabela nova (o revisor e o Aragorn cobram):
--   1. enable row level security na mesma migration que cria a tabela;
--   2. policies por tenant usando public.eh_membro(tenant_id) ou public.papel_no_tenant;
--   3. nunca "to authenticated using (true)": estar logado não é ser do tenant.

create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (length(nome) between 1 and 120),
  criado_em timestamptz not null default now()
);

create type public.papel as enum ('dono', 'admin', 'membro');

create table public.membros (
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  papel public.papel not null default 'membro',
  criado_em timestamptz not null default now(),
  primary key (tenant_id, user_id)
);

create index membros_user_id_idx on public.membros (user_id);

alter table public.tenants enable row level security;
alter table public.membros enable row level security;

-- security definer para não entrar em recursão na policy de membros; search_path fixo.
create function public.papel_no_tenant(alvo uuid)
returns public.papel
language sql
stable
security definer
set search_path = ''
as $$
  select m.papel from public.membros m where m.tenant_id = alvo and m.user_id = auth.uid()
$$;

create function public.eh_membro(alvo uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.membros m where m.tenant_id = alvo and m.user_id = auth.uid())
$$;

revoke all on function public.papel_no_tenant(uuid) from public;
revoke all on function public.eh_membro(uuid) from public;
grant execute on function public.papel_no_tenant(uuid) to authenticated;
grant execute on function public.eh_membro(uuid) to authenticated;

create policy tenants_ler on public.tenants
  for select to authenticated using (public.eh_membro(id));

create policy tenants_alterar on public.tenants
  for update to authenticated
  using (public.papel_no_tenant(id) in ('dono', 'admin'))
  with check (public.papel_no_tenant(id) in ('dono', 'admin'));

create policy membros_ler on public.membros
  for select to authenticated using (public.eh_membro(tenant_id));

create policy membros_gerir on public.membros
  for all to authenticated
  using (public.papel_no_tenant(tenant_id) in ('dono', 'admin'))
  with check (public.papel_no_tenant(tenant_id) in ('dono', 'admin') and papel <> 'dono');

-- Criar tenant e o primeiro dono é trabalho do servidor (Edge Function com service role,
-- depois do convite), não do navegador: não há policy de insert em tenants.
