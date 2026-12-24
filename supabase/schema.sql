-- Achadinhos do Dia — tabela de produtos
-- Rode no Supabase: SQL Editor > New query > cole tudo > Run.

create table if not exists public.produtos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  categoria text not null default 'Casa',
  descricao text default '',
  link_afiliado text not null,
  created_at timestamptz not null default now()
);

alter table public.produtos enable row level security;

-- Leitura pública (o site usa a chave anon, que é pública).
drop policy if exists "produtos leitura publica" on public.produtos;
create policy "produtos leitura publica"
  on public.produtos for select
  to anon, authenticated
  using (true);

-- Sem política de escrita: só você, pelo painel do Supabase, cadastra produtos.

-- Exemplo de cadastro (troque pelos produtos reais):
-- insert into public.produtos (nome, categoria, descricao, link_afiliado) values
--   ('Kit 3 dispensers spray de vidro', 'Cozinha', 'Para azeite, óleo e vinagre.', 'https://s.shopee.com.br/5qAlZ5oRRk');
