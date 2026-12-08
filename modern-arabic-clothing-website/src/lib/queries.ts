import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products as productsTable, governorates as govTable } from "@/db/schema";
import {
  PRODUCTS,
  GOVERNORATES,
  type Product,
  type Governorate,
} from "@/db/catalog";
import { ensureSeeded } from "@/db/seed";

export interface StoreData {
  products: Product[];
  governorates: Governorate[];
  source: "db" | "fallback";
}

/** يقرأ بيانات المتجر من PostgreSQL مع زرع تلقائي و fallback للكتالوج */
export async function getStoreData(): Promise<StoreData> {
  try {
    await ensureSeeded();

    const [rows, govRows] = await Promise.all([
      db.select().from(productsTable).where(eq(productsTable.active, true)),
      db.select().from(govTable),
    ]);

    if (rows.length === 0) {
      return { products: PRODUCTS, governorates: GOVERNORATES, source: "fallback" };
    }

    const products: Product[] = rows.map((r) => ({
      slug: r.slug,
      name: r.name,
      category: r.category as Product["category"],
      price: r.price,
      oldPrice: r.oldPrice ?? null,
      description: r.description,
      fabric: r.fabric ?? [],
      colors: r.colors,
      sizes: r.sizes,
      images: r.images ?? [],
      sizeGuide: r.sizeGuide ?? null,
      rating: Number(r.rating),
      soldCount: r.soldCount,
      bestseller: r.bestseller,
      isNew: r.isNew,
      isBundle: r.isBundle,
      bundleItems: r.bundleItems ?? null,
      outOfStock: r.outOfStock ?? [],
    }));

    const governorates: Governorate[] =
      govRows.length > 0
        ? govRows.map((g) => ({ name: g.name, shippingCost: g.shippingCost }))
        : GOVERNORATES;

    return { products, governorates, source: "db" };
  } catch (error) {
    console.error("[getStoreData] using static catalog fallback:", error);
    return { products: PRODUCTS, governorates: GOVERNORATES, source: "fallback" };
  }
}
