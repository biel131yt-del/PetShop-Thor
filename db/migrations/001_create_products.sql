CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  category text NOT NULL,
  description text,
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  compare_at numeric(10, 2) CHECK (compare_at IS NULL OR compare_at >= price),
  image_url text NOT NULL,
  tone text NOT NULL DEFAULT '#e8ebdf',
  tag text,
  inventory integer NOT NULL DEFAULT 0 CHECK (inventory >= 0),
  published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS products_published_sort_idx
  ON products (published, sort_order, created_at DESC);

-- Seed only after the owner confirms the currently available items, images and prices.

