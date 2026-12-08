import { db } from "@/db";
import { products, governorates } from "@/db/schema";
import { PRODUCTS, GOVERNORATES } from "@/db/catalog";

let seedPromise: Promise<void> | null = null;

/** يزرع الكتالوج والمحافظات مرة واحدة فقط عند الحاجة (Idempotent) */
export async function ensureSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    const productCount = await db.$count(products);
    if (productCount === 0) {
      await db.insert(products).values(
        PRODUCTS.map((p) => ({
          slug: p.slug,
          name: p.name,
          category: p.category,
          price: p.price,
          oldPrice: p.oldPrice ?? null,
          description: p.description,
          fabric: p.fabric,
          colors: p.colors,
          sizes: p.sizes,
          sizeGuide: p.sizeGuide ?? null,
          images: p.images ?? p.colors.map((c) => c.image),
          rating: p.rating.toFixed(1),
          soldCount: p.soldCount,
          bestseller: p.bestseller ?? false,
          isNew: p.isNew ?? false,
          isBundle: p.isBundle ?? false,
          bundleItems: p.bundleItems ?? null,
          outOfStock: p.outOfStock ?? [],
          active: true,
        })),
      );
    }

    const govCount = await db.$count(governorates);
    if (govCount === 0) {
      await db.insert(governorates).values(
        GOVERNORATES.map((g) => ({ name: g.name, shippingCost: g.shippingCost })),
      );
    }
  })().catch((error) => {
    seedPromise = null;
    throw error;
  });

  return seedPromise;
}

// تشغيل يدوي: SEED_RUN=1 npx tsx src/db/seed.ts
if (process.env.SEED_RUN === "1") {
  ensureSeeded()
    .then(async () => {
      const { db: dbClient } = await import("@/db");
      const { products: pTable, governorates: gTable } = await import(
        "@/db/schema"
      );
      const productRows = await dbClient.$count(pTable);
      const govRows = await dbClient.$count(gTable);
      console.log(`SEED_OK products=${productRows} governorates=${govRows}`);
      process.exit(0);
    })
    .catch((error) => {
      console.error("SEED_FAILED", error);
      process.exit(1);
    });
}
