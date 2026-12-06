# Petshop Thor

Loja online mobile-first para a Thor Pet Store, preparada para catálogo no Neon e deploy na Vercel.

## Rodar localmente

1. Instale Node.js 20.9 ou superior e npm.
2. Execute `npm install`.
3. Copie `.env.example` para `.env.local` e informe a conexão pooled do Neon em `DATABASE_URL`.
4. Execute `npm run dev` e abra `http://localhost:3000`.

Sem `DATABASE_URL`, a vitrine usa os dados temporários em `lib/catalog.ts`. Com banco conectado, `/api/products` lê produtos publicados da tabela `products`.

## Neon

A estrutura da tabela está em `db/migrations/001_create_products.sql`. A credencial da aplicação deve ter somente leitura na tabela `products`; alterações no catálogo podem ser adicionadas por uma ferramenta administrativa autenticada em uma próxima etapa.

## Variáveis

- `DATABASE_URL`: conexão pooled do Neon, configurada como variável privada na Vercel.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp comercial em formato internacional, somente dígitos.

Fotos e valores da prévia precisam ser confirmados com a loja antes da publicação.
