"use client";

import { formatEGP } from "@/db/catalog";
import { PRICE_MAX } from "@/lib/use-filters";
import type { FilterState, SortId } from "@/lib/use-filters";
import { cn } from "@/lib/utils";
import { CheckIcon, ChevronDownIcon, CloseIcon, FilterIcon } from "@/components/icons";

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "bestseller", label: "الأكثر مبيعاً" },
  { id: "newest", label: "وصل حديثاً" },
  { id: "price-asc", label: "السعر: الأقل أولاً" },
  { id: "price-desc", label: "السعر: الأعلى أولاً" },
];

interface FilterApi {
  filters: FilterState;
  patch: (partial: Partial<FilterState>) => void;
  toggleArrayValue: (key: "colors" | "sizes", value: string) => void;
  reset: () => void;
  activeFilterCount: number;
  colorOptions: { name: string; hex: string }[];
  sizeOptions: string[];
}

const PRICE_PRESETS = [
  { label: "حتى 300", value: 300 },
  { label: "300 – 500", value: 500 },
  { label: "500 – 800", value: 800 },
  { label: "كل الأسعار", value: PRICE_MAX },
];

export function FilterPanel({
  filters,
  patch,
  toggleArrayValue,
  reset,
  activeFilterCount,
  colorOptions,
  sizeOptions,
}: FilterApi) {
  const pricePercent = Math.round(
    ((filters.maxPrice - 200) / (PRICE_MAX - 200)) * 100,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-base font-black text-ink">
          <FilterIcon className="h-5 w-5 text-fox" />
          تصفية المنتجات
          {activeFilterCount > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-fox px-1.5 text-[11px] font-black text-white">
              {activeFilterCount}
            </span>
          )}
        </h3>
        <button
          type="button"
          onClick={reset}
          className="tap-none text-[11px] font-black text-fox-deep transition hover:underline"
        >
          مسح الكل
        </button>
      </div>

      {/* السعر */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[13px] font-black text-ink">السعر الأقصى</span>
          <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-black text-paper">
            {formatEGP(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          dir="ltr"
          min={200}
          max={PRICE_MAX}
          step={50}
          value={filters.maxPrice}
          onChange={(e) => patch({ maxPrice: Number(e.target.value) })}
          aria-label="السعر الأقصى"
          className="fox-range"
          style={{
            background: `linear-gradient(to right, #ff4a1c ${pricePercent}%, #e5e0d1 ${pricePercent}%)`,
          }}
        />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const active = filters.maxPrice === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => patch({ maxPrice: preset.value })}
                className={cn(
                  "tap-none rounded-full border px-3 py-1.5 text-[11px] font-black transition-all active:scale-95",
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-white text-ink-soft hover:border-ink/40 hover:text-ink",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* الألوان */}
      {colorOptions.length > 0 && (
        <div>
          <span className="mb-3 block text-[13px] font-black text-ink">اللون</span>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((color) => {
              const active = filters.colors.includes(color.name);
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => toggleArrayValue("colors", color.name)}
                  aria-pressed={active}
                  className={cn(
                    "tap-none inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-black transition-all active:scale-95",
                    active
                      ? "border-ink bg-ink text-paper shadow-card"
                      : "border-line bg-white text-ink hover:border-ink/35",
                  )}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{ backgroundColor: color.hex }}
                  />
                  {color.name}
                  {active && <CheckIcon className="h-3.5 w-3.5 text-fox" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* المقاسات */}
      {sizeOptions.length > 0 && (
        <div>
          <span className="mb-3 block text-[13px] font-black text-ink">المقاس</span>
          <div className="flex flex-wrap gap-1.5">
            {sizeOptions.map((size) => {
              const active = filters.sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleArrayValue("sizes", size)}
                  aria-pressed={active}
                  className={cn(
                    "tap-none h-9 min-w-[38px] rounded-xl border px-2.5 text-xs font-black transition-all active:scale-95",
                    active
                      ? "border-ink bg-ink text-paper shadow-card"
                      : "border-line bg-white text-ink hover:border-ink/40 hover:bg-paper",
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function SortSelect({
  value,
  onChange,
}: {
  value: SortId;
  onChange: (value: SortId) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortId)}
        aria-label="ترتيب المنتجات"
        className="h-11 w-full cursor-pointer appearance-none rounded-full border border-line bg-white pr-4 pl-10 text-[13px] font-black text-ink shadow-card outline-none transition focus:border-fox focus:ring-4 focus:ring-fox/15 sm:w-auto sm:min-w-[190px]"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
    </div>
  );
}

export function MobileFilterDrawer({
  open,
  onClose,
  api,
}: {
  open: boolean;
  onClose: () => void;
  api: FilterApi;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[75] lg:hidden" role="dialog" aria-modal="true" aria-label="الفلاتر">
      <div className="anim-backdrop absolute inset-0 bg-ink/55 backdrop-blur-sm" onClick={onClose} />
      <div className="anim-sheet absolute inset-x-0 bottom-0 max-h-[86dvh] overflow-hidden rounded-t-[2rem] bg-paper shadow-soft">
        <div className="flex items-center justify-between border-b border-line bg-cream px-5 py-4">
          <h2 className="text-base font-black">الفلاتر والتصفية</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق الفلاتر"
            className="tap-none grid h-10 w-10 place-items-center rounded-full bg-white shadow-card transition hover:bg-ink hover:text-paper"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="nice-scroll max-h-[calc(86dvh-140px)] overflow-y-auto p-5">
          <FilterPanel {...api} />
        </div>
        <div className="border-t border-line bg-white p-4">
          <button
            type="button"
            onClick={onClose}
            className="tap-none h-12 w-full rounded-full bg-fox text-sm font-black text-white shadow-[0_12px_28px_-10px_rgba(255,74,28,0.7)] transition hover:bg-fox-deep active:scale-[0.99]"
          >
            عرض النتائج
          </button>
        </div>
      </div>
    </div>
  );
}
