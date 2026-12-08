import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { GOVERNORATES, STORE, findProduct } from "@/db/catalog";
import type { CartLine, CustomerInfo, OrderResult } from "@/lib/types";

export const dynamic = "force-dynamic";

interface OrderRequestBody {
  customer?: CustomerInfo;
  lines?: CartLine[];
}

export async function POST(request: Request) {
  let body: OrderRequestBody;
  try {
    body = (await request.json()) as OrderRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const customer = body.customer;
  const lines = Array.isArray(body.lines) ? body.lines : [];

  if (
    !customer ||
    customer.name.trim().length < 3 ||
    !customer.phone.trim() ||
    !customer.governorate ||
    customer.address.trim().length < 8 ||
    lines.length === 0
  ) {
    return NextResponse.json(
      { ok: false, error: "بيانات الطلب غير مكتملة" },
      { status: 400 },
    );
  }

  // إعادة حساب الأسعار من مصدر الحقيقة (الكتالوج/قاعدة البيانات)
  const snapshots: OrderResult["lines"] = [];
  let subtotal = 0;

  for (const line of lines) {
    const slug = line.kind === "product" ? line.productSlug : line.bundleSlug;
    const product = findProduct(slug);
    if (!product) continue;

    const qty = Math.min(99, Math.max(1, Number(line.qty) || 1));
    const unitPrice = product.price;

    if (line.kind === "product") {
      snapshots.push({
        kind: "product",
        key: line.key,
        productSlug: slug,
        name: product.name,
        image: line.image || product.colors[0]?.image || "",
        color: line.color,
        size: line.size,
        price: unitPrice,
        qty,
      });
    } else {
      snapshots.push({
        kind: "bundle",
        key: line.key,
        bundleSlug: slug,
        name: product.name,
        image: line.image || product.images?.[0] || "",
        price: unitPrice,
        qty,
        items: Array.isArray(line.items) ? line.items : [],
      });
    }

    subtotal += unitPrice * qty;
  }

  if (snapshots.length === 0) {
    return NextResponse.json(
      { ok: false, error: "لا توجد منتجات صالحة في الطلب" },
      { status: 400 },
    );
  }

  const governorate = GOVERNORATES.find((g) => g.name === customer.governorate);
  let shipping = 0;
  if (subtotal < STORE.freeShippingThreshold) {
    shipping = governorate?.shippingCost ?? 50;
  }
  const total = subtotal + shipping;

  const orderNumber = `FX-${new Date().getFullYear()}-${Math.floor(
    100000 + Math.random() * 900000,
  )}`;

  const result: OrderResult = {
    orderNumber,
    customer: {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      governorate: customer.governorate,
      address: customer.address.trim(),
      notes: customer.notes?.trim() ?? "",
    },
    lines: snapshots,
    subtotal,
    shipping,
    total,
    createdAt: new Date().toISOString(),
    persisted: false,
  };

  try {
    await db.insert(orders).values({
      orderNumber,
      customerName: result.customer.name,
      phone: result.customer.phone,
      governorate: result.customer.governorate,
      address: result.customer.address,
      notes: result.customer.notes || null,
      subtotal,
      shipping,
      total,
      paymentMethod: "cod",
      items: snapshots,
      status: "new",
    });
    result.persisted = true;
  } catch (error) {
    console.error("[orders] failed to persist order:", error);
  }

  return NextResponse.json({ ok: true, order: result });
}
