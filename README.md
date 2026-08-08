# Coopstar Express — Site institucional

Refatoração do site one-page da **Coopstar Express** (moto frete e entregas em São Paulo) para uma stack moderna de alta performance.

## Stack

- **Next.js 14** (App Router) + **TypeScript** (strict)
- **Tailwind CSS** para estilização utilitária responsiva
- **Framer Motion** para animações de scroll e entrada de elementos
- **Lucide React** para ícones leves (substituindo imagens)
- **React Hook Form + Zod** para validação de formulário
- **Web3Forms** para envio de formulário de contato diretamente sem necessidade de backend complexo
- **Sonner** para notificações

## Estrutura

```
coopstar/
├── app/
│   ├── layout.tsx          # Metadados, fonts, Header/Footer, Schema.org
│   ├── page.tsx            # One-page composta pelas seções
│   └── globals.css         # Tailwind base + design tokens
├── components/
│   ├── layout/             # header (sticky + blur), footer
│   ├── motion/             # componente Reveal (Framer Motion)
│   ├── sections/           # hero, about, services, stats, process, faq, contact, contact-form
│   └── ui/                 # button, card, input, label, accordion
└── lib/
    ├── content.ts          # todos os textos/contatos/FAQ do site
    └── utils.ts            # helper cn()
```

> O site legado (HTML/PHP/jQuery) foi preservado na pasta `../old`.

## Como rodar

```bash
cd coopstar
npm install
npm run dev                  # http://localhost:3000
```

## Comandos úteis

| Comando | Descrição |
|---|---|
| `npm run dev` | Ambiente de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build |
| `npm run lint` | Lint (ESLint) |
| `npm run typecheck` | Checagem de tipos (tsc) |
| `npm run images:optimize` | Converte imagens de `../old` para WebP em `public/images` (sharp) |

## Imagens otimizadas

As imagens legadas foram convertidas para **WebP** (reduções típicas de 70–95%) em `public/images/`, usando `scripts/optimize-images.mjs` (sharp). As imagens `img1/2/3.webp` são usadas nos cards de serviços com `next/image` (lazy loading + AVIF/WebP). Para reotimizar após alterar o conteúdo de `../old`:

```bash
npm run images:optimize
```

## Configuração de e-mail (Web3Forms)

O formulário de contato foi integrado diretamente com o **Web3Forms**, permitindo o envio de mensagens sem a necessidade de um servidor de e-mail próprio. 

A chave de acesso está configurada no componente `ContactForm` em `components/sections/contact-form.tsx`:
```typescript
access_key: 'ac489b0f-22d5-4ec9-9771-bd469ed319b8'
```

O envio ocorre via requisição POST de forma assíncrona, e a mensagem de sucesso ou erro é exibida diretamente no container do formulário sem redirecionar a página.

## Notas de SEO e A11y

- Metadata API completa (OG, Twitter, canonical) + JSON-LD `LocalBusiness`.
- HTML semântico, skip-link, `aria-*`, foco visível, contraste AA.
- `prefers-reduced-motion` respeitado (Framer Motion + CSS).
- Fontes com `display=swap` e imagens sem dependência pesada no hero.

