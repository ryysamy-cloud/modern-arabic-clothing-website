"use client";

import type { Product } from "@/db/catalog";
import { findProduct, isVariantOutOfStock } from "@/db/catalog";
import type { BundleSelectionMap } from "@/lib/store-context";
import { cn } from "@/lib/utils";

export function defaultBundleSelections(product: Product): BundleSelectionMap {
  const map: BundleSelectionMap = {};
  product.bundleItems?.forEach((item, index) => {
    map[index] = { color: item.defaultColor, size: item.defaultSize };
  });
  return map;
}

interface BundleSelectorsProps {
  product: Product;
  value: BundleSelectionMap;
  onChange: (next: BundleSelectionMap) => void;
}

/** اختيار لون ومقاس كل قطعة داخل الباقة */
export function BundleSelectors({ product, value, onChange }: BundleSelectorsProps) {
  if (!product.bundleItems) return null;

  const changeColor = (index: number, color: string) => {
    const item = product.bundleItems![index];
    const current = value[index] ?? {
      color: item.defaultColor,
      size: item.defaultSize,
    };
    let size = current.size;
    const source = findProduct(item.productSlug);
    if (source && isVariantOutOfStock(source, color, size)) {
      size =
        item.sizes.find((s) => !isVariantOutOfStock(source, color, s)) ?? size;
    }
    onChange({ ...value, [index]: { color, size } });
  };

  const changeSize = (index: number, size: string) => {
    const item = product.bundleItems![index];
    const current = value[index] ?? {
      color: item.defaultColor,
      size: item.defaultSize,
    };
    onChange({ ...value, [index]: { color: current.color, size } });
  };

  return (
    <div className="space-y-3">
      {product.bundleItems.map((item, index) => {
        const selection = value[index] ?? {
          color: item.defaultColor,
          size: item.defaultSize,
        };
        const activeColor =
          item.colors.find((c) => c.name === selection.color) ?? item.colors[0];
        const source = findProduct(item.productSlug);

        return (
          <div
            key={item.productSlug}
            className="rounded-2xl border border-line bg-white p-3 shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                <img
                  key={activeColor.image}
                  src={activeColor.image}
                  alt={item.name}
                  loading="lazy"
                  className="anim-img h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-black text-ink sm:text-sm">
                  {index + 1}. {item.name}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  {item.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      title={color.name}
                      aria-label={`لون ${color.name} لـ ${item.name}`}
                      aria-pressed={selection.color === color.name}
                      onClick={() => changeColor(index, color.name)}
                      className={cn(
                        "tap-none grid h-6 w-6 place-items-center rounded-full transition-transform hover:scale-110",
                        selection.color === color.name
                          ? "ring-2 ring-ink ring-offset-2 ring-offset-white"
                          : "ring-1 ring-black/10",
                      )}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  ))}
                  <span className="mr-1 truncate text-[10px] font-extrabold text-ink-soft">
                    {selection.color}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {item.sizes.map((size) => {
                const outOfStock = source
                  ? isVariantOutOfStock(source, selection.color, size)
                  : false;
                const active = selection.size === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={outOfStock}
                    aria-pressed={active}
                    onClick={() => changeSize(index, size)}
                    className={cn(
                      "tap-none h-8 min-w-[34px] rounded-lg px-2 text-[11px] font-black transition-all",
                      outOfStock
                        ? "cursor-not-allowed bg-line/60 text-ink-soft/50 line-through"
                        : active
                          ? "bg-ink text-paper shadow"
                          : "border border-line bg-paper text-ink hover:bg-sand",
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
