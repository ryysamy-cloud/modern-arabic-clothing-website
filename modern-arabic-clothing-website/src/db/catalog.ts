// ─── Fox Wear · كتالوج المتجر (مصدر البيانات التجريبي) ───────────────────────
// هذا الملف مصدر الحقيقة للبيانات الابتدائية، ويُزرع في PostgreSQL عبر seed.ts

export type CategoryId =
  | "hoodies"
  | "tshirts"
  | "shirts"
  | "caps"
  | "pants"
  | "bundles";

export interface ColorOption {
  name: string;
  hex: string;
  image: string;
}

export interface SizeGuide {
  title: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface BundleItemRef {
  productSlug: string;
  name: string;
  image: string;
  colors: ColorOption[];
  sizes: string[];
  defaultColor: string;
  defaultSize: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  oldPrice?: number | null;
  description: string;
  fabric: string[];
  colors: ColorOption[];
  sizes: string[];
  images?: string[];
  sizeGuide?: SizeGuide | null;
  rating: number;
  soldCount: number;
  bestseller?: boolean;
  isNew?: boolean;
  isBundle?: boolean;
  bundleItems?: BundleItemRef[] | null;
  /** مفاتيح المقاسات غير المتوفرة بصيغة `اسم اللون|المقاس` */
  outOfStock?: string[];
}

export interface CategoryMeta {
  id: CategoryId | "all";
  name: string;
  tagline: string;
  image?: string;
}

const px = (id: number, w = 900): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const STORE = {
  name: "FOX",
  arabicName: "فوكس",
  tagline: "FOX WEAR · ملبس شبابي أصلي",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201001234567",
  phoneDisplay: "0100 123 4567",
  freeShippingThreshold: 1500,
  shippingFlatNote: "الشحن حسب المحافظة — والدفع عند الاستلام",
};

export const CATEGORIES: CategoryMeta[] = [
  { id: "all", name: "الكل", tagline: "كل تشكيلة فوكس" },
  {
    id: "hoodies",
    name: "هوديز",
    tagline: "هوديز ميلتون وتقيل",
    image: px(30257616, 700),
  },
  {
    id: "tshirts",
    name: "تيشرتات",
    tagline: "قطن 100% أوفر سايز",
    image: px(9558695, 700),
  },
  {
    id: "shirts",
    name: "قمصان",
    tagline: "أوكسفورد وكتان وكاجوال",
    image: px(31618286, 700),
  },
  {
    id: "caps",
    name: "كابات",
    tagline: "كابات مطرزة وقابلة للتعديل",
    image: px(16628549, 700),
  },
  {
    id: "pants",
    name: "بناطيل",
    tagline: "جوجر وجينز وكارجو",
    image: px(39457742, 700),
  },
  {
    id: "bundles",
    name: "باقات وعروض",
    tagline: "وفّر أكتر مع اللوك الكامل",
    image: "/images/bundle-flatlay.jpg",
  },
];

export interface Governorate {
  name: string;
  shippingCost: number;
}

export const GOVERNORATES: Governorate[] = [
  { name: "القاهرة", shippingCost: 40 },
  { name: "الجيزة", shippingCost: 40 },
  { name: "الإسكندرية", shippingCost: 45 },
  { name: "القليوبية", shippingCost: 45 },
  { name: "الدقهلية", shippingCost: 50 },
  { name: "الشرقية", shippingCost: 50 },
  { name: "المنوفية", shippingCost: 50 },
  { name: "الغربية", shippingCost: 50 },
  { name: "كفر الشيخ", shippingCost: 55 },
  { name: "البحيرة", shippingCost: 55 },
  { name: "دمياط", shippingCost: 55 },
  { name: "الإسماعيلية", shippingCost: 55 },
  { name: "بورسعيد", shippingCost: 60 },
  { name: "السويس", shippingCost: 60 },
  { name: "الفيوم", shippingCost: 60 },
  { name: "بني سويف", shippingCost: 60 },
  { name: "المنيا", shippingCost: 65 },
  { name: "أسيوط", shippingCost: 70 },
  { name: "سوهاج", shippingCost: 70 },
  { name: "قنا", shippingCost: 75 },
  { name: "الأقصر", shippingCost: 80 },
  { name: "أسوان", shippingCost: 85 },
  { name: "مطروح", shippingCost: 90 },
  { name: "البحر الأحمر", shippingCost: 90 },
  { name: "الوادي الجديد", shippingCost: 95 },
  { name: "شمال سيناء", shippingCost: 95 },
  { name: "جنوب سيناء", shippingCost: 95 },
];

// ─── أدلة المقاسات ──────────────────────────────────────────────────────────

const GUIDE_HOODIE: SizeGuide = {
  title: "دليل مقاسات الهودي (بالسنتيمتر)",
  columns: ["المقاس", "الطول", "عرض الصدر", "طول الكم"],
  note: "القياسات للقطعة وهي فردة على سطح مستوٍ، وقد يوجد فرق 1–2 سم في التصنيع.",
  rows: [
    ["S", "68", "52", "58"],
    ["M", "70", "56", "60"],
    ["L", "72", "60", "62"],
    ["XL", "74", "64", "64"],
    ["XXL", "76", "68", "66"],
  ],
};

const GUIDE_TSHIRT: SizeGuide = {
  title: "دليل مقاسات التيشرت (بالسنتيمتر)",
  columns: ["المقاس", "الطول", "عرض الصدر", "طول الكم"],
  note: "المقاس الأوفر سايز أكبر بحوالي 3–4 سم من المقاس العادي.",
  rows: [
    ["S", "68", "48", "20"],
    ["M", "70", "52", "21"],
    ["L", "72", "56", "22"],
    ["XL", "74", "60", "23"],
    ["XXL", "76", "64", "24"],
  ],
};

const GUIDE_SHIRT: SizeGuide = {
  title: "دليل مقاسات القميص (بالسنتيمتر)",
  columns: ["المقاس", "الطول", "عرض الصدر", "طول الكم"],
  rows: [
    ["M", "72", "54", "61"],
    ["L", "74", "58", "62"],
    ["XL", "76", "62", "63"],
    ["XXL", "78", "66", "64"],
  ],
};

const GUIDE_PANTS_KNIT: SizeGuide = {
  title: "دليل مقاسات البناطيل (بالسنتيمتر)",
  columns: ["المقاس", "الطول الكلي", "محيط الوسط المطاطي"],
  rows: [
    ["M", "96", "74"],
    ["L", "98", "78"],
    ["XL", "100", "82"],
    ["XXL", "102", "86"],
  ],
};

const GUIDE_JEANS: SizeGuide = {
  title: "دليل مقاسات الجينز (بالبوصة / سم)",
  columns: ["المقاس (بوصة)", "الطول الكلي (سم)", "محيط الوسط (سم)"],
  rows: [
    ["30", "100", "76"],
    ["32", "102", "81"],
    ["34", "104", "86"],
    ["36", "106", "91"],
    ["38", "108", "96"],
  ],
};

// ─── الألوان المشتركة للباقات ────────────────────────────────────────────────

const H1_COLORS: ColorOption[] = [
  { name: "أسود", hex: "#1c1c1e", image: px(18956666) },
  { name: "بيج", hex: "#c9b194", image: px(16982863) },
  { name: "أوف وايت", hex: "#efece4", image: px(30283437) },
];

const H2_COLORS: ColorOption[] = [
  { name: "أسود", hex: "#171717", image: px(30410057) },
  { name: "كحلي", hex: "#20294a", image: px(30257616) },
  { name: "بني", hex: "#6e4b36", image: px(16982868) },
];

const T1_COLORS: ColorOption[] = [
  { name: "أبيض", hex: "#f4f2ec", image: px(12025472) },
  { name: "أسود", hex: "#161616", image: px(9558567) },
  { name: "برتقالي Fox", hex: "#ff4a1c", image: px(8148577) },
];

const T2_COLORS: ColorOption[] = [
  { name: "أسود", hex: "#191919", image: px(8532616) },
  { name: "أبيض", hex: "#f2efe8", image: px(9558716) },
  { name: "كحلي", hex: "#22304a", image: px(9558695) },
];

const S1_COLORS: ColorOption[] = [
  { name: "أبيض", hex: "#f5f4f0", image: px(15870282) },
  { name: "أزرق سماوي", hex: "#a9c4d8", image: px(31618286) },
];

const C1_COLORS: ColorOption[] = [
  { name: "أسود", hex: "#171717", image: px(16628549) },
  { name: "بيج", hex: "#d3c1a5", image: px(29925645) },
  { name: "كحلي", hex: "#1f2a44", image: px(36048309) },
];

const C2_COLORS: ColorOption[] = [
  { name: "أسود", hex: "#151515", image: px(1480686) },
  { name: "كحلي", hex: "#243b5e", image: px(40972481) },
];

const P1_COLORS: ColorOption[] = [
  { name: "رمادي", hex: "#8b8e94", image: px(39457742) },
  { name: "أسود", hex: "#1b1b1d", image: px(28439284) },
  { name: "كحلي", hex: "#26334d", image: px(13433471) },
];

// ─── المنتجات ────────────────────────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  // ── هوديز ──
  {
    slug: "hoodie-fox-basic",
    name: "هودي FOX الأساسي — ميلتون تقيل",
    category: "hoodies",
    price: 649,
    oldPrice: 849,
    description:
      "هودي فوكس الأكثر طلباً، خامة ميلتون 320 جم براحة تدوم طوال اليوم، مع تطريز شعار FOX على الصدر وغطاء رأس مبطن وجيب كانجر.",
    fabric: ["ميلتون 320 جم", "80% قطن × 20% بوليستر", "تطريز FOX عالي الكثافة"],
    colors: H1_COLORS,
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_HOODIE,
    rating: 4.9,
    soldCount: 2340,
    bestseller: true,
    outOfStock: ["بيج|XXL", "أوف وايت|M", "أوف وايت|XXL"],
  },
  {
    slug: "hoodie-oversize-logo",
    name: "هودي أوفر سايز بشعار FOX الخلفي",
    category: "hoodies",
    price: 749,
    oldPrice: 949,
    description:
      "قصة أوفر سايز عصرية وكتف نازل، بطبعة FOX كبيرة على الظهر وخامة قطن 100% بوزن 400 جم لثقل وفخامة ملمس لا تتكرر.",
    fabric: ["قطن 100%", "وزن ثقيل 400 جم", "قصة Oversize"],
    colors: H2_COLORS,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_HOODIE,
    rating: 4.8,
    soldCount: 1850,
    isNew: true,
    outOfStock: ["بني|S", "كحلي|XXL"],
  },
  {
    slug: "hoodie-zip-fox",
    name: "هودي بسحاب FOX Zip-Up",
    category: "hoodies",
    price: 699,
    oldPrice: 820,
    description:
      "هودي بسحاب معدني كامل من الأسفل لأعلى الرقبة، عملي للخروج والجامعة، بخامة ميلتون مخلوطة تحافظ على شكلها بعد الغسيل.",
    fabric: ["ميلتون مخلوط", "سحاب YKK معدني", "جيبان جانبيان"],
    colors: [
      { name: "أسود", hex: "#222222", image: px(16982942) },
      { name: "بني فاتح", hex: "#b08968", image: px(16982842) },
      { name: "رمادي", hex: "#8d9096", image: px(30257616) },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_HOODIE,
    rating: 4.7,
    soldCount: 980,
    outOfStock: ["رمادي|XXL"],
  },
  {
    slug: "hoodie-graphic-street",
    name: "هودي بطبعة Fox Street الأمامية",
    category: "hoodies",
    price: 729,
    oldPrice: 899,
    description:
      "تصميم رسومي حصري لموسم الشتاء، طباعة DTF ثابتة لا تتشقق، مع أطراف مطاطية مضلعة وغطاء رأس واسع.",
    fabric: ["ميلتون 340 جم", "طباعة DTF ثابتة", "أضلاع ليكرا"],
    colors: [
      { name: "أسود", hex: "#1a1a1a", image: px(18956666) },
      { name: "رمادي", hex: "#7f838a", image: px(30257616) },
      { name: "أبيض", hex: "#efede6", image: px(30283437) },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_HOODIE,
    rating: 4.8,
    soldCount: 1320,
    bestseller: true,
    outOfStock: ["أبيض|M"],
  },

  // ── تيشرتات ──
  {
    slug: "tee-oversize-cotton",
    name: "تيشرت أوفر سايز قطن 100% — FOX",
    category: "tshirts",
    price: 329,
    oldPrice: 429,
    description:
      "التيشرت الأشهر في فوكس: قطن مصري ممشط 100% بوزن 240 جم، قصة أوفر سايز مرتاحة وياقة مضلعة لا تتمدد، متوفر بثلاث ألوان أساسية.",
    fabric: ["قطن مصري 100%", "240 جم ثقيل", "ياقة Rib مضلعة"],
    colors: T1_COLORS,
    sizes: ["S", "M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_TSHIRT,
    rating: 4.9,
    soldCount: 3120,
    bestseller: true,
    outOfStock: ["برتقالي Fox|XXL", "أسود|S"],
  },
  {
    slug: "tee-classic-logo",
    name: "تيشرت FOX Classic بشعار الصدر",
    category: "tshirts",
    price: 279,
    oldPrice: 350,
    description:
      "تيشرت يومي بقصة عادية وشعار FOX مطبوع على الصدر، خامة قطن ناعمة مثالية للصيف وتحت القمصان.",
    fabric: ["قطن 100%", "180 جم", "طباعة حريرية"],
    colors: T2_COLORS,
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_TSHIRT,
    rating: 4.8,
    soldCount: 2760,
    bestseller: true,
    outOfStock: ["كحلي|XXL"],
  },
  {
    slug: "tee-graphic-nation",
    name: "تيشرت جرافيك Fox Nation",
    category: "tshirts",
    price: 369,
    oldPrice: 459,
    description:
      "جرافيك أمامي كامل مستوحى من ثقافة الشارع، بألوان ثابتة وقصة واسعة تناسب اللوك الشبابي الجريء.",
    fabric: ["قطن 220 جم", "طباعة DTF", "قصة واسعة"],
    colors: [
      { name: "أسود", hex: "#171717", image: px(8532638) },
      { name: "أبيض", hex: "#f3f1ea", image: px(12025472) },
    ],
    sizes: ["S", "M", "L", "XL"],
    sizeGuide: GUIDE_TSHIRT,
    rating: 4.7,
    soldCount: 640,
    isNew: true,
    outOfStock: ["أسود|XL"],
  },
  {
    slug: "tee-polo-pique",
    name: "تيشرت بولو FOX بيكيه",
    category: "tshirts",
    price: 419,
    oldPrice: 499,
    description:
      "بولو بيكيه كلاسيكي بياقة وأزرار، بخامة مسامية أنيقة تناسب الخروجات والمناسبات الكاجوال.",
    fabric: ["قماش بيكيه قطني", "ياقة مقواة", "أزرار محفورة"],
    colors: [
      { name: "أبيض", hex: "#f4f2ec", image: px(9558716) },
      { name: "كحلي", hex: "#22304a", image: px(9558695) },
      { name: "أسود", hex: "#181818", image: px(8532616) },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_TSHIRT,
    rating: 4.6,
    soldCount: 540,
  },

  // ── قمصان ──
  {
    slug: "shirt-oxford-classic",
    name: "قميص أوكسفورد FOX الكلاسيك",
    category: "shirts",
    price: 529,
    oldPrice: 679,
    description:
      "قميص أوكسفورد قطني بنسيج متين ولمسة ناعمة، بقصة مريحة وأزرار لؤلؤية، مثالي للجامعة والشغل والخروج.",
    fabric: ["قطن أوكسفورد 100%", "أزرار لؤلؤية", "قصة Regular"],
    colors: S1_COLORS,
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_SHIRT,
    rating: 4.8,
    soldCount: 1430,
    bestseller: true,
    outOfStock: ["أزرق سماوي|XXL"],
  },
  {
    slug: "shirt-checkered-casual",
    name: "قميص كاروهات كاجوال",
    category: "shirts",
    price: 489,
    oldPrice: 599,
    description:
      "قميص كاروهات قطني بطبعة مربعات غنية، يُلبس مفتوحاً فوق تيشيرت أو مغلقاً بإطلالة كاجوال متكاملة.",
    fabric: ["قطن مخلوط", "نقشة كاروهات", "جيوب صدر"],
    colors: [
      { name: "أزرق كاروهات", hex: "#3d5a80", image: px(19852754) },
      { name: "أحمر كاروهات", hex: "#9e2b25", image: px(12839554) },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_SHIRT,
    rating: 4.7,
    soldCount: 870,
    outOfStock: ["أحمر كاروهات|XXL"],
  },
  {
    slug: "shirt-linen-summer",
    name: "قميص كتان صيفي بأكمام طويلة",
    category: "shirts",
    price: 579,
    oldPrice: null,
    description:
      "مزيج الكتان والقطن لتهوية مثالية في حر الصيف، بلون بيج هادئ وقصة مريحة مع إمكانية ثني الأكمام.",
    fabric: ["55% كتان × 45% قطن", "خامة مسامية", "أكمام قابلة للثني"],
    colors: [
      { name: "بيج", hex: "#d8c7a9", image: px(17960004) },
      { name: "أبيض", hex: "#f6f5f1", image: px(15870282) },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_SHIRT,
    rating: 4.8,
    soldCount: 320,
    isNew: true,
    outOfStock: ["بيج|XL"],
  },

  // ── كابات ──
  {
    slug: "cap-fox-embroidered",
    name: "كاب FOX بشعار مطرز — قطن",
    category: "caps",
    price: 229,
    oldPrice: 315,
    description:
      "كاب بيسبول بعمق مريح وحافة منحنية، شعار FOX مطرز بخيوط كثيفة، ومقاس خلفي قابل للتعديل يناسب الجميع.",
    fabric: ["قطن مغسول", "تطريز ثلاثي الأبعاد", "مقاس قابل للتعديل"],
    colors: C1_COLORS,
    sizes: ["مقاس موحد"],
    sizeGuide: null,
    rating: 4.9,
    soldCount: 4210,
    bestseller: true,
  },
  {
    slug: "cap-baseball-classic",
    name: "كاب بيسبول كلاسيك سادة",
    category: "caps",
    price: 189,
    oldPrice: 249,
    description:
      "كاب يومي خفيف بتصميم نظيف بدون طبعات، مناسب للرياضة والخروجات، مع قفل خلفي معدني للتعديل الدقيق.",
    fabric: ["قطن 100%", "قفل معدني", "حافة مقواة"],
    colors: C2_COLORS,
    sizes: ["مقاس موحد"],
    sizeGuide: null,
    rating: 4.6,
    soldCount: 1980,
  },
  {
    slug: "cap-trucker-fox",
    name: "كاب تروكر Fox Street بشبكة",
    category: "caps",
    price: 219,
    oldPrice: 279,
    description:
      "كاب تروكر بواجهة قطنية وإيصال خلفي شبكي للتهوية، بطبعة Fox Street الجريئة ولمسة ستريت أصيلة.",
    fabric: ["واجهة قطن × خلفية شبك", "إسفنج مريح", "كبسولة تعديل"],
    colors: [
      { name: "أسود", hex: "#1a1a1a", image: px(31970130) },
      { name: "بيج", hex: "#cfbd9e", image: px(29925645) },
    ],
    sizes: ["مقاس موحد"],
    sizeGuide: null,
    rating: 4.7,
    soldCount: 410,
    isNew: true,
  },

  // ── بناطيل ──
  {
    slug: "pants-jogger-milton",
    name: "بنطال جوجر ميلتون FOX",
    category: "pants",
    price: 529,
    oldPrice: 669,
    description:
      "جوجر بخامة الميلتون التقيلة نفسها المستخدمة في هوديز فوكس، بخصر مطاطي ورباط وجيوب عميقة وأساور كاحل مطاطية.",
    fabric: ["ميلتون 320 جم", "خصر مطاطي + رباط", "جيوب بسحاب"],
    colors: P1_COLORS,
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_PANTS_KNIT,
    rating: 4.8,
    soldCount: 2890,
    bestseller: true,
    outOfStock: ["كحلي|XXL", "رمادي|M"],
  },
  {
    slug: "pants-jeans-straight",
    name: "بنطال جينز بقصة مستقيمة",
    category: "pants",
    price: 629,
    oldPrice: 799,
    description:
      "جينز دينيم متين بقصة مستقيمة تناسب كل الأجسام، لون غسيل طبيعي وأزرار وسحاب يتحمل الاستخدام اليومي.",
    fabric: ["دينيم 12 أونصة", "قصة Straight Fit", "5 جيوب"],
    colors: [
      { name: "أزرق فاتح", hex: "#7d9cc4", image: px(30710032) },
      { name: "أزرق غامق", hex: "#2f4a6b", image: px(17139455) },
    ],
    sizes: ["30", "32", "34", "36", "38"],
    sizeGuide: GUIDE_JEANS,
    rating: 4.7,
    soldCount: 1670,
    outOfStock: ["أزرق غامق|38"],
  },
  {
    slug: "pants-cargo-pockets",
    name: "بنطال كارجو بجيوب جانبية",
    category: "pants",
    price: 589,
    oldPrice: 720,
    description:
      "كارجو عملي بجيوب جانبية كبيرة وقصة مريحة من القطن المعالج، اختيار مثالي للوسترات واللوكات الشبابية.",
    fabric: ["قطن تويل متين", "6 جيوب", "أطراف قابلة للتضييق"],
    colors: [
      { name: "زيتي", hex: "#555b3e", image: px(14070567) },
      { name: "بيج", hex: "#c7b291", image: px(12645601) },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeGuide: GUIDE_PANTS_KNIT,
    rating: 4.8,
    soldCount: 720,
    isNew: true,
    outOfStock: ["زيتي|XXL"],
  },

  // ── باقات ──
  {
    slug: "bundle-full-look",
    name: "باقة اللوك الكامل — هودي + تيشيرت + كاب",
    category: "bundles",
    price: 999,
    oldPrice: 1207,
    description:
      "لوك فوكس كامل باختيارك: هودي FOX الأساسي + تيشيرت أوفر سايز + كاب مطرز. اختر لون ومقاس كل قطعة من الأسفل ووفر 208 جنيه.",
    fabric: ["وفّر 208 جنيه", "خامات أصلية", "شحن مجاني للباقة"],
    colors: [],
    sizes: [],
    images: ["/images/bundle-flatlay.jpg", px(30410057), px(16628549)],
    rating: 4.9,
    soldCount: 1240,
    bestseller: true,
    isBundle: true,
    bundleItems: [
      {
        productSlug: "hoodie-fox-basic",
        name: "هودي FOX الأساسي",
        image: H1_COLORS[0].image,
        colors: H1_COLORS,
        sizes: ["M", "L", "XL", "XXL"],
        defaultColor: "أسود",
        defaultSize: "L",
      },
      {
        productSlug: "tee-oversize-cotton",
        name: "تيشرت أوفر سايز",
        image: T1_COLORS[0].image,
        colors: T1_COLORS,
        sizes: ["S", "M", "L", "XL", "XXL"],
        defaultColor: "أبيض",
        defaultSize: "L",
      },
      {
        productSlug: "cap-fox-embroidered",
        name: "كاب FOX مطرز",
        image: C1_COLORS[0].image,
        colors: C1_COLORS,
        sizes: ["مقاس موحد"],
        defaultColor: "أسود",
        defaultSize: "مقاس موحد",
      },
    ],
  },
  {
    slug: "bundle-summer-vibes",
    name: "باقة الصيف — تيشيرت + قميص + كاب",
    category: "bundles",
    price: 849,
    oldPrice: 997,
    description:
      "إطلالة صيفية متكاملة: تيشيرت FOX Classic + قميص أوكسفورد + كاب بيسبول. كل قطعة بلونك ومقاسك، والسعر خاص بالباقة.",
    fabric: ["وفّر 148 جنيه", "مناسبة للصيف", "اختيارات كاملة للألوان"],
    colors: [],
    sizes: [],
    images: [px(15870282), px(8532616), px(1480686)],
    rating: 4.7,
    soldCount: 860,
    isBundle: true,
    bundleItems: [
      {
        productSlug: "tee-classic-logo",
        name: "تيشرت FOX Classic",
        image: T2_COLORS[0].image,
        colors: T2_COLORS,
        sizes: ["M", "L", "XL", "XXL"],
        defaultColor: "أسود",
        defaultSize: "L",
      },
      {
        productSlug: "shirt-oxford-classic",
        name: "قميص أوكسفورد",
        image: S1_COLORS[0].image,
        colors: S1_COLORS,
        sizes: ["M", "L", "XL", "XXL"],
        defaultColor: "أبيض",
        defaultSize: "L",
      },
      {
        productSlug: "cap-baseball-classic",
        name: "كاب بيسبول",
        image: C2_COLORS[0].image,
        colors: C2_COLORS,
        sizes: ["مقاس موحد"],
        defaultColor: "أسود",
        defaultSize: "مقاس موحد",
      },
    ],
  },
  {
    slug: "bundle-winter-heavy",
    name: "باقة الشتاء التقيل — هودي أوفر سايز + جوجر",
    category: "bundles",
    price: 1099,
    oldPrice: 1278,
    description:
      "طقم الشتاء الكامل: هودي أوفر سايز بشعار FOX الخلفي + بنطال جوجر ميلتون بنفس الخامة التقيلة. اختر لون ومقاس القطعتين ووفر 179 جنيه.",
    fabric: ["وفّر 179 جنيه", "خامة ميلتون موحدة", "أعلى تقييم للشتاء"],
    colors: [],
    sizes: [],
    images: ["/images/hero-fox.jpg", px(30410057), px(39457742)],
    rating: 4.9,
    soldCount: 1050,
    bestseller: true,
    isBundle: true,
    bundleItems: [
      {
        productSlug: "hoodie-oversize-logo",
        name: "هودي أوفر سايز FOX",
        image: H2_COLORS[0].image,
        colors: H2_COLORS,
        sizes: ["S", "M", "L", "XL", "XXL"],
        defaultColor: "أسود",
        defaultSize: "L",
      },
      {
        productSlug: "pants-jogger-milton",
        name: "بنطال جوجر ميلتون",
        image: P1_COLORS[0].image,
        colors: P1_COLORS,
        sizes: ["M", "L", "XL", "XXL"],
        defaultColor: "رمادي",
        defaultSize: "L",
      },
    ],
  },
];

// ─── دوال مساعدة للكتالوج ────────────────────────────────────────────────────

export const findProduct = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const isVariantOutOfStock = (
  product: Product,
  color: string,
  size: string,
): boolean =>
  Array.isArray(product.outOfStock) &&
  product.outOfStock.includes(`${color}|${size}`);

export const discountPercent = (p: Product): number | null => {
  if (!p.oldPrice || p.oldPrice <= p.price) return null;
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
};

export const formatEGP = (value: number): string =>
  `${value.toLocaleString("ar-EG", { maximumFractionDigits: 0 })} ج.م`;
