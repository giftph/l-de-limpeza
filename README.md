# L de Limpeza

Site e sistema de orçamentos para a L de Limpeza, empresa de limpeza comercial e residencial em Senador Canedo, GO. Também é um projeto de portfólio.

> **Em desenvolvimento.** A demonstração pública usa um banco separado, só com dados fictícios.

## O que já funciona

- Página inicial com efeito de rodo limpando a poeira conforme a rolagem
- Uma página para cada serviço (`/servicos/:slug`)
- Formulário de orçamento (`/orcamento`) com validação, máscara de telefone e honeypot
- API pública que grava o pedido no Supabase, com rate limit e validação Zod
- Banco com RLS em todas as tabelas e agenda que impede horários sobrepostos por equipe
- Política de privacidade (LGPD)

Próximas etapas: login e painel de pedidos, itens do orçamento com envio pelo WhatsApp, agenda, clientes e serviços.

## Stack

- `web/`: React, Vite, TypeScript, Tailwind CSS, React Router, React Hook Form, Zod
- `api/`: Node.js, Fastify, Zod, Supabase (service role só no servidor)
- `shared/`: schema Zod do pedido, usado pelo web e pela api
- `supabase/`: migrations SQL, políticas RLS e seed fictício
- Testes: Vitest (unidade, rotas e integração com o banco)
- Deploy: Netlify (web) e Render (api)

## Rodando localmente

Requisitos: Node.js 22 ou mais recente.

```bash
npm install
cp web/.env.example web/.env
cp api/.env.example api/.env   # preencha com as chaves do seu projeto Supabase
npm run dev                    # web em http://localhost:5173 e api em http://localhost:3333
```

## Scripts

| Comando             | O que faz                                                          |
| ------------------- | ------------------------------------------------------------------ |
| `npm run dev`       | Sobe web e api                                                     |
| `npm test`          | Roda todos os testes (os de integração são pulados sem `api/.env`) |
| `npm run lint`      | ESLint                                                             |
| `npm run typecheck` | TypeScript em todos os pacotes                                     |
| `npm run build`     | Build de produção                                                  |
| `npm run db:push`   | Aplica as migrations (e o seed, só com `DEMO_MODE=true`)           |

## Segurança

- Visitante anônimo não lê nem grava direto no banco: o formulário passa pela API.
- A chave `service_role` fica só na API, nunca no `web/` nem no Git.
- Nenhum segredo é versionado: veja os arquivos `.env.example`.
