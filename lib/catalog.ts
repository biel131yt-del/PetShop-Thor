export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  compareAt?: number;
  image: string;
  tone: string;
  tag?: string;
};

// CatCatalogologo provisprovisoriorio baseado em produtos exibidos na loja atual.
// Fotos, valores e disponibilidade devem ser confirmados com a equipe da Thor.
export const demoProducts: Product[] = [
  {
    id: "dress-red",
    slug: "vestido-luxo-vermelho",
    name: "Vestido Luxo Vermelho",
    category: "Roupas",
    price: 125,
    compareAt: 178,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=82",
    tone: "#f5e8e1",
    tag: "Oferta",
  },
  {
    id: "unicorn-bag",
    slug: "peitoral-mochila-unicornio",
    name: "Peitoral Mochila Unic\u00f3rnio",
    category: "Peitorais",
    price: 69.9,
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=82",
    tone: "#e6e9f4",
    tag: "Queridinho",
  },
  {
    id: "jeans-poa",
    slug: "cropped-jeans-poa",
    name: "Cropped Jeans Po\u00e1",
    category: "Roupas",
    price: 119.8,
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=82",
    tone: "#e7edf1",
  },
  {
    id: "heart-glasses",
    slug: "oculos-coracao-nuvem-8cm",
    name: "\u00d3culos Cora\u00e7\u00e3o Nuvem 8 cm",
    category: "\u00d3culos pet",
    price: 18,
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=900&q=82",
    tone: "#f2e5ec",
    tag: "A partir de R$ 18",
  },
  {
    id: "pied-harness",
    slug: "peitoral-pied-poule-cata-caca",
    name: "Peitoral Pied Poule + Cata-caca",
    category: "Peitorais",
    price: 152,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=82",
    tone: "#e6e8e1",
  },
  {
    id: "california-uv",
    slug: "regata-california-protecao-uv",
    name: "Regata Calif\u00f3rnia Prote\u00e7\u00e3o UV",
    category: "Roupas",
    price: 79.9,
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=82",
    tone: "#e8eee1",
    tag: "Prote\u00e7\u00e3o UV",
  },
  {
    id: "round-glasses",
    slug: "oculos-redondo-8cm",
    name: "\u00d3culos Redondo 8 cm",
    category: "\u00d3culos pet",
    price: 20,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=82",
    tone: "#ede8df",
  },
  {
    id: "fairy-costume",
    slug: "fantasia-fada",
    name: "Fantasia Fada",
    category: "Fantasias",
    price: 169.9,
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=82",
    tone: "#f1e8ef",
    tag: "Destaque",
  },
];

export const categories = ["Todos", "Roupas", "Fantasias", "\u00d3culos pet", "Peitorais", "Brinquedos", "Camas"];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

