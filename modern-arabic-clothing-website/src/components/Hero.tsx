import { PRODUCTS } from "@/db/catalog";
import { Reveal } from "@/components/Reveal";
import { ArrowLeftIcon, FoxMark, StarIcon } from "@/components/icons";

const heroProductImage = PRODUCTS[0]?.colors[0]?.image ?? "";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* زخارف الخلفية */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-fox/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-ink/5 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="text-stroke-ink pointer-events-none absolute -bottom-6 left-0 select-none font-logo text-[22vw] leading-none opacity-[0.05] lg:text-[15rem]"
      >
        FOX
      </span>

      <div className="container-x relative grid items-center gap-10 py-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
        {/* النص */}
        <div className="text-center lg:text-right">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[11px] font-extrabold text-ink shadow-card sm:text-xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fox opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-fox" />
              </span>
              تشكيلة خريف &amp; شتاء 2026 وصلت الآن
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-5 text-[2.65rem] font-black leading-[1.18] tracking-tight text-ink sm:text-6xl lg:mt-6 lg:text-[4.4rem] lg:leading-[1.12]">
              ستايلك الشبابي
              <br />
              <span className="relative inline-block text-fox">
                ملهوش حل
                <svg
                  className="absolute -bottom-2 right-0 w-full text-fox/40 sm:-bottom-3"
                  viewBox="0 0 220 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10C60 3 160 3 217 8"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              مع <span className="font-logo tracking-[0.04em] text-ink">FOX</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-6 max-w-xl text-[15px] font-medium leading-8 text-ink-soft lg:mx-0 lg:text-base lg:leading-9">
              هوديز ميلتون تقيل، تيشيرتات قطن 100%، قمصان وكابات بتصميمات
              حصرية — اختَر اللون والمقاس بضغطة واحدة، ووصّل لحد باب البيت
              وادفع <span className="font-extrabold text-ink">عند الاستلام</span>.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <a
                href="#shop"
                className="tap-none group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-fox px-8 text-base font-black text-white shadow-[0_16px_36px_-10px_rgba(255,74,28,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-fox-deep hover:shadow-[0_20px_44px_-10px_rgba(255,74,28,0.7)] active:translate-y-0 active:scale-[0.98]"
              >
                تسوّق الآن
                <ArrowLeftIcon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1.5" />
              </a>
              <a
                href="#bundles"
                className="tap-none inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink bg-transparent px-8 text-base font-black text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-paper active:scale-[0.98]"
              >
                شوف باقات التوفير
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="flex text-fox">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  ))}
                </div>
                <span className="text-sm font-black text-ink">4.9</span>
                <span className="text-xs font-semibold text-ink-soft">
                  (+3,800 تقييم)
                </span>
              </div>
              <span className="hidden h-8 w-px bg-line sm:block" />
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 space-x-reverse">
                  {[
                    { initial: "م", bg: "bg-fox" },
                    { initial: "ع", bg: "bg-ink" },
                    { initial: "س", bg: "bg-[#3d5a80]" },
                  ].map((avatar) => (
                    <span
                      key={avatar.initial}
                      className={`grid h-9 w-9 place-items-center rounded-full border-2 border-paper text-xs font-black text-white ${avatar.bg}`}
                    >
                      {avatar.initial}
                    </span>
                  ))}
                </div>
                <p className="text-xs font-bold leading-5 text-ink-soft">
                  أكثر من
                  <span className="mx-1 font-black text-ink">12,000</span>
                  عميل وثق في فوكس
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* الصورة */}
        <Reveal delay={200} className="relative">
          <div className="relative mx-auto w-full max-w-[430px] lg:max-w-[480px]">
            <div
              aria-hidden="true"
              className="absolute -top-7 -left-6 -z-10 h-32 w-32 rotate-12 rounded-[2.2rem] bg-fox sm:h-44 sm:w-44 sm:rounded-[3rem]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-5 -z-10 h-28 w-28 rounded-full bg-ink sm:h-40 sm:w-40"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] border-[6px] border-white bg-sand shadow-soft sm:rounded-[2.8rem]">
              <img
                src="/images/hero-fox.jpg"
                alt="شاب يرتدي هودي FOX الأساسي في جلسة تصوير التشكيلة الجديدة"
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/35 to-transparent" />
            </div>

            {/* شارة دائرية دوّارة */}
            <div className="absolute -bottom-7 right-4 grid h-24 w-24 place-items-center rounded-full bg-ink text-paper shadow-soft sm:right-8 sm:h-28 sm:w-28">
              <svg
                viewBox="0 0 100 100"
                className="animate-spin-slow absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="foxCirclePath"
                    d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0"
                  />
                </defs>
                <text className="fill-paper text-[8px] font-extrabold tracking-[2.6px]">
                  <textPath href="#foxCirclePath">
                    FOX WEAR • NEW DROP • FOX WEAR •
                  </textPath>
                </text>
              </svg>
              <FoxMark className="h-9 w-9" />
            </div>

            {/* كارت منتج عائم */}
            <div className="animate-float absolute -top-4 -right-2 flex items-center gap-2.5 rounded-2xl bg-white/95 p-2.5 shadow-soft backdrop-blur sm:-right-8">
              <img
                src={heroProductImage}
                alt="هودي FOX"
                className="h-12 w-12 rounded-xl object-cover sm:h-14 sm:w-14"
                loading="lazy"
              />
              <div className="pl-1 text-right">
                <p className="max-w-[130px] truncate text-[11px] font-extrabold text-ink sm:max-w-[160px] sm:text-xs">
                  هودي FOX الأساسي
                </p>
                <p className="mt-0.5 text-sm font-black text-fox sm:text-base">
                  649 <span className="text-[10px] font-extrabold">ج.م</span>
                </p>
              </div>
            </div>

            {/* كارت تقييم عائم */}
            <div className="animate-float-slow absolute -bottom-6 -left-2 rounded-2xl bg-white/95 px-4 py-3 shadow-soft backdrop-blur sm:-left-8">
              <div className="flex items-center gap-1 text-fox">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </div>
              <p className="mt-1 text-[11px] font-extrabold text-ink">
                4.9 من 5 — خامة تحفة
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
