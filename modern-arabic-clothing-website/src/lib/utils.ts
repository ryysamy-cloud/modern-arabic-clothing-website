import { STORE, formatEGP } from "@/db/catalog";
import type { CartLine, OrderResult } from "@/lib/types";

/** دمج أسماء الكلاسات بشكل آمن */
export const cn = (
  ...classes: Array<string | false | null | undefined>
): string => classes.filter(Boolean).join(" ");

/** مفتاح فريد لسطر السلة */
export const cartLineKey = (parts: Array<string | number>): string =>
  parts.join("::");

/** عدد القطع الفعلي في السلة (الباقة بعدد قطعها الداخلية) */
export const countCartPieces = (lines: CartLine[]): number =>
  lines.reduce((sum, line) => {
    if (line.kind === "bundle") return sum + line.qty * line.items.length;
    return sum + line.qty;
  }, 0);

/** مجموع أسعار السطور (بدون شحن) */
export const cartSubtotal = (lines: CartLine[]): number =>
  lines.reduce((sum, line) => sum + line.price * line.qty, 0);

/** نص رسالة واتساب منسقة للطلب */
export function buildOrderMessage(order: OrderResult): string {
  const lines: string[] = [];
  lines.push("🛍 *طلب جديد من متجر FOX Wear*");
  lines.push(`🔢 رقم الطلب: *${order.orderNumber}*`);
  lines.push("———————————");
  lines.push(`👤 الاسم: ${order.customer.name}`);
  lines.push(`📱 الموبايل: ${order.customer.phone}`);
  lines.push(`📍 المحافظة: ${order.customer.governorate}`);
  lines.push(`🏠 العنوان: ${order.customer.address}`);
  if (order.customer.notes.trim()) {
    lines.push(`📝 ملاحظات: ${order.customer.notes.trim()}`);
  }
  lines.push("———————————");
  lines.push("🧾 المنتجات:");

  order.lines.forEach((line, i) => {
    if (line.kind === "product") {
      lines.push(
        `${i + 1}) ${line.name}\n   🎨 اللون: ${line.color} | 📏 المقاس: ${line.size} | 🔢 الكمية: ${line.qty}\n   💰 السعر: ${formatEGP(line.price * line.qty)}`,
      );
    } else {
      lines.push(
        `${i + 1}) 🎁 ${line.name} (باقة × ${line.qty})\n   💰 سعر الباقة: ${formatEGP(line.price * line.qty)}`,
      );
      line.items.forEach((item) => {
        lines.push(
          `   ↳ ${item.name} — 🎨 ${item.color} | 📏 ${item.size}`,
        );
      });
    }
  });

  lines.push("———————————");
  lines.push(`💵 سعر المنتجات: ${formatEGP(order.subtotal)}`);
  lines.push(
    order.shipping === 0
      ? "🚚 الشحن: *مجاني* 🎉"
      : `🚚 مصاريف الشحن: ${formatEGP(order.shipping)}`,
  );
  lines.push(`✅ *الإجمالي النهائي: ${formatEGP(order.total)}*`);
  lines.push("💳 طريقة الدفع: الدفع عند الاستلام");
  lines.push("———————————");
  lines.push("شكراً لاختياركم FOX 🦊");

  return lines.join("\n");
}

export function buildWhatsAppUrl(order: OrderResult): string {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(
    buildOrderMessage(order),
  )}`;
}

/** تحقق من رقم موبايل مصري/عربي بسيط */
export const isValidPhone = (phone: string): boolean => {
  const digits = phone.replace(/[\s\-()]/g, "");
  return /^(\+?2)?0?1[0-25]\d{8}$/.test(digits) || /^\+?\d{10,13}$/.test(digits);
};
