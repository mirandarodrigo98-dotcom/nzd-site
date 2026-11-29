# Site NZD Contabilidade

Site institucional da NZD Contabilidade com painel administrativo e robô de notícias.

- **Site no ar:** https://nzd-site.vercel.app
- **Painel:** https://nzd-site.vercel.app/admin

## Tecnologias

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Prisma 5 + PostgreSQL (Neon) · Hospedagem na Vercel

## Estrutura

| Caminho | O que é |
|---|---|
| `src/app/page.tsx` | Página inicial (carrossel, Sobre, Soluções, Notícias) |
| `src/app/quem-somos/` | Página Quem Somos |
| `src/app/noticias/[slug]/` | Página de cada notícia |
| `src/app/admin/login/` | Tela de login do painel |
| `src/app/admin/(painel)/` | Páginas do painel (Dashboard, Serviços, Notícias) |
| `src/app/admin/actions.ts` | Ações do painel (sincronizar, salvar/excluir serviço, sair) |
| `src/app/api/noticias/sincronizar/` | Rota chamada pelo Cron da Vercel |
| `src/lib/sincronizarNoticias.ts` | Robô de notícias (fontes, raspagem, retenção de 60 dias) |
| `src/lib/session.ts`, `src/lib/auth.ts`, `src/proxy.ts` | Login e proteção do `/admin` |
| `prisma/` | Esquema do banco e cadastros iniciais |
| `scripts/` | Comandos de manutenção |

## Variáveis de ambiente

Ficam no arquivo `.env` (local) e nas configurações do projeto na Vercel. **Nunca** vão para o Git.

| Variável | Para que serve |
|---|---|
| `DATABASE_URL` | Conexão com o banco PostgreSQL (Neon) |
| `SESSION_SECRET` | Chave que assina o cookie de login do painel (mín. 32 caracteres) |
| `CRON_SECRET` | Chave que autoriza o Cron da Vercel a rodar o robô |

## Comandos

> No PowerShell do Windows, use `npm.cmd` no lugar de `npm`.

| Comando | O que faz |
|---|---|
| `npm.cmd run dev` | Roda o site no computador em http://localhost:3000 |
| `npm.cmd run build` | Gera a versão de produção (verifica se está tudo certo) |
| `npm.cmd run lint` | Verifica o código |
| `npm.cmd run trocar-senha` | Troca a senha de um usuário do painel (a senha não aparece na tela) |
| `npm.cmd run sincronizar` | Roda o robô de notícias manualmente |

## Robô de notícias

- Fontes: Portal Contábeis (Tributário e Trabalhista) e Receita Federal.
- Roda sozinho no **dia 2 de cada mês, às 5h (Brasília)** (`vercel.json`, em UTC: `0 8 2 * *`), ou na hora pelo botão **Sincronizar Agora** no painel.
- Na mesma hora busca no Vision os totais do Questor (faturamento, folha, tributos) e guarda no banco. Fora disso nenhuma visita busca nada lá fora: o site mostra o que está guardado.
- A cada execução salva até 3 notícias novas por fonte e **exclui as publicadas há mais de 60 dias**.

## Publicação

Todo envio para a branch `main` no GitHub publica automaticamente na Vercel. Para testar antes, envie para outra branch: a Vercel gera uma prévia com endereço próprio.
