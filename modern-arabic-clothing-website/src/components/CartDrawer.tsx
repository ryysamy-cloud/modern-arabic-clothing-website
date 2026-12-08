"use client";

import { STORE, formatEGP } from "@/db/catalog";
import { useStore } from "@/lib/store-context";
import { cartSubtotal, cn, countCartPieces } from "@/lib/utils";
import {
  BagIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  TruckIcon,
} from "@/components/icons";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQty,
    removeLine,
    openCheckout,
    cartCount,
  } = useStore();

  if (!cartOpen) return null;

  const subtotal = cartSubtotal(cart);
  const remaining = Math.max(0, STORE.freeShippingThreshold - subtotal);
  const progress = Math.min(
    100,
    Math.round((subtotal / STORE.freeShippingThreshold) * 100),
  );

  const goShopping = () => {
    setCartOpen(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="سلة التسوق">
      <div
        className="anim-backdrop absolute inset-0 bg-ink/55 backdrop-blur-sm"
        onClick={() => setCartOpen(false)}
      />

      <aside className="anim-drawer-left absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-paper shadow-soft">
        {/* الرأس */}
        <div className="flex items-center justify-between border-b border-line bg-cream px-4 py-4 sm:px-5">
          <h2 className="flex items-center gap-2 text-lg font-black text-ink">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper">
              <BagIcon className="h-5 w-5" />
            </span>
            سلة التسوق
            <span className="rounded-full bg-fox-soft px-2.5 py-0.5 text-xs font-black text-fox-deep">
              {cartCount} قطع
            </span>
          </h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="إغلاق السلة"
            className="tap-none grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-card transition-all hover:rotate-90 hover:bg-ink hover:text-paper"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="grid h-28 w-28 place-items-center rounded-full bg-fox-soft">
              <BagIcon className="h-12 w-12 text-fox" />
            </div>
            <div>
              <h3 className="text-xl font-black text-ink">سلتك فاضية يا صاحبي</h3>
              <p className="mx-auto mt-2 max-w-[260px] text-sm font-semibold leading-7 text-ink-soft">
                لسه ما ضفتش حاجة! تصفّح التشكيلة الجديدة واختار اللوك اللي
                يعبّر عنك.
              </p>
            </div>
            <button
              type="button"
              onClick={goShopping}
              className="tap-none inline-flex h-13 items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-black text-paper shadow-card transition-all hover:bg-fox active:scale-[0.98]"
            >
              ابدأ التسوق الآن
            </button>
          </div>
        ) : (
          <>
            {/* شريط الشحن المجاني */}
            <div className="border-b border-line bg-white px-4 py-3 sm:px-5">
              {remaining > 0 ? (
                <p className="flex items-center gap-1.5 text-[11px] font-extrabold leading-5 text-ink sm:text-xs">
                  <TruckIcon className="h-4 w-4 shrink-0 text-fox" />
                  أضف منتجات بـ
                  <span className="font-black text-fox-deep">
                    {formatEGP(remaining)}
                  </span>
                  واحصل على <span className="font-black text-whatsapp">شحن مجاني</span>
                </p>
              ) : (
                <p className="flex items-center gap-1.5 text-[12px] font-black text-[#128a45]">
                  <TruckIcon className="h-4 w-4" />
                  مبروك! طلبك وصل لحد الشحن المجاني
                </p>
              )}
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-fox to-fox-deep transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* المنتجات */}
            <div className="nice-scroll flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 sm:p-5">
              {cart.map((line) =>
                line.kind === "product" ? (
                  <article
                    key={line.key}
                    className="flex gap-3 rounded-3xl border border-line bg-white p-3 shadow-card"
                  >
                    <img
                      src={line.image}
                      alt={line.name}
                      loading="lazy"
                      className="h-24 w-20 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-24"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start gap-2">
                        <h4 className="line-clamp-2 flex-1 text-[13px] font-black leading-5 text-ink">
                          {line.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          aria-label="حذف المنتج من السلة"
                          className="tap-none grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-soft transition hover:bg-fox-soft hover:text-fox-deep active:scale-90"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        <span className="rounded-md bg-paper px-2 py-0.5 text-[10px] font-extrabold text-ink-soft">
                          اللون: {line.color}
                        </span>
                        <span className="rounded-md bg-paper px-2 py-0.5 text-[10px] font-extrabold text-ink-soft">
                          المقاس: {line.size}
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex h-8 items-center rounded-full border border-line bg-paper">
                          <button
                            type="button"
                            aria-label="تقليل الكمية"
                            onClick={() => updateQty(line.key, -1)}
                            className="tap-none grid h-8 w-8 place-items-center rounded-full transition hover:text-fox active:scale-90"
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-black">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            aria-label="زيادة الكمية"
                            onClick={() => updateQty(line.key, 1)}
                            className="tap-none grid h-8 w-8 place-items-center rounded-full transition hover:text-fox active:scale-90"
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-black text-ink">
                          {formatEGP(line.price * line.qty)}
                        </span>
                      </div>
                    </div>
                  </article>
                ) : (
                  <article
                    key={line.key}
                    className="rounded-3xl border-2 border-fox/30 bg-fox-soft/40 p-3 shadow-card"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={line.image}
                        alt={line.name}
                        loading="lazy"
                        className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <span className="rounded-full bg-fox px-2.5 py-0.5 text-[10px] font-black text-white">
                            🎁 باقة توفير
                          </span>
                          <button
                            type="button"
                            onClick={() => removeLine(line.key)}
                            aria-label="حذف الباقة من السلة"
                            className="tap-none grid h-8 w-8 place-items-center rounded-full text-ink-soft transition hover:bg-white hover:text-fox-deep active:scale-90"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <h4 className="mt-1 line-clamp-2 text-[13px] font-black leading-5 text-ink">
                          {line.name}
                        </h4>
                      </div>
                    </div>

                    <div className="mt-2 space-y-1.5">
                      {line.items.map((item, index) => (
                        <div
                          key={`${line.key}-item-${index}`}
                          className="flex items-center gap-2 rounded-xl bg-white/85 p-1.5"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="h-9 w-9 shrink-0 rounded-lg object-cover"
                          />
                          <p className="min-w-0 flex-1 truncate text-[11px] font-extrabold text-ink">
                            {item.name}
                          </p>
                          <span className="shrink-0 text-[10px] font-extrabold text-ink-soft">
                            {item.color} · {item.size}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex h-8 items-center rounded-full border border-line bg-white">
                        <button
                          type="button"
                          aria-label="تقليل كمية الباقة"
                          onClick={() => updateQty(line.key, -1)}
                          className="tap-none grid h-8 w-8 place-items-center rounded-full transition hover:text-fox active:scale-90"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-black">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          aria-label="زيادة كمية الباقة"
                          onClick={() => updateQty(line.key, 1)}
                          className="tap-none grid h-8 w-8 place-items-center rounded-full transition hover:text-fox active:scale-90"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-left">
                        <span className="block text-base font-black text-fox-deep">
                          {formatEGP(line.price * line.qty)}
                        </span>
                        {line.oldPrice && (
                          <span className="block text-[10px] font-bold text-ink-soft/70 line-through">
                            {formatEGP(line.oldPrice * line.qty)}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>

            {/* الملخص والإتمام */}
            <div className="space-y-3 border-t border-line bg-white p-4 sm:px-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-ink-soft">
                  إجمالي المنتجات ({countCartPieces(cart)} قطعة)
                </span>
                <span className="text-lg font-black text-ink">
                  {formatEGP(subtotal)}
                </span>
              </div>
              <p className="rounded-2xl bg-paper px-3.5 py-2.5 text-[11px] font-bold leading-5 text-ink-soft">
                🚚 تُحسب مصاريف الشحن تلقائياً حسب المحافظة في خطوة الطلب
                الواحدة — والدفع <span className="font-black text-ink">عند الاستلام</span>.
              </p>
              <button
                type="button"
                onClick={() => openCheckout("cart")}
                className={cn(
                  "tap-none inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-base font-black text-paper shadow-card transition-all",
                  "hover:-translate-y-0.5 hover:bg-fox hover:shadow-[0_16px_36px_-12px_rgba(255,74,28,0.8)] active:translate-y-0 active:scale-[0.99]",
                )}
              >
                إتمام الطلب الآن
              </button>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="tap-none w-full text-center text-xs font-black text-ink-soft transition hover:text-ink"
              >
                أو كمّل التسوق وأضف منتجات تانية
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
