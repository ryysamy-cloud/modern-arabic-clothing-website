"use client";

import { useState } from "react";
import { STORE } from "@/db/catalog";
import type { CategoryId, Product } from "@/db/catalog";
import { useStore } from "@/lib/store-context";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import {
  CheckIcon,
  ChevronDownIcon,
  FacebookIcon,
  FoxMark,
  InstagramIcon,
  RefreshIcon,
  ShieldIcon,
  SparklesIcon,
  TikTokIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/icons";

// ─── شريط المميزات ───────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: TruckIcon,
    title: "شحن لكل المحافظات",
    sub: "توصيل 2–5 أيام لباب البيت",
  },
  {
    icon: ShieldIcon,
    title: "الدفع عند الاستلام",
    sub: "ادفع كاش بعد ما تستلم",
  },
  {
    icon: RefreshIcon,
    title: "استبدال خلال 14 يوم",
    sub: "لو المقاس مش مظبوط نبدله",
  },
  {
    icon: SparklesIcon,
    title: "خامات أصلية",
    sub: "قطن 100% وميلتون 320–400 جم",
  },
];

export function FeaturesStrip() {
  return (
    <section className="container-x" aria-label="مميزات المتجر">
      <div className="grid grid-cols-2 gap-3 py-8 sm:gap-4 sm:py-10 lg:grid-cols-4">
        {FEATURES.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 70}>
            <div className="flex h-full items-center gap-3 rounded-3xl border border-line bg-white p-3.5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:gap-3.5 sm:p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-fox-soft text-fox-deep sm:h-13 sm:w-13">
                <feature.icon className="h-5.5 w-5.5 sm:h-6 sm:w-6" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[12px] font-black leading-5 text-ink sm:text-[15px]">
                  {feature.title}
                </h3>
                <p className="mt-0.5 text-[10px] font-bold leading-4 text-ink-soft sm:text-[12px] sm:leading-5">
                  {feature.sub}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ─── الأكثر مبيعاً ───────────────────────────────────────────────────────────

export function BestSellers({ onSeeAll }: { onSeeAll: () => void }) {
  const { products } = useStore();
  const bestSellers = products
    .filter((p) => p.bestseller && !p.isBundle)
    .slice(0, 8);

  if (bestSellers.length === 0) return null;

  return (
    <section
      id="bestsellers"
      className="scroll-mt-32 border-y border-line/70 bg-cream/60 py-14 sm:py-16"
      aria-label="الأكثر مبيعاً"
    >
      <div className="container-x">
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-black tracking-[0.22em] text-fox">
              <SparklesIcon className="h-4 w-4" />
              BEST SELLERS
            </span>
            <h2 className="mt-2 text-2xl font-black text-ink sm:text-4xl">
              الأكثر مبيعاً في FOX
            </h2>
            <p className="mt-2 max-w-lg text-[13px] font-semibold leading-7 text-ink-soft">
              القطع اللي خطفت قلب عملائنا — تقييمات 4.8/5 وآلاف الطلبات
              المكتملة. اطلبها قبل ما تخلص المقاسات.
            </p>
          </div>
          <button
            type="button"
            onClick={onSeeAll}
            className="tap-none inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-[13px] font-black text-paper shadow-card transition-all hover:bg-fox active:scale-95"
          >
            شوف كل المنتجات
          </button>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((product, index) => (
            <Reveal
              key={product.slug}
              delay={(index % 4) * 70}
              className="h-full [&>article]:h-full"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── الأسئلة الشائعة ─────────────────────────────────────────────────────────

const FAQS = [
  {
    q: "إزاي أختار المقاس الصح؟",
    a: "كل منتج عليه زر «دليل المقاسات» بيفتح جدول بالطول والعرض بالسنتيمتر. قارن القياسات بقطعة مشابهة عندك ومبسوطة من مقاسها. لو لسه محتار، اختار المقاس الأكبر — وفريق FOX هيأكد معاك المقاس في مكالمة تأكيد الطلب.",
  },
  {
    q: "إزاي أطلب من غير تسجيل حساب؟",
    a: "ضيف المنتجات للسلة، دوس «إتمام الطلب»، واكتب الاسم ورقم الموبايل والمحافظة والعنوان بس. الطلب بيتسجل برقم مرجعي وتقدر تأكده بضغطة على زر واتساب برسالة جاهزة بكل تفاصيلك.",
  },
  {
    q: "ما هي طرق الدفع المتاحة؟",
    a: "الدفع الأساسي هو النقدي عند الاستلام (COD) — بتدفع للمندوب بعد ما تستلم وتراجع طلبك. الباقات والطلبات فوق 1,500 جنيه ليها شحن مجاني.",
  },
  {
    q: "كام يوم ويوصل الطلب ومصاريف الشحن كام؟",
    a: "القاهرة والجيزة خلال 1–3 أيام (شحن 40 ج.م)، وباقي المحافظات من 2–5 أيام بمصاريف 45–95 ج.م حسب المحافظة — والموقع بيحسبها تلقائياً لما تختار محافظتك.",
  },
  {
    q: "هل ممكن أستبدل أو أرجع المنتج؟",
    a: "أيوه، عندك 14 يوم من الاستلام. المنتج يكون بحالته الأصلية بدون استخدام وبكل التكتس. تواصل معانا على واتساب وهنرتبلك الاستبدال أو الاسترجاع.",
  },
  {
    q: "هل الخامات أصلية فعلاً؟",
    a: "كل منتجات FOX من خامات مختارة: تيشيرتات قطن مصري 100% بأوزان 180–240 جم، وهوديز وبناطيل ميلتون 320–400 جم مع تطريز وطباعة ثابتة. لو الخامة مش زي المعلن عنها، ترجعها واسترد فلوسك.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="container-x scroll-mt-32 py-14 sm:py-20" aria-label="الأسئلة الشائعة">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-8 text-center sm:mb-10">
          <span className="text-xs font-black tracking-[0.22em] text-fox">
            HELP &amp; FAQ
          </span>
          <h2 className="mt-2 text-2xl font-black text-ink sm:text-4xl">
            أسئلة بتسألها كتير
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[13px] font-semibold leading-7 text-ink-soft">
            كل اللي محتاج تعرفه عن المقاسات والشحن والدفع والاسترجاع — ولو
            سؤالك مش موجود، ابعتلنا على واتساب في أي وقت.
          </p>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={faq.q} delay={index * 50}>
                <div
                  className={cn(
                    "overflow-hidden rounded-3xl border bg-white transition-all duration-300",
                    open ? "border-ink/20 shadow-soft" : "border-line shadow-card",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    className="tap-none flex w-full items-center justify-between gap-4 p-4 text-right sm:p-5"
                  >
                    <span className="flex items-center gap-3 text-[14px] font-black leading-7 text-ink sm:text-base">
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-black transition-colors",
                          open ? "bg-fox text-white" : "bg-paper text-fox-deep",
                        )}
                      >
                        {index + 1}
                      </span>
                      {faq.q}
                    </span>
                    <ChevronDownIcon
                      className={cn(
                        "h-5 w-5 shrink-0 text-ink-soft transition-transform duration-300",
                        open && "rotate-180 text-fox",
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pr-[4.25rem] text-[12.5px] font-semibold leading-8 text-ink-soft sm:text-sm">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── الفوتر ─────────────────────────────────────────────────────────────────

export function SiteFooter({
  onSelectCategory,
}: {
  onSelectCategory: (id: CategoryId | "all") => void;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-fox/15 blur-[100px]"
      />
      <div className="container-x relative grid gap-10 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        {/* البراند */}
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <FoxMark className="h-12 w-12" />
            <span className="font-logo text-5xl tracking-[0.05em]">FOX</span>
          </a>
          <p className="mt-4 max-w-sm text-[13px] font-medium leading-8 text-paper/65">
            متجر ملابس شبابي مصري بستايل ستريت عصري — هوديز وتيشيرتات وقمصان
            وكابات وبناطيل بخامات أصلية وأسعار واضحة. البس اللي يعبّر عنك…
            وستايلك مع FOX ملهوش حل.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {[
              { icon: InstagramIcon, label: "انستجرام", href: "https://www.instagram.com/" },
              { icon: FacebookIcon, label: "فيسبوك", href: "https://www.facebook.com/" },
              { icon: TikTokIcon, label: "تيك توك", href: "https://www.tiktok.com/" },
              {
                icon: WhatsAppIcon,
                label: "واتساب",
                href: `https://wa.me/${STORE.whatsappNumber}`,
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="tap-none grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-paper transition-all hover:-translate-y-1 hover:border-fox hover:bg-fox"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* الأقسام */}
        <nav aria-label="روابط الأقسام">
          <h3 className="mb-4 text-base font-black">تسوّق حسب القسم</h3>
          <ul className="space-y-2.5">
            {(
              [
                ["all", "كل المنتجات"],
                ["hoodies", "هوديز"],
                ["tshirts", "تيشرتات"],
                ["shirts", "قمصان"],
                ["caps", "كابات"],
                ["pants", "بناطيل"],
                ["bundles", "باقات وعروض"],
              ] as [CategoryId | "all", string][]
            ).map(([id, label]) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(id)}
                  className="tap-none group inline-flex items-center gap-2 text-[13px] font-bold text-paper/65 transition-colors hover:text-fox"
                >
                  <span className="h-1 w-1 rounded-full bg-fox/60 transition-all group-hover:w-4 group-hover:bg-fox" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* خدمة العملاء */}
        <nav aria-label="خدمة العملاء">
          <h3 className="mb-4 text-base font-black">خدمة العملاء</h3>
          <ul className="space-y-2.5 text-[13px] font-bold text-paper/65">
            <li>
              <a href="#faq" className="transition-colors hover:text-fox">
                الأسئلة الشائعة
              </a>
            </li>
            <li>
              <a href="#faq" className="transition-colors hover:text-fox">
                الشحن والتوصيل
              </a>
            </li>
            <li>
              <a href="#faq" className="transition-colors hover:text-fox">
                سياسة الاستبدال والاسترجاع
              </a>
            </li>
            <li>
              <a href="#bestsellers" className="transition-colors hover:text-fox">
                الأكثر مبيعاً
              </a>
            </li>
            <li>
              <a href="#bundles" className="transition-colors hover:text-fox">
                باقات التوفير
              </a>
            </li>
          </ul>
        </nav>

        {/* تواصل معنا */}
        <div>
          <h3 className="mb-4 text-base font-black">تواصل معنا</h3>
          <ul className="space-y-3 text-[13px] font-bold text-paper/65">
            <li className="flex items-center gap-2.5">
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-whatsapp" />
              <a
                href={`https://wa.me/${STORE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="transition-colors hover:text-fox"
              >
                +20 {STORE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <TruckIcon className="h-5 w-5 shrink-0 text-fox" />
              القاهرة — مدينة نصر، ش الملك فؤاد
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldIcon className="h-5 w-5 shrink-0 text-fox" />
              الدفع عند الاستلام متاح لكل المحافظات
            </li>
          </ul>
          <a
            href={`https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(
              "مرحباً FOX 👋 عايز أستفسر عن المنتجات والطلبات",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-none mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-black text-white shadow-[0_14px_30px_-10px_rgba(34,193,94,0.7)] transition-all hover:-translate-y-0.5 hover:brightness-105"
          >
            <WhatsAppIcon className="h-5 w-5" />
            راسلنا على واتساب
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-right">
          <p className="text-[11px] font-bold text-paper/50">
            © {year} FOX Wear — جميع الحقوق محفوظة · صُنع بفخر في مصر 🇪🇬
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-black text-paper/75">
            <CheckIcon className="h-4 w-4 text-whatsapp" />
            الدفع عند الاستلام · شحن لكل المحافظات
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── التوست ──────────────────────────────────────────────────────────────────

export function ToastHost() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[100] flex justify-center px-4">
      <div
        key={toast.id}
        className="anim-toast pointer-events-auto flex max-w-full items-center gap-2.5 rounded-full bg-ink py-3 pr-4 pl-5 text-[13px] font-extrabold text-paper shadow-soft"
        role="status"
      >
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
          <CheckIcon className="h-4 w-4" />
        </span>
        <span className="truncate">{toast.message}</span>
      </div>
    </div>
  );
}
