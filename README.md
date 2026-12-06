# Petshop Thor

Loja online mobile-first para a Thor Pet Store, preparada para cat&aacute;logo no Neon e deploy na Vercel.

## Rodar localmente

1. Instale uma vers&atilde;o atual do Node.js (20.9 ou superior) e npm.
2. Execute `npm install`.
3. Copie `.env.example` para `.env.local` e preencha `DATABASE_URL` com a conex&atilde;o pooled do Neon.
4. Execute `npm run dev` e abra `http://localhost:3000`.

Sem `DATABASE_URL`, a vitrine usa os dados tempor&aacute;rios em `lib/catalog.ts`. Com o banco conectado, `/api/products` l&ecirc; os produtos publicados da tabela `products`.

## Neon

Execute `db/migrations/001_create_products.sql` no banco do projeto Thor. A credencial da aplica&ccedil;&atilde;o deve ter somente leitura na tabela `products`; mudan&ccedil;as de cat&aacute;logo devem passar por uma ferramenta administrativa autenticada em uma pr&oacute;xima etapa.

## Vari&aacute;veis de ambiente

- `DATABASE_URL`: conex&atilde;o pooled do Neon, configurada como vari&aacute;vel privada na Vercel.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp comercial em formato internacional, somente d&iacute;gitos.

Os nomes, fotos e pre&ccedil;os tempor&aacute;rios do cat&aacute;logo devem ser confirmados com a loja antes de vender.
