"use client";

import { useState } from "react";
import type { Product } from "@/db/catalog";
import {
  CATEGORIES,
  discountPercent,
  formatEGP,
  isVariantOutOfStock,
} from "@/db/catalog";
import { useStore } from "@/lib/store-context";
import { cn } from "@/lib/utils";
import { HeartIcon, PlusIcon, SparklesIcon, StarIcon } from "@/components/icons";

function firstAvailableSize(product: Product, color: string): string {
  return (
    product.sizes.find((size) => !isVariantOutOfStock(product, color, size)) ??
    product.sizes[0] ??
    ""
  );
}

function EyeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addProductToCart, openQuickView } = useStore();
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string>(() =>
    firstAvailableSize(product, product.colors[0]?.name ?? ""),
  );
  const [wished, setWished] = useState(false);

  const activeColor =
    product.colors.find((c) => c.name === color) ?? product.colors[0];
  const discount = discountPercent(product);
  const categoryName =
    CATEGORIES.find((c) => c.id === product.category)?.name ?? "";

  const changeColor = (nextColor: string) => {
    setColor(nextColor);
    if (isVariantOutOfStock(product, nextColor, size)) {
      setSize(firstAvailableSize(product, nextColor));
    }
  };

  const handleAdd = () => {
    addProductToCart(product, activeColor.name, size);
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
      {/* الصورة */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#edeae1]">
        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          className="tap-none block h-full w-full"
          aria-label={`عرض سريع لـ ${product.name}`}
        >
          <img
            key={activeColor?.image}
            src={activeColor?.image ?? product.images?.[0]}
            alt={`${product.name} — لون ${activeColor?.name ?? ""}`}
            loading="lazy"
            className="anim-img h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </button>

        {/* الشارات */}
        <div className="absolute top-3 right-3 flex flex-col items-start gap-1.5">
          {discount && (
            <span className="rounded-full bg-fox px-2.5 py-1 text-[10px] font-black text-white shadow-md sm:text-[11px]">
              خصم {discount}%
            </span>
          )}
          {product.bestseller && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-black text-paper shadow-md sm:text-[11px]">
              الأكثر مبيعاً
            </span>
          )}
          {product.isNew && !product.bestseller && (
            <span className="rounded-full border border-ink/10 bg-white/95 px-2.5 py-1 text-[10px] font-black text-ink shadow-md sm:text-[11px]">
              وصل حديثاً
            </span>
          )}
        </div>

        {/* المفضلة */}
        <button
          type="button"
          onClick={() => setWished((w) => !w)}
          aria-label="إضافة للمفضلة"
          aria-pressed={wished}
          className="tap-none absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-full bg-white/92 text-ink shadow-card backdrop-blur transition-transform hover:scale-110 active:scale-95"
        >
          <HeartIcon
            className={cn(
              "h-[18px] w-[18px] transition-colors",
              wished ? "fill-fox text-fox" : "text-ink",
            )}
          />
        </button>

        {/* نظرة سريعة */}
        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          className="tap-none absolute inset-x-0 bottom-0 hidden translate-y-full items-center justify-center gap-2 bg-ink/85 py-3 text-xs font-black text-paper backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0 sm:flex"
        >
          <EyeIcon className="h-4 w-4" />
          نظرة سريعة واختيار المقاس
        </button>
      </div>

      {/* التفاصيل */}
      <div className="flex flex-1 flex-col gap-2 p-3 sm:gap-2.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-black tracking-wide text-fox-deep sm:text-[11px]">
            {categoryName}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-black text-ink">
            <StarIcon className="h-3.5 w-3.5 text-fox" />
            {product.rating.toFixed(1)}
            <span className="font-semibold text-ink-soft">
              ({product.soldCount.toLocaleString("ar-EG")})
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          className="tap-none text-right"
        >
          <h3 className="line-clamp-2 min-h-[2.7em] text-[13px] font-extrabold leading-[1.4] text-ink transition-colors hover:text-fox sm:text-[15px]">
            {product.name}
          </h3>
        </button>

        {/* دوائر الألوان */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-1.5">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={`اختيار لون ${c.name}`}
                aria-pressed={color === c.name}
                onClick={() => changeColor(c.name)}
                className={cn(
                  "tap-none grid h-6 w-6 place-items-center rounded-full transition-transform hover:scale-110",
                  color === c.name
                    ? "ring-2 ring-ink ring-offset-2 ring-offset-white"
                    : "ring-1 ring-black/10",
                )}
              >
                <span
                  className="h-4 w-4 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
              </button>
            ))}
            <span className="mr-1 line-clamp-1 text-[10px] font-extrabold text-ink-soft">
              {activeColor?.name}
            </span>
          </div>
        )}

        {/* المقاسات */}
        <div className="flex flex-wrap items-center gap-1">
          {product.sizes.slice(0, 5).map((s) => {
            const outOfStock = isVariantOutOfStock(product, color, s);
            const active = size === s;
            return (
              <button
                key={s}
                type="button"
                disabled={outOfStock}
                onClick={() => setSize(s)}
                aria-pressed={active}
                className={cn(
                  "tap-none h-7 min-w-[28px] rounded-lg px-1.5 text-[10px] font-black transition-all",
                  outOfStock
                    ? "cursor-not-allowed bg-line/50 text-ink-soft/50 line-through"
                    : active
                      ? "bg-ink text-paper shadow"
                      : "border border-line bg-paper text-ink hover:bg-sand",
                )}
              >
                {s}
              </button>
            );
          })}
          {product.sizes.length > 5 && (
            <button
              type="button"
              onClick={() => openQuickView(product.slug)}
              className="tap-none text-[10px] font-black text-fox hover:underline"
            >
              +{product.sizes.length - 5}
            </button>
          )}
        </div>

        {/* السعر والإضافة */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-1.5">
          <div className="flex flex-col">
            <span className="text-[17px] font-black leading-6 text-ink sm:text-xl">
              {formatEGP(product.price)}
            </span>
            {product.oldPrice ? (
              <span className="text-[11px] font-bold text-ink-soft/70 line-through">
                {formatEGP(product.oldPrice)}
              </span>
            ) : (
              <span className="text-[10px] font-extrabold text-whatsapp">
                الدفع عند الاستلام
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`أضف ${product.name} إلى السلة`}
            className="tap-none group/add inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 text-xs font-black text-paper shadow-card transition-all duration-200 hover:bg-fox hover:shadow-[0_10px_24px_-8px_rgba(255,74,28,0.7)] active:scale-95 sm:px-4 sm:text-[13px]"
          >
            <PlusIcon className="h-4 w-4 transition-transform duration-300 group-hover/add:rotate-90" />
            أضف للسلة
          </button>
        </div>
      </div>
    </article>
  );
}

/** كارت خاص بالباقات داخل شبكة المنتجات */
export function BundleShopCard({ product }: { product: Product }) {
  const { openQuickView } = useStore();
  const discount = discountPercent(product);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border-2 border-fox/35 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-fox-soft">
        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          className="tap-none block h-full w-full"
          aria-label={`فتح تفاصيل ${product.name}`}
        >
          <img
            src={product.images?.[0] ?? "/images/bundle-flatlay.jpg"}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
        </button>
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-fox px-3 py-1.5 text-[10px] font-black text-white shadow-md sm:text-[11px]">
          <SparklesIcon className="h-3.5 w-3.5" />
          باقة توفير {discount ? `· خصم ${discount}%` : ""}
        </span>
        {product.bestseller && (
          <span className="absolute top-12 right-3 rounded-full bg-ink px-2.5 py-1 text-[10px] font-black text-paper shadow-md">
            الأكثر طلباً
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <span className="text-[10px] font-black tracking-wide text-fox-deep sm:text-[11px]">
          باقات وعروض FOX
        </span>
        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          className="tap-none text-right"
        >
          <h3 className="line-clamp-2 min-h-[2.7em] text-[13px] font-extrabold leading-[1.4] text-ink hover:text-fox sm:text-[15px]">
            {product.name}
          </h3>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex -space-x-2 space-x-reverse">
            {product.bundleItems?.map((item) => (
              <img
                key={item.productSlug}
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-8 w-8 rounded-full border-2 border-white object-cover shadow"
              />
            ))}
          </div>
          <span className="text-[10px] font-extrabold text-ink-soft">
            {product.bundleItems?.length} قطع بألوانك ومقاساتك
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1.5">
          <div className="flex flex-col">
            <span className="text-[17px] font-black leading-6 text-fox-deep sm:text-xl">
              {formatEGP(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-[11px] font-bold text-ink-soft/70 line-through">
                {formatEGP(product.oldPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => openQuickView(product.slug)}
            className="tap-none inline-flex h-10 items-center gap-1.5 rounded-full bg-fox px-4 text-xs font-black text-white shadow-[0_10px_24px_-8px_rgba(255,74,28,0.7)] transition-all hover:bg-fox-deep active:scale-95 sm:text-[13px]"
          >
            <SparklesIcon className="h-4 w-4" />
            خصّص الباقة
          </button>
        </div>
      </div>
    </article>
  );
}
