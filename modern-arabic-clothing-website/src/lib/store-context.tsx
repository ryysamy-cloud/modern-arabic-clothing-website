"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Governorate, Product } from "@/db/catalog";
import type {
  CartBundleLine,
  CartLine,
  CartProductLine,
  OrderResult,
} from "@/lib/types";
import { cartLineKey, countCartPieces } from "@/lib/utils";

export type BundleSelectionMap = Record<number, { color: string; size: string }>;

interface ToastState {
  id: number;
  message: string;
}

interface StoreContextValue {
  products: Product[];
  governorates: Governorate[];
  cart: CartLine[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickViewSlug: string | null;
  openQuickView: (slug: string) => void;
  closeQuickView: () => void;
  guideProduct: Product | null;
  openGuide: (product: Product) => void;
  closeGuide: () => void;
  checkoutOpen: boolean;
  checkoutMode: "cart" | "buynow";
  directLine: CartLine | null;
  openCheckout: (mode?: "cart" | "buynow", line?: CartLine | null) => void;
  closeCheckout: () => void;
  order: OrderResult | null;
  setOrder: (order: OrderResult | null) => void;
  addProductToCart: (
    product: Product,
    color: string,
    size: string,
    qty?: number,
  ) => void;
  addBundleToCart: (
    product: Product,
    selections: BundleSelectionMap,
    qty?: number,
  ) => void;
  buildBundleLine: (
    product: Product,
    selections: BundleSelectionMap,
    qty?: number,
  ) => CartBundleLine | null;
  updateQty: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  toast: ToastState | null;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = "fox-cart-v1";

function loadCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as CartLine[]) : [];
  } catch {
    return [];
  }
}

export function StoreProvider({
  products,
  governorates,
  children,
}: {
  products: Product[];
  governorates: Governorate[];
  children: ReactNode;
}) {
  // تبدأ السلة فارغة على الخادم وأول رسم للعميل ثم تُحمَل من التخزين المحلي
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setCart(loadCart());
  }, []);
  const [quickViewSlug, setQuickViewSlug] = useState<string | null>(null);
  const [guideProduct, setGuideProduct] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState<"cart" | "buynow">("cart");
  const [directLine, setDirectLine] = useState<CartLine | null>(null);
  const [order, setOrder] = useState<OrderResult | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* التخزين المحلي غير متاح */
    }
  }, [cart]);

  const overlayOpen =
    cartOpen || quickViewSlug !== null || checkoutOpen || guideProduct !== null;

  useEffect(() => {
    document.body.style.overflow = overlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (guideProduct) setGuideProduct(null);
      else if (checkoutOpen) setCheckoutOpen(false);
      else if (quickViewSlug) setQuickViewSlug(null);
      else if (cartOpen) setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guideProduct, checkoutOpen, quickViewSlug, cartOpen]);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  }, []);

  const addProductToCart = useCallback(
    (product: Product, color: string, size: string, qty = 1) => {
      const key = cartLineKey([product.slug, color, size]);
      const image =
        product.colors.find((c) => c.name === color)?.image ??
        product.images?.[0] ??
        product.colors[0]?.image ??
        "";

      setCart((prev) => {
        const existing = prev.find((line) => line.key === key);
        if (existing && existing.kind === "product") {
          return prev.map((line) =>
            line.key === key && line.kind === "product"
              ? { ...line, qty: Math.min(99, line.qty + qty) }
              : line,
          );
        }
        const line: CartProductLine = {
          kind: "product",
          key,
          productSlug: product.slug,
          name: product.name,
          image,
          color,
          size,
          price: product.price,
          qty,
        };
        return [...prev, line];
      });
      showToast(`تمت إضافة «${product.name}» إلى السلة`);
    },
    [showToast],
  );

  const buildBundleLine = useCallback(
    (
      product: Product,
      selections: BundleSelectionMap,
      qty = 1,
    ): CartBundleLine | null => {
      if (!product.bundleItems) return null;
      const items = product.bundleItems.map((item, index) => {
        const selection = selections[index] ?? {
          color: item.defaultColor,
          size: item.defaultSize,
        };
        return {
          name: item.name,
          image:
            item.colors.find((c) => c.name === selection.color)?.image ??
            item.image,
          color: selection.color,
          size: selection.size,
          price: 0,
        };
      });
      const key = cartLineKey([
        product.slug,
        ...items.flatMap((item) => [item.color, item.size]),
      ]);
      return {
        kind: "bundle",
        key,
        bundleSlug: product.slug,
        name: product.name,
        image: product.images?.[0] ?? "/images/bundle-flatlay.jpg",
        price: product.price,
        oldPrice: product.oldPrice ?? null,
        qty,
        items,
      };
    },
    [],
  );

  const addBundleToCart = useCallback(
    (product: Product, selections: BundleSelectionMap, qty = 1) => {
      const line = buildBundleLine(product, selections, qty);
      if (!line) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === line.key);
        if (existing && existing.kind === "bundle") {
          return prev.map((item) =>
            item.key === line.key && item.kind === "bundle"
              ? { ...item, qty: Math.min(99, item.qty + qty) }
              : item,
          );
        }
        return [...prev, line];
      });
      showToast(`تمت إضافة «${product.name}» إلى السلة`);
    },
    [buildBundleLine, showToast],
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev.flatMap((line) => {
        if (line.key !== key) return [line];
        const nextQty = line.qty + delta;
        if (nextQty <= 0) return [];
        return [{ ...line, qty: Math.min(99, nextQty) }];
      }),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setCart((prev) => prev.filter((line) => line.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const openQuickView = useCallback((slug: string) => setQuickViewSlug(slug), []);
  const closeQuickView = useCallback(() => setQuickViewSlug(null), []);
  const openGuide = useCallback((product: Product) => setGuideProduct(product), []);
  const closeGuide = useCallback(() => setGuideProduct(null), []);

  const openCheckout = useCallback(
    (mode: "cart" | "buynow" = "cart", line: CartLine | null = null) => {
      setCheckoutMode(mode);
      setDirectLine(mode === "buynow" ? line : null);
      setOrder(null);
      setCheckoutOpen(true);
    },
    [],
  );

  const closeCheckout = useCallback(() => {
    setCheckoutOpen(false);
    setOrder(null);
  }, []);

  const cartCount = useMemo(() => countCartPieces(cart), [cart]);

  const value: StoreContextValue = {
    products,
    governorates,
    cart,
    cartCount,
    cartOpen,
    setCartOpen,
    quickViewSlug,
    openQuickView,
    closeQuickView,
    guideProduct,
    openGuide,
    closeGuide,
    checkoutOpen,
    checkoutMode,
    directLine,
    openCheckout,
    closeCheckout,
    order,
    setOrder,
    addProductToCart,
    addBundleToCart,
    buildBundleLine,
    updateQty,
    removeLine,
    clearCart,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
