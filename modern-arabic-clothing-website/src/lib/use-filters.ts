"use client";

import { useMemo, useState } from "react";
import type { CategoryId, Product } from "@/db/catalog";

export type SortId = "bestseller" | "newest" | "price-asc" | "price-desc";

export interface FilterState {
  category: CategoryId | "all";
  colors: string[];
  sizes: string[];
  maxPrice: number;
  sort: SortId;
  query: string;
}

export const PRICE_MAX = 1200;

export const DEFAULT_FILTERS: FilterState = {
  category: "all",
  colors: [],
  sizes: [],
  maxPrice: PRICE_MAX,
  sort: "bestseller",
  query: "",
};

const normalizeArabic = (value: string): string =>
  value
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();

const SIZE_ORDER = [
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "30",
  "32",
  "34",
  "36",
  "38",
  "مقاس موحد",
];

export function useProductFilters(products: Product[]) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const patch = (partial: Partial<FilterState>) =>
    setFilters((prev) => ({ ...prev, ...partial }));

  const toggleArrayValue = (key: "colors" | "sizes", value: string) =>
    setFilters((prev) => {
      const current = prev[key];
      return {
        ...prev,
        [key]: current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      };
    });

  const reset = () => setFilters(DEFAULT_FILTERS);

  const activeFilterCount =
    filters.colors.length +
    filters.sizes.length +
    (filters.maxPrice < PRICE_MAX ? 1 : 0);

  const filtered = useMemo(() => {
    const query = normalizeArabic(filters.query);

    const list = products.filter((product) => {
      if (filters.category !== "all" && product.category !== filters.category)
        return false;

      if (
        filters.colors.length > 0 &&
        !filters.colors.some((color) =>
          product.colors.some((pc) => pc.name === color),
        )
      )
        return false;

      if (
        filters.sizes.length > 0 &&
        !filters.sizes.some((size) => product.sizes.includes(size))
      )
        return false;

      if (product.price > filters.maxPrice) return false;

      if (query) {
        const haystack = normalizeArabic(
          `${product.name} ${product.description} ${product.fabric.join(" ")} ${product.category}`,
        );
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      switch (filters.sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return (
            Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) ||
            b.soldCount - a.soldCount
          );
        case "bestseller":
        default:
          return (
            Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)) ||
            b.soldCount - a.soldCount
          );
      }
    });
  }, [products, filters]);

  const facetScope = useMemo(
    () =>
      products.filter(
        (p) =>
          (filters.category === "all" || p.category === filters.category) &&
          p.price <= filters.maxPrice,
      ),
    [products, filters.category, filters.maxPrice],
  );

  const colorOptions = useMemo(() => {
    const map = new Map<string, string>();
    facetScope.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      }),
    );
    return [...map.entries()].map(([name, hex]) => ({ name, hex }));
  }, [facetScope]);

  const sizeOptions = useMemo(() => {
    const set = new Set<string>();
    facetScope.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return [...set].sort((a, b) => {
      const ia = SIZE_ORDER.indexOf(a);
      const ib = SIZE_ORDER.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [facetScope]);

  return {
    filters,
    patch,
    toggleArrayValue,
    reset,
    activeFilterCount,
    filtered,
    colorOptions,
    sizeOptions,
  };
}
