import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const pool = getPool();
  if (!pool) return NextResponse.json({ products: [], source: "demo" });

  try {
    const { rows } = await pool.query(
      `SELECT id, slug, name, category, price, compare_at AS "compareAt", image_url AS image, tone, tag
       FROM products
       WHERE published = true AND inventory > 0
       ORDER BY sort_order ASC, created_at DESC
       LIMIT 40`,
    );
    return NextResponse.json({ products: rows, source: "neon" }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "N\u00e3o foi poss\u00edvel carregar o cat\u00e1logo agora." }, { status: 503 });
  }
}
