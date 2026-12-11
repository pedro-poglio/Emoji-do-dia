# emoji do dia

Web app instalável (PWA): um emoji por dia, igual para todos, e uma fotografia por pessoa.
A especificação completa está em [SPEC.md](SPEC.md), que é a fonte da verdade deste projeto.

Stack: Next.js (App Router) + TypeScript + Tailwind, Supabase (Auth, Postgres com RLS, Storage, pg_cron, pg_net), deploy na Vercel.

## Rodar no computador

```bash
npm install
cp .env.example .env.local   # e preencher
npm run dev                  # http://localhost:3000
```

Outros comandos:

- `npm run build`: build de produção, o mesmo que a Vercel roda.
- `npm run icones`: gera de novo os ícones provisórios em `public/icons` (depois de trocar `APP_INITIAL`).

## Variáveis de ambiente

Ficam em `.env.local` (fora do git) e na Vercel. A lista comentada está em [.env.example](.env.example).

| Variável | Onde |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | App e servidor |
| `SUPABASE_SERVICE_ROLE_KEY` | Só servidor |
| `SUPABASE_DB_URL` | Só no computador, para aplicar as migrações. Não vai para a Vercel |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | App (etapa 8) |
| `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `CRON_SECRET` | Só servidor (etapa 8) |

## Onde trocar a identidade

- Nome, inicial do ícone e descrição: [src/lib/config.ts](src/lib/config.ts).
- Cores, cantos e largura da coluna: variáveis `--cor-*` em [src/app/globals.css](src/app/globals.css).
- Fonte: Inter, carregada em [src/app/layout.tsx](src/app/layout.tsx).

## Banco de dados

As migrações SQL ficam em `supabase/migrations`, incluindo os jobs do pg_cron. Toda regra de acesso
(bloqueio do feed, amizade, histórico, bloqueio de usuário) fica no banco, com RLS e políticas do Storage.

## Decisões tomadas onde a especificação deixava margem

- **Nome provisório:** "emoji do dia", numa constante única (`APP_NAME`).
- **Ícone provisório:** a inicial "e" em branco sobre preto, gerada por `scripts/gerar-icones.mjs`.
- **Cache Components do Next.js desligado:** quase toda tela depende de quem está logado e muda ao longo do dia; renderização dinâmica comum é o mais simples.
- **Service worker** em `public/sw.js`, servido sem cache. Na etapa 0 ele só instala; notificações e cache de fotos entram nas etapas seguintes.
- **Migrações:** aplicadas com a CLI do Supabase usando `SUPABASE_DB_URL`, sem colar SQL no painel.

## Andamento

- [x] 0. Base: Next.js, Tailwind, PWA e cliente do Supabase
- [ ] 1. Login e perfil
- [ ] 2. Amigos
- [ ] 3. Emoji do dia
- [ ] 4. Câmera e publicação
- [ ] 5. Feed com bloqueio
- [ ] 6. Termômetro e ranking
- [ ] 7. Perfil com calendário
- [ ] 8. Notificações
