"use client";

import { CATEGORIES, STORE } from "@/db/catalog";
import type { CategoryId } from "@/db/catalog";
import { useStore } from "@/lib/store-context";
import { cn } from "@/lib/utils";
import {
  BagIcon,
  FoxMark,
  SearchIcon,
  SparklesIcon,
} from "@/components/icons";

interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: CategoryId | "all";
  onSelectCategory: (id: CategoryId | "all") => void;
}

const ANNOUNCEMENTS = [
  "شحن مجاني للطلبات فوق 1,500 ج.م",
  "الدفع عند الاستلام — من غير حساب",
  "استبدال واسترجاع خلال 14 يوم",
  "باقات التوفير: وفّر حتى 208 ج.م",
  "خامات أصلية: قطن 100% وميلتون تقيل",
];

export function Header({
  query,
  onQueryChange,
  category,
  onSelectCategory,
}: HeaderProps) {
  const { cartCount, setCartOpen } = useStore();

  return (
    <>
      {/* شريط الإعلانات المتحرك */}
      <div className="marquee-pause relative z-[55] overflow-hidden bg-ink py-2 text-paper">
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center"
              aria-hidden={copy === 1}
            >
              {ANNOUNCEMENTS.map((message) => (
                <span
                  key={`${copy}-${message}`}
                  className="flex items-center gap-2 px-5 text-[11px] font-bold tracking-wide sm:text-xs"
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-fox" />
                  {message}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* الهيدر الثابت */}
      <div className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
        <div className="container-x">
          <div className="flex h-16 items-center gap-3 lg:h-[74px] lg:gap-6">
            {/* البراند */}
            <a
              href="#top"
              className="tap-none flex shrink-0 items-center gap-2"
              aria-label={`${STORE.name} — الرئيسية`}
            >
              <FoxMark className="h-10 w-10 drop-shadow-sm transition-transform duration-300 hover:-rotate-6 sm:h-11 sm:w-11" />
              <span className="flex flex-col leading-none">
                <span className="font-logo text-[34px] font-normal tracking-[0.06em] text-ink">
                  FOX
                </span>
              </span>
              <span className="mr-1 hidden border-r-2 border-line pr-3 text-[11px] font-extrabold leading-[1.35] text-ink-soft md:block">
                FOX WEAR
                <br />
                ستايل ملهوش حل
              </span>
            </a>

            {/* بحث الديسكتوب */}
            <div className="relative mx-auto hidden w-full max-w-xl flex-1 md:block">
              <SearchIcon className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" />
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="دور على هودي، تيشيرت، كاب…"
                className="h-12 w-full rounded-full border border-line bg-white pr-12 pl-5 text-sm font-semibold text-ink shadow-card outline-none transition-all placeholder:font-medium placeholder:text-ink-soft/70 focus:border-fox focus:ring-4 focus:ring-fox/15"
                aria-label="بحث فوري في المنتجات"
              />
            </div>

            <div className="flex-1 md:hidden" />

            {/* السلة */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="tap-none relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-paper shadow-card transition-all duration-200 hover:scale-105 hover:bg-fox active:scale-95"
              aria-label={`فتح سلة التسوق — ${cartCount} قطع`}
            >
              <BagIcon className="h-5 w-5" />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="anim-badge absolute -top-1.5 -left-1.5 grid h-5 min-w-[20px] place-items-center rounded-full border-2 border-paper bg-fox px-1 text-[11px] font-black text-white"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* بحث الموبايل */}
          <div className="relative pb-2.5 md:hidden">
            <SearchIcon className="pointer-events-none absolute top-[22px] right-4 h-[18px] w-[18px] -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="بحث فوري: هودي، تيشيرت، كاب…"
              className="h-11 w-full rounded-full border border-line bg-white pr-11 pl-4 text-[13px] font-semibold text-ink shadow-card outline-none transition-all placeholder:font-medium placeholder:text-ink-soft/70 focus:border-fox focus:ring-4 focus:ring-fox/15"
              aria-label="بحث فوري في المنتجات"
            />
          </div>
        </div>

        {/* روابط الأقسام السريعة */}
        <nav
          className="border-t border-line/70 bg-cream/70"
          aria-label="أقسام المتجر"
        >
          <div className="container-x">
            <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 py-2.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    aria-pressed={active}
                    className={cn(
                      "tap-none flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13px] font-extrabold transition-all duration-200 active:scale-95",
                      active
                        ? "bg-ink text-paper shadow-card"
                        : "border border-line bg-white text-ink-soft hover:border-ink/35 hover:text-ink",
                      cat.id === "bundles" && !active && "text-fox-deep",
                    )}
                  >
                    {cat.id === "bundles" && (
                      <SparklesIcon className="h-3.5 w-3.5 text-fox" />
                    )}
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
