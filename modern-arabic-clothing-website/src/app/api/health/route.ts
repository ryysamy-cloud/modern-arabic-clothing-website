import { db } from "@/db";
import { sql } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeeded().catch(() => undefined);
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, brand: "FOX Wear" });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
