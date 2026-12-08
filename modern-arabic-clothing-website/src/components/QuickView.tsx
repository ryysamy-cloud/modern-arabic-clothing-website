"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/db/catalog";
import { discountPercent, formatEGP, isVariantOutOfStock } from "@/db/catalog";
import { useStore } from "@/lib/store-context";
import type { BundleSelectionMap } from "@/lib/store-context";
import type { CartLine } from "@/lib/types";
import { cartLineKey, cn } from "@/lib/utils";
import { BundleSelectors, defaultBundleSelections } from "@/components/BundleConfigurator";
import {
  BagIcon,
  BoltIcon,
  CheckIcon,
  CloseIcon,
  FoxMark,
  MinusIcon,
  PlusIcon,
  RefreshIcon,
  RulerIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
} from "@/components/icons";

function firstAvailableSize(product: Product, color: string): string {
  return (
    product.sizes.find((size) => !isVariantOutOfStock(product, color, size)) ??
    product.sizes[0] ??
    ""
  );
}

export function QuickView() {
  const { quickViewSlug, products } = useStore();
  const product = products.find((p) => p.slug === quickViewSlug) ?? null;

  if (!quickViewSlug || !product) return null;
  return <QuickViewInner key={product.slug} product={product} />;
}

function QuickViewInner({ product }: { product: Product }) {
  const {
    closeQuickView,
    openGuide,
    addProductToCart,
    addBundleToCart,
    buildBundleLine,
    openCheckout,
    setCartOpen,
  } = useStore();

  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string>(() =>
    firstAvailableSize(product, product.colors[0]?.name ?? ""),
  );
  const [qty, setQty] = useState(1);
  const [bundleSelections, setBundleSelections] = useState<BundleSelectionMap>(
    () => defaultBundleSelections(product),
  );

  const initialImage =
    product.images?.[0] ?? product.colors[0]?.image ?? "/images/hero-fox.jpg";
  const [mainImage, setMainImage] = useState(initialImage);

  useEffect(() => {
    setMainImage(
      product.colors.find((c) => c.name === color)?.image ??
        product.images?.[0] ??
        initialImage,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [color]);

  const discount = discountPercent(product);
  const savings = product.oldPrice ? product.oldPrice - product.price : 0;

  const thumbs = useMemo(() => {
    if (product.isBundle && product.images?.length) {
      return product.images.map((src) => ({ src, colorName: undefined as string | undefined }));
    }
    return product.colors.map((c) => ({ src: c.image, colorName: c.name }));
  }, [product]);

  const changeColor = (next: string) => {
    setColor(next);
    if (isVariantOutOfStock(product, next, size)) {
      setSize(firstAvailableSize(product, next));
    }
  };

  const handleAddToCart = () => {
    if (product.isBundle) {
      addBundleToCart(product, bundleSelections, qty);
    } else {
      addProductToCart(product, color, size, qty);
    }
    closeQuickView();
    setCartOpen(true);
  };

  const handleBuyNow = () => {
    let line: CartLine | null = null;
    if (product.isBundle) {
      line = buildBundleLine(product, bundleSelections, qty);
    } else {
      const image =
        product.colors.find((c) => c.name === color)?.image ??
        product.images?.[0] ??
        "";
      line = {
        kind: "product",
        key: cartLineKey([product.slug, color, size]),
        productSlug: product.slug,
        name: product.name,
        image,
        color,
        size,
        price: product.price,
        qty,
      };
    }
    if (line) {
      closeQuickView();
      openCheckout("buynow", line);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-5 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`تفاصيل المنتج: ${product.name}`}
    >
      <div
        className="anim-backdrop absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={closeQuickView}
      />

      <div className="anim-sheet relative z-10 flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[2rem] bg-cream shadow-soft sm:max-h-[90dvh] sm:rounded-[2.2rem]">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="إغلاق النافذة"
          className="tap-none absolute top-3 left-3 z-30 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink shadow-card backdrop-blur transition-all hover:rotate-90 hover:bg-ink hover:text-paper sm:top-4 sm:left-4"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="nice-scroll flex-1 overflow-y-auto overscroll-contain">
          <div className="grid md:grid-cols-2">
            {/* المعرض */}
            <div className="bg-sand/70 p-3 sm:p-6">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-white shadow-card">
                <img
                  key={mainImage}
                  src={mainImage}
                  alt={product.name}
                  className="anim-img h-full w-full object-cover"
                />
                <div className="absolute top-3 right-3 flex flex-col items-start gap-1.5">
                  {discount && (
                    <span className="rounded-full bg-fox px-3 py-1 text-[11px] font-black text-white shadow-md">
                      خصم {discount}%
                    </span>
                  )}
                  {product.bestseller && (
                    <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-black text-paper shadow-md">
                      الأكثر مبيعاً
                    </span>
                  )}
                </div>
              </div>

              {thumbs.length > 1 && (
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                  {thumbs.map((thumb) => (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => {
                        setMainImage(thumb.src);
                        if (thumb.colorName) setColor(thumb.colorName);
                      }}
                      aria-label="عرض صورة المنتج"
                      className={cn(
                        "h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 bg-white transition-all sm:h-20 sm:w-20",
                        mainImage === thumb.src
                          ? "border-fox shadow-card"
                          : "border-transparent opacity-70 hover:opacity-100",
                      )}
                    >
                      <img
                        src={thumb.src}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* التفاصيل */}
            <div className="flex flex-col gap-4 p-5 pb-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-fox-soft px-3 py-1 text-[11px] font-black text-fox-deep">
                  {product.isBundle ? "باقة وعرض توفير" : "FOX WEAR"}
                </span>
                <span className="flex items-center gap-1 text-sm font-black text-ink">
                  <StarIcon className="h-4 w-4 text-fox" />
                  {product.rating.toFixed(1)}
                  <span className="text-xs font-bold text-ink-soft">
                    · {product.soldCount.toLocaleString("ar-EG")} عملية بيع
                  </span>
                </span>
              </div>

              <h2 className="text-xl font-black leading-[1.4] text-ink sm:text-[27px] sm:leading-[1.35]">
                {product.name}
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-black text-ink sm:text-4xl">
                  {formatEGP(product.price)}
                </span>
                {product.oldPrice && (
                  <>
                    <span className="text-base font-bold text-ink-soft/70 line-through sm:text-lg">
                      {formatEGP(product.oldPrice)}
                    </span>
                    <span className="rounded-full bg-whatsapp/12 px-3 py-1 text-[11px] font-black text-[#128a45]">
                      وفّر {formatEGP(savings)}
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {product.fabric.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-extrabold text-ink"
                  >
                    <CheckIcon className="h-3.5 w-3.5 text-whatsapp" />
                    {item}
                  </span>
                ))}
              </div>

              <p className="text-[13px] font-medium leading-7 text-ink-soft sm:text-sm sm:leading-8">
                {product.description}
              </p>

              {product.isBundle ? (
                <BundleSelectors
                  product={product}
                  value={bundleSelections}
                  onChange={setBundleSelections}
                />
              ) : (
                <>
                  {/* اللون */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-black text-ink">
                        اللون:{" "}
                        <span className="font-extrabold text-ink-soft">{color}</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {product.colors.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          title={c.name}
                          aria-label={`اختيار اللون ${c.name}`}
                          aria-pressed={color === c.name}
                          onClick={() => changeColor(c.name)}
                          className={cn(
                            "tap-none grid h-11 w-11 place-items-center rounded-full transition-transform hover:scale-105 active:scale-95",
                            color === c.name
                              ? "ring-[3px] ring-ink ring-offset-2 ring-offset-cream"
                              : "ring-1 ring-black/10",
                          )}
                        >
                          <span
                            className="h-8 w-8 rounded-full border border-black/10 shadow-inner"
                            style={{ backgroundColor: c.hex }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* المقاس */}
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-ink">
                        المقاس
                        <span className="mr-2 text-[11px] font-bold text-ink-soft">
                          {size}
                        </span>
                      </span>
                      {product.sizeGuide && (
                        <button
                          type="button"
                          onClick={() => openGuide(product)}
                          className="tap-none inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-fox-deep shadow-card transition-all hover:bg-fox hover:text-white"
                        >
                          <RulerIcon className="h-4 w-4" />
                          دليل المقاسات
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((s) => {
                        const outOfStock = isVariantOutOfStock(product, color, s);
                        const active = size === s;
                        return (
                        <button
                          key={s}
                          type="button"
                          disabled={outOfStock}
                          aria-pressed={active}
                          aria-disabled={outOfStock}
                          title={outOfStock ? `مقاس ${s} غير متوفر حالياً` : `اختيار مقاس ${s}`}
                          onClick={() => setSize(s)}
                          className={cn(
                            "tap-none h-11 min-w-[46px] rounded-xl px-3 text-sm font-black transition-all",
                            outOfStock
                              ? "cursor-not-allowed bg-line/60 text-ink-soft/50 line-through decoration-2"
                              : active
                                ? "bg-ink text-paper shadow-card"
                                : "border border-line bg-white text-ink hover:border-ink/40 hover:bg-paper",
                          )}
                        >
                          {s}
                        </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* الكمية للموبايل */}
                  <div className="mt-2 flex items-center justify-between sm:hidden">
                    <span className="text-sm font-black">الكمية</span>
                    <QtyStepper qty={qty} setQty={setQty} />
                  </div>
                </>
              )}

              {/* شريط الثقة */}
              <div className="mt-1 grid grid-cols-3 gap-2 rounded-2xl border border-line bg-white p-3">
                {[
                  { icon: TruckIcon, label: "شحن سريع لكل المحافظات" },
                  { icon: ShieldIcon, label: "دفع عند الاستلام" },
                  { icon: RefreshIcon, label: "إرجاع خلال 14 يوم" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-1.5 text-center"
                  >
                    <item.icon className="h-5 w-5 text-fox" />
                    <span className="text-[10px] font-extrabold leading-4 text-ink-soft">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* شريط الأزرار السفلي */}
        <div className="border-t border-line bg-white/95 p-3 backdrop-blur sm:p-4">
          <div className="mx-auto flex max-w-3xl items-center gap-2.5 sm:gap-3">
            {!product.isBundle && (
              <div className="hidden h-12 items-center rounded-full border border-line bg-paper sm:flex">
                <button
                  type="button"
                  aria-label="تقليل الكمية"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="tap-none grid h-12 w-11 place-items-center rounded-full text-ink transition hover:text-fox active:scale-90"
                >
                  <MinusIcon className="h-4 w-4" />
                </button>
                <span className="w-7 text-center text-base font-black">{qty}</span>
                <button
                  type="button"
                  aria-label="زيادة الكمية"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  className="tap-none grid h-12 w-11 place-items-center rounded-full text-ink transition hover:text-fox active:scale-90"
                >
                  <PlusIcon className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleAddToCart}
              className="tap-none inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink bg-transparent text-sm font-black text-ink transition-all duration-200 hover:bg-ink hover:text-paper active:scale-[0.98] sm:flex-none sm:px-7"
            >
              <BagIcon className="h-5 w-5" />
              أضف للسلة
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="tap-none inline-flex h-12 flex-[1.25] items-center justify-center gap-2 rounded-full bg-fox text-sm font-black text-white shadow-[0_14px_30px_-10px_rgba(255,74,28,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-fox-deep active:scale-[0.98] sm:flex-1 sm:text-base"
            >
              <BoltIcon className="h-5 w-5" />
              اطلب الآن مباشرة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QtyStepper({
  qty,
  setQty,
}: {
  qty: number;
  setQty: (updater: (q: number) => number) => void;
}) {
  return (
    <div className="flex h-10 items-center rounded-full border border-line bg-white">
      <button
        type="button"
        aria-label="تقليل الكمية"
        onClick={() => setQty((q) => Math.max(1, q - 1))}
        className="tap-none grid h-10 w-10 place-items-center rounded-full transition hover:text-fox active:scale-90"
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-sm font-black">{qty}</span>
      <button
        type="button"
        aria-label="زيادة الكمية"
        onClick={() => setQty((q) => Math.min(99, q + 1))}
        className="tap-none grid h-10 w-10 place-items-center rounded-full transition hover:text-fox active:scale-90"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

export function SizeGuideModal() {
  const { guideProduct, closeGuide } = useStore();
  const guide = guideProduct?.sizeGuide ?? null;

  if (!guideProduct || !guide) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="دليل المقاسات"
    >
      <div
        className="anim-backdrop absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={closeGuide}
      />
      <div className="anim-pop nice-scroll relative max-h-[86dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-[2rem] bg-white p-6 shadow-soft sm:p-8">
        <button
          type="button"
          onClick={closeGuide}
          aria-label="إغلاق دليل المقاسات"
          className="tap-none absolute top-4 left-4 grid h-10 w-10 place-items-center rounded-full bg-paper text-ink transition hover:rotate-90 hover:bg-ink hover:text-paper"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-fox-soft text-fox-deep">
            <RulerIcon className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-lg font-black text-ink sm:text-xl">{guide.title}</h3>
            <p className="text-[11px] font-bold text-ink-soft">
              خد مقاسك بالمازورة على هدومك المسطحة
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-line">
          <table className="w-full border-collapse text-center text-[13px] sm:text-sm">
            <thead>
              <tr className="bg-ink text-paper">
                {guide.columns.map((column) => (
                  <th key={column} className="px-2 py-3 font-black">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.rows.map((row, rowIndex) => (
                <tr
                  key={row[0]}
                  className={rowIndex % 2 === 0 ? "bg-cream" : "bg-white"}
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={cn(
                        "px-2 py-3",
                        cellIndex === 0 ? "font-black text-fox-deep" : "font-bold text-ink",
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {guide.note && (
          <p className="mt-4 rounded-2xl bg-paper p-3.5 text-[11px] font-semibold leading-6 text-ink-soft">
            💡 {guide.note}
            <br />
            لو مقاسك بين مقاسين، ننصح باختيار المقاس الأكبر لراحة أكثر.
          </p>
        )}

        <button
          type="button"
          onClick={closeGuide}
          className="tap-none mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-black text-paper transition-all hover:bg-fox active:scale-[0.99]"
        >
          <FoxMark className="h-5 w-5" />
          فهمت — اختار المقاس المناسب
        </button>
      </div>
    </div>
  );
}
