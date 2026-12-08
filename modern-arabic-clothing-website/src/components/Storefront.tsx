"use client";

import { useMemo, useState } from "react";
import { CATEGORIES } from "@/db/catalog";
import type { CategoryId, Governorate, Product } from "@/db/catalog";
import { StoreProvider } from "@/lib/store-context";
import { useProductFilters } from "@/lib/use-filters";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { FilterPanel, MobileFilterDrawer, SortSelect } from "@/components/Filters";
import { BundleShopCard, ProductCard } from "@/components/ProductCard";
import { QuickView, SizeGuideModal } from "@/components/QuickView";
import { BundleSection } from "@/components/Bundles";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/Checkout";
import {
  BestSellers,
  FaqSection,
  FeaturesStrip,
  SiteFooter,
  ToastHost,
} from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { FilterIcon, FoxMark, SearchIcon } from "@/components/icons";

interface StorefrontProps {
  products: Product[];
  governorates: Governorate[];
}

export function Storefront({ products, governorates }: StorefrontProps) {
  return (
    <StoreProvider products={products} governorates={governorates}>
      <StorefrontInner products={products} />
    </StoreProvider>
  );
}

function StorefrontInner({ products }: { products: Product[] }) {
  const filterApi = useProductFilters(products);
  const { filters, patch, filtered } = filterApi;
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: products.length };
    for (const product of products) {
      map[product.category] = (map[product.category] ?? 0) + 1;
    }
    return map;
  }, [products]);

  const bundles = useMemo(
    () => products.filter((product) => product.isBundle),
    [products],
  );

  const selectCategory = (id: CategoryId | "all") => {
    patch({ category: id });
    requestAnimationFrame(() => {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const activeCategoryName =
    filters.category === "all"
      ? "كل المنتجات"
      : CATEGORIES.find((c) => c.id === filters.category)?.name ?? "المنتجات";

  return (
    <div className="relative min-h-dvh">
      <div className="noise-overlay" aria-hidden="true" />

      <Header
        query={filters.query}
        onQueryChange={(query) => patch({ query, category: "all" })}
        category={filters.category}
        onSelectCategory={selectCategory}
      />

      <main>
        <Hero />
        <FeaturesStrip />
        <Categories
          active={filters.category}
          onSelect={selectCategory}
          counts={counts}
        />
        <BestSellers onSeeAll={() => selectCategory("all")} />
        <BundleSection bundles={bundles} />

        {/* ─── المتجر والفلاتر ─── */}
        <section id="shop" className="container-x scroll-mt-36 py-12 sm:py-16">
          <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <p className="text-[11px] font-black tracking-[0.28em] text-fox">
                THE FULL DROP
              </p>
              <h2 className="mt-1.5 text-2xl font-black text-ink sm:text-4xl">
                {activeCategoryName}
              </h2>
              <p className="mt-2 text-[13px] font-semibold text-ink-soft">
                {filtered.length} منتج جاهز للطلب · ألوان ومقاسات متوفرة فعلاً
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="tap-none inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] font-black text-ink shadow-card transition hover:border-ink/30 lg:hidden"
              >
                <FilterIcon className="h-[18px] w-[18px] text-fox" />
                فلترة
                {filterApi.activeFilterCount > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-fox px-1 text-[10px] font-black text-white">
                    {filterApi.activeFilterCount}
                  </span>
                )}
              </button>
              <SortSelect
                value={filters.sort}
                onChange={(sort) => patch({ sort })}
              />
            </div>
          </Reveal>

          <div className="grid items-start gap-6 lg:grid-cols-[272px_1fr]">
            {/* فلاتر الديسكتوب */}
            <aside className="hidden lg:block">
              <div className="sticky top-32 rounded-[1.8rem] border border-line bg-cream p-5 shadow-card">
                <FilterPanel {...filterApi} />
              </div>
            </aside>

            <div className="min-w-0">
              {filters.query.trim() && (
                <div className="anim-pop mb-4 flex items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 text-[13px] font-extrabold text-ink shadow-card">
                  <SearchIcon className="h-[18px] w-[18px] shrink-0 text-fox" />
                  <span className="truncate">
                    نتائج البحث عن:{" "}
                    <span className="font-black text-fox-deep">
                      “{filters.query.trim()}”
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => patch({ query: "" })}
                    className="tap-none mr-auto shrink-0 text-[11px] font-black text-ink-soft underline transition hover:text-fox"
                  >
                    مسح البحث
                  </button>
                </div>
              )}

              {filtered.length === 0 ? (
                <div className="flex flex-col items-center gap-4 rounded-[2rem] border-2 border-dashed border-line bg-white/60 px-6 py-16 text-center">
                  <FoxMark className="h-16 w-16" />
                  <h3 className="text-xl font-black text-ink">
                    ملقيناش منتجات مطابقة للفلتر ده
                  </h3>
                  <p className="max-w-sm text-sm font-semibold leading-7 text-ink-soft">
                    جرّب توسيع نطاق السعر أو إزالة بعض الفلاتر، أو ارجع لكل
                    تشكيلة FOX.
                  </p>
                  <button
                    type="button"
                    onClick={filterApi.reset}
                    className="tap-none mt-1 inline-flex h-12 items-center rounded-full bg-ink px-8 text-sm font-black text-paper shadow-card transition hover:bg-fox active:scale-95"
                  >
                    إعادة تعيين الفلاتر
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((product, index) => (
                    <Reveal
                      key={product.slug}
                      delay={Math.min((index % 8) * 50, 260)}
                      className="h-full [&>article]:h-full"
                    >
                      {product.isBundle ? (
                        <BundleShopCard product={product} />
                      ) : (
                        <ProductCard product={product} />
                      )}
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <FaqSection />
      </main>

      <SiteFooter onSelectCategory={selectCategory} />

      {/* الطبقات العائمة */}
      <CartDrawer />
      <QuickView />
      <SizeGuideModal />
      <CheckoutModal />
      <MobileFilterDrawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        api={filterApi}
      />
      <ToastHost />
    </div>
  );
}
