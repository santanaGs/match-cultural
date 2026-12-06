# Match Cultural — PWA

App mobile-first (PWA) para descobrir eventos culturais perto de você — e divulgar os seus.
Construído a partir dos frames mobile do Figma, com Next.js 16 (App Router) + Tailwind 4.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # produção (o service worker só registra em produção)
```

## Deploy na Vercel

1. Suba o projeto para um repositório no GitHub e importe em https://vercel.com/new — ou rode `npx vercel` nesta pasta.
2. Nenhuma variável de ambiente é necessária nesta versão.

## Fluxos

- **Público** (Curtir Eventos): cadastro → escolha → swipe de gostos → localização → distância → valor → feed / mapa → detalhes → confirmar presença, como chegar, denunciar, falar com divulgador → meus eventos / avaliar → perfil.
- **Divulgador** (Divulgar Eventos): info do evento (único/recorrente) → fotos e valor (gratuito/pago) → publicado → meus eventos com métricas (visualizações, confirmados, compartilhamentos) → mensagens → perfil.

## Dados

Tudo é **mock local**: sessão, preferências, presenças, avaliações, mensagens e eventos criados ficam no `localStorage`
(`lib/store.ts`, Zustand + persist). Os eventos de exemplo estão em `lib/data.ts` e têm datas relativas a hoje.
Login aceita qualquer email/senha (≥ 4 caracteres); login social é só visual. Por isso o app renderiza apenas no
navegador (`components/gate.tsx`, `use(browser())`), com a Splash como fallback do servidor.

## PWA

- Manifest: `app/manifest.ts` · ícones: `public/icons/` (gerados por `node scripts/gen-icons.mjs`)
- Service worker: `public/sw.js` — cache do app shell, assets estáticos e tiles do mapa; o app abre offline.

## Imagens pendentes do Figma

As fotos/bitmaps do Figma não puderam ser exportadas (limite do plano do Figma MCP). Estão como placeholders:
logo isométrico da Splash (`components/logo.tsx`), faixa de ícones da tela Escolha, fotos dos cards de gosto e
dos eventos (`components/category-art.tsx`) e avatares (iniciais). Para trocar, exporte do Figma para `public/`
e substitua nesses componentes.
