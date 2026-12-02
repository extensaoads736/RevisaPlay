-- RevisaPlay · banco de dados (Supabase / PostgreSQL)
-- Cole tudo no SQL Editor do Supabase e clique em Run.

-- 1) Perfil de cada usuário (nome e se é aluno ou professor)
create table if not exists public.perfis (
  id        uuid primary key references auth.users(id) on delete cascade,
  nome      text not null,
  papel     text not null default 'aluno' check (papel in ('aluno', 'professor')),
  criado_em timestamptz not null default now()
);

-- 2) Melhor pontuação (XP) de cada usuário em cada matéria
create table if not exists public.progresso (
  usuario_id    uuid not null references auth.users(id) on delete cascade,
  materia       text not null,
  xp            integer not null default 0 check (xp >= 0),
  atualizado_em timestamptz not null default now(),
  primary key (usuario_id, materia)
);

-- 3) Quando alguém cria conta, o perfil é criado automaticamente
create or replace function public.criar_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.perfis (id, nome, papel)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'nome'), ''), 'Estudante'),
    case when new.raw_user_meta_data ->> 'papel' = 'professor' then 'professor' else 'aluno' end
  );
  return new;
end;
$$;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil();

-- 4) Segurança: cada pessoa só enxerga e altera os próprios dados
alter table public.perfis    enable row level security;
alter table public.progresso enable row level security;

drop policy if exists "ver o proprio perfil"      on public.perfis;
drop policy if exists "editar o proprio perfil"   on public.perfis;
drop policy if exists "ver o proprio progresso"   on public.progresso;
drop policy if exists "criar o proprio progresso" on public.progresso;
drop policy if exists "editar o proprio progresso" on public.progresso;

create policy "ver o proprio perfil"       on public.perfis
  for select using (auth.uid() = id);
create policy "editar o proprio perfil"    on public.perfis
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "ver o proprio progresso"    on public.progresso
  for select using (auth.uid() = usuario_id);
create policy "criar o proprio progresso"  on public.progresso
  for insert with check (auth.uid() = usuario_id);
create policy "editar o proprio progresso" on public.progresso
  for update using (auth.uid() = usuario_id) with check (auth.uid() = usuario_id);
