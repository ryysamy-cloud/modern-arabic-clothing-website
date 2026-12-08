import { CATEGORIES } from "@/db/catalog";
import type { CategoryId } from "@/db/catalog";
import { Reveal } from "@/components/Reveal";
import { ArrowLeftIcon } from "@/components/icons";

interface CategoriesProps {
  active: CategoryId | "all";
  onSelect: (id: CategoryId | "all") => void;
  counts: Record<string, number>;
}

export function Categories({ active, onSelect, counts }: CategoriesProps) {
  return (
    <section className="container-x py-10 sm:py-14" aria-label="أقسام المتجر">
      <Reveal className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black tracking-[0.25em] text-fox">
            SHOP BY CATEGORY
          </p>
          <h2 className="mt-1.5 text-2xl font-black text-ink sm:text-4xl">
            تسوّق حسب القسم
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onSelect("all")}
          className="tap-none group hidden shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-extrabold text-ink transition-all hover:border-ink hover:bg-ink hover:text-paper sm:inline-flex"
        >
          كل المنتجات
          <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        </button>
      </Reveal>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-7">
        {CATEGORIES.map((cat, index) => {
          const isActive = active === cat.id;
          const count = counts[cat.id] ?? 0;
          return (
            <Reveal
              key={cat.id}
              delay={index * 60}
              className="w-[44%] min-w-[168px] shrink-0 snap-start sm:w-auto sm:min-w-0"
            >
              <button
                type="button"
                onClick={() => onSelect(cat.id)}
                aria-pressed={isActive}
                className={`tap-none group relative block aspect-[3/4] w-full overflow-hidden rounded-3xl text-right shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft ${
                  isActive ? "ring-4 ring-fox/70 ring-offset-2 ring-offset-paper" : ""
                }`}
              >
                <img
                  src={cat.image ?? "/images/hero-fox.jpg"}
                  alt={`قسم ${cat.name} في متجر FOX`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                {cat.id === "bundles" && (
                  <span className="absolute top-3 right-3 rounded-full bg-fox px-2.5 py-1 text-[10px] font-black text-white shadow">
                    وفّر أكتر
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                  <h3 className="text-lg font-black leading-7 text-white sm:text-xl">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-white/80">
                    {cat.tagline}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-extrabold text-white backdrop-blur-sm">
                    {cat.id === "all" ? `${count} منتج` : `${count} قطعة`}
                    <ArrowLeftIcon className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
