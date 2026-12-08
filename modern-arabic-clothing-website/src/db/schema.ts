import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  numeric,
} from "drizzle-orm/pg-core";

export type ColorOption = { name: string; hex: string; image: string };

export type SizeGuide = {
  title: string;
  columns: string[];
  rows: string[][];
};

export type BundleItemRef = {
  productSlug: string;
  name: string;
  image: string;
  colors: ColorOption[];
  sizes: string[];
  defaultColor: string;
  defaultSize: string;
};

export type OrderItemSnapshot = {
  key: string;
  kind: "product" | "bundle";
  name: string;
  image?: string;
  color?: string;
  size?: string;
  price: number;
  qty: number;
  items?: {
    name: string;
    image: string;
    color: string;
    size: string;
    price: number;
  }[];
};

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  price: integer("price").notNull(),
  oldPrice: integer("old_price"),
  description: text("description").notNull().default(""),
  fabric: jsonb("fabric").$type<string[]>().notNull().default([]),
  colors: jsonb("colors").$type<ColorOption[]>().notNull(),
  sizes: jsonb("sizes").$type<string[]>().notNull(),
  sizeGuide: jsonb("size_guide").$type<SizeGuide | null>(),
  images: jsonb("images").$type<string[]>().notNull().default([]),
  rating: numeric("rating", { precision: 2, scale: 1 }).notNull().default("4.8"),
  soldCount: integer("sold_count").notNull().default(0),
  bestseller: boolean("bestseller").notNull().default(false),
  isNew: boolean("is_new").notNull().default(false),
  isBundle: boolean("is_bundle").notNull().default(false),
  bundleItems: jsonb("bundle_items").$type<BundleItemRef[] | null>(),
  outOfStock: jsonb("out_of_stock").$type<string[]>().notNull().default([]),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const governorates = pgTable("governorates", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  shippingCost: integer("shipping_cost").notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  governorate: text("governorate").notNull(),
  address: text("address").notNull(),
  notes: text("notes"),
  subtotal: integer("subtotal").notNull(),
  shipping: integer("shipping").notNull(),
  total: integer("total").notNull(),
  paymentMethod: text("payment_method").notNull().default("cod"),
  items: jsonb("items").$type<OrderItemSnapshot[]>().notNull(),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
