# Achadinhos do Dia — Casa Moderna

Vitrine simples dos achadinhos do Casa Moderna (casa, decoração e organização),
com busca e filtro por ambiente. HTML, CSS e JavaScript puros: abre em qualquer
hospedagem, sem instalar nada.

Os botões usam links de afiliado da Shopee (aviso no rodapé do site).
Sem preços no site, porque preço muda: confira sempre no anúncio.

## Como ver o site

Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Sem Supabase, o site usa os produtos de `data.js` (achadinhos reais de
23 e 24/12/2026). Para trocar os produtos, edite `data.js`.

## Conectar com o Supabase (quando quiser)

O projeto Supabase `achadinhos-do-dia` foi pausado por inatividade.
Ele pode ser despausado por até 1 ano depois da pausa.

1. Entre em https://supabase.com/dashboard e abra o projeto `achadinhos-do-dia`.
2. Clique em **Restore project** (despausar) e espere ele voltar.
3. No menu **SQL Editor**, crie uma query nova, cole o conteúdo de
   `supabase/schema.sql` e clique em **Run**. Isso cria a tabela `produtos`
   com leitura pública (RLS).
4. Cadastre produtos em **Table Editor > produtos > Insert row**
   (nome, categoria, descricao, link_afiliado).
5. Em **Project Settings > API**, copie a **Project URL** e a chave
   **anon public** (a pública; nunca a `service_role`).
6. Copie `config.example.js` para `config.js` e cole a URL e a chave anon.
7. Recarregue o site: com `config.js` preenchido, os produtos vêm do Supabase;
   se algo falhar, o site volta sozinho para os dados de `data.js`.

O `config.js` está no `.gitignore`: ele não vai para o GitHub.

## Publicar o site

Qualquer hospedagem de site estático serve (GitHub Pages, Netlify, Vercel):
aponte para esta pasta, com `index.html` na raiz. No GitHub Pages:
**Settings > Pages > Branch: main / (root) > Save**.

## Arquivos

- `index.html` — página
- `styles.css` — visual creme/terracota/verde sálvia do Casa Moderna
- `app.js` — busca, filtro e leitura opcional do Supabase
- `data.js` — produtos locais (funciona sem banco)
- `config.example.js` — modelo da configuração do Supabase
- `supabase/schema.sql` — tabela de produtos com RLS de leitura pública
