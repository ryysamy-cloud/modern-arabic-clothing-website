// أنواع مشتركة بين العميل والخادم للسلة والطلبات

export interface CartProductLine {
  kind: "product";
  key: string;
  productSlug: string;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
  qty: number;
}

export interface BundleLineItem {
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
}

export interface CartBundleLine {
  kind: "bundle";
  key: string;
  bundleSlug: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number | null;
  qty: number;
  items: BundleLineItem[];
}

export type CartLine = CartProductLine | CartBundleLine;

export interface CustomerInfo {
  name: string;
  phone: string;
  governorate: string;
  address: string;
  notes: string;
}

export interface OrderResult {
  orderNumber: string;
  customer: CustomerInfo;
  lines: CartLine[];
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
  persisted: boolean;
}

export interface CheckoutPayload {
  customer: CustomerInfo;
  lines: CartLine[];
}
