"use client";

import { useState } from "react";
import type { Product } from "@/db/catalog";
import { discountPercent, formatEGP } from "@/db/catalog";
import { useStore } from "@/lib/store-context";
import type { BundleSelectionMap } from "@/lib/store-context";
import { BundleSelectors, defaultBundleSelections } from "@/components/BundleConfigurator";
import { Reveal } from "@/components/Reveal";
import { BagIcon, BoltIcon, SparklesIcon } from "@/components/icons";

export function BundleSection({ bundles }: { bundles: Product[] }) {
  if (bundles.length === 0) return null;

  return (
    <section
      id="bundles"
      className="relative scroll-mt-32 overflow-hidden bg-ink py-14 text-paper sm:py-20"
      aria-label="باقات التوفير"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-fox/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-fox/10 blur-[100px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-4 select-none font-logo text-[11rem] leading-none text-white/[0.04]"
      >
        FOX
      </span>

      <div className="container-x relative">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-fox/40 bg-fox/10 px-4 py-2 text-[11px] font-black tracking-[0.18em] text-fox sm:text-xs">
            <SparklesIcon className="h-4 w-4" />
            BUNDLES &amp; DEALS
          </span>
          <h2 className="mt-4 text-3xl font-black leading-[1.25] sm:text-5xl">
            باقات التوفير <span className="text-fox">نسّق طقمك</span> بنفسك
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[13px] font-medium leading-8 text-paper/65 sm:text-[15px]">
            هودي + تيشيرت + كاب… أو طقم شتوي كامل، بسعر خاص. اختَر لون ومقاس
            كل قطعة داخل الباقة بضغطة واحدة — واطلبها كلها في خطوة.
          </p>
        </Reveal>

        <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
          {bundles.map((bundle, index) => (
            <Reveal key={bundle.slug} delay={index * 110}>
              <BundleCard product={bundle} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BundleCard({ product }: { product: Product }) {
  const { addBundleToCart, buildBundleLine, openCheckout } = useStore();
  const [selections, setSelections] = useState<BundleSelectionMap>(() =>
    defaultBundleSelections(product),
  );
  const discount = discountPercent(product);
  const saved = product.oldPrice ? product.oldPrice - product.price : 0;

  return (
    <article className="flex flex-col overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#221f17] shadow-soft transition-colors duration-300 hover:border-fox/45">
      <div className="relative h-44 shrink-0 overflow-hidden sm:h-48">
        <img
          src={product.images?.[0] ?? "/images/bundle-flatlay.jpg"}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#221f17] via-transparent to-transparent" />
        <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-fox px-3 py-1.5 text-[11px] font-black text-white shadow-lg">
          <SparklesIcon className="h-4 w-4" />
          وفّر {formatEGP(saved)}
        </span>
        {discount && (
          <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-ink shadow-lg">
            خصم {discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <h3 className="text-[17px] font-black leading-8 text-paper sm:text-lg">
          {product.name}
        </h3>
        <p className="-mt-1 line-clamp-2 text-[12px] font-medium leading-7 text-paper/60">
          {product.description}
        </p>

        <BundleSelectors
          product={product}
          value={selections}
          onChange={setSelections}
        />

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div>
            <p className="text-[26px] font-black leading-8 text-fox">
              {formatEGP(product.price)}
            </p>
            {product.oldPrice && (
              <p className="text-xs font-bold text-paper/45 line-through">
                {formatEGP(product.oldPrice)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => addBundleToCart(product, selections)}
            className="tap-none inline-flex h-12 items-center gap-2 rounded-full border-2 border-white/25 px-5 text-[13px] font-black text-paper transition-all hover:border-white hover:bg-white hover:text-ink active:scale-95"
          >
            <BagIcon className="h-4.5 w-4.5" />
            أضف الباقة
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            const line = buildBundleLine(product, selections, 1);
            if (line) openCheckout("buynow", line);
          }}
          className="tap-none inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-fox py-3.5 text-sm font-black text-white shadow-[0_16px_36px_-12px_rgba(255,74,28,0.85)] transition-all hover:-translate-y-0.5 hover:bg-fox-deep active:translate-y-0 active:scale-[0.99]"
        >
          <BoltIcon className="h-5 w-5" />
          اطلب الباقة الآن مباشرة
        </button>
      </div>
    </article>
  );
}
