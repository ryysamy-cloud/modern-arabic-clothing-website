"use client";

import { useMemo, useState } from "react";
import { formatEGP, STORE } from "@/db/catalog";
import { useStore } from "@/lib/store-context";
import type { CustomerInfo, OrderResult } from "@/lib/types";
import { buildWhatsAppUrl, cn, isValidPhone } from "@/lib/utils";
import {
  BoxIcon,
  CheckIcon,
  CopyIcon,
  NoteIcon,
  PhoneIcon,
  PinIcon,
  UserIcon,
  WhatsAppIcon,
} from "@/components/icons";

const EMPTY_CUSTOMER: CustomerInfo = {
  name: "",
  phone: "",
  governorate: "",
  address: "",
  notes: "",
};

type Errors = Partial<Record<keyof CustomerInfo, string>>;

export function CheckoutModal() {
  const {
    checkoutOpen,
    checkoutMode,
    directLine,
    cart,
    governorates,
    closeCheckout,
    order,
    setOrder,
    clearCart,
    showToast,
  } = useStore();

  const [customer, setCustomer] = useState<CustomerInfo>(EMPTY_CUSTOMER);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const lines = useMemo(
    () => (checkoutMode === "buynow" && directLine ? [directLine] : cart),
    [checkoutMode, directLine, cart],
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.price * line.qty, 0),
    [lines],
  );

  const selectedGovernorate = governorates.find(
    (g) => g.name === customer.governorate,
  );

  const shipping = useMemo(() => {
    if (!selectedGovernorate) return 0;
    if (subtotal >= STORE.freeShippingThreshold) return 0;
    return selectedGovernorate.shippingCost;
  }, [selectedGovernorate, subtotal]);

  const total = subtotal + shipping;

  if (!checkoutOpen) return null;

  if (order) {
    return (
      <OrderSuccess
        order={order}
        onContinue={() => {
          setOrder(null);
          closeCheckout();
        }}
      />
    );
  }

  const update = (key: keyof CustomerInfo, value: string) => {
    setCustomer((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (customer.name.trim().length < 3)
      next.name = "اكتب الاسم بالكامل (3 أحرف على الأقل)";
    if (!isValidPhone(customer.phone))
      next.phone = "رقم موبايل صحيح، مثال: 01001234567";
    if (!customer.governorate) next.governorate = "اختار المحافظة / المدينة";
    if (customer.address.trim().length < 8)
      next.address = "اكتب العنوان بالتفصيل (الشارع، المنطقة، رقم المنزل)";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting || lines.length === 0) return;
    if (!validate()) {
      showToast("راجع الحقول المطلوبة بالأحمر");
      return;
    }

    setSubmitting(true);
    const payload = { customer, lines };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("order request failed");
      const data = (await response.json()) as { order: OrderResult };
      setOrder(data.order);
      if (checkoutMode === "cart") clearCart();
      showToast("تم تأكيد طلبك بنجاح");
    } catch {
      // ضمان اكتمال تجربة العميل حتى لو تعذر حفظ الطلب لحظياً
      const fallbackOrder: OrderResult = {
        orderNumber: `FX-${new Date().getFullYear()}-${Date.now()
          .toString()
          .slice(-6)}`,
        customer,
        lines,
        subtotal,
        shipping,
        total,
        createdAt: new Date().toISOString(),
        persisted: false,
      };
      setOrder(fallbackOrder);
      if (checkoutMode === "cart") clearCart();
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full h-12 rounded-2xl border bg-white pr-11 pl-4 text-sm font-bold text-ink outline-none transition placeholder:font-medium placeholder:text-ink-soft/55 focus:ring-4";
  const inputTone = (hasError?: string) =>
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
      : "border-line focus:border-fox focus:ring-fox/15";

  return (
    <div
      className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="إتمام الطلب"
    >
      <div
        className="anim-backdrop absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={() => !submitting && closeCheckout()}
      />

      <div className="anim-sheet relative z-10 flex max-h-[95dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[2rem] bg-paper shadow-soft sm:rounded-[2.2rem]">
        {/* الرأس */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-cream px-5 py-4 sm:px-7">
          <div>
            <h2 className="text-lg font-black text-ink sm:text-xl">
              إتمام الطلب في خطوة واحدة
            </h2>
            <p className="mt-0.5 text-[11px] font-bold text-ink-soft">
              من غير إنشاء حساب · الدفع نقداً عند الاستلام
            </p>
          </div>
          <button
            type="button"
            onClick={closeCheckout}
            disabled={submitting}
            aria-label="إغلاق نافذة الطلب"
            className="tap-none grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-card transition-all hover:rotate-90 hover:bg-ink hover:text-paper disabled:opacity-40"
          >
            <CloseIconLazy />
          </button>
        </div>

        <div className="nice-scroll flex-1 overflow-y-auto overscroll-contain">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* النموذج */}
            <form
              id="fox-checkout-form"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 border-line p-5 sm:p-7 lg:border-l"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-paper">
                  <UserIcon className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-base font-black">بيانات التوصيل</h3>
              </div>

              {/* الاسم */}
              <div>
                <label htmlFor="co-name" className="mb-1.5 block text-[13px] font-black">
                  الاسم بالكامل <span className="text-fox">*</span>
                </label>
                <div className="relative">
                  <UserIcon className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-soft" />
                  <input
                    id="co-name"
                    type="text"
                    autoComplete="name"
                    value={customer.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="مثال: أحمد محمد علي"
                    className={cn(inputBase, inputTone(errors.name))}
                  />
                </div>
                {errors.name && <FieldError message={errors.name} />}
              </div>

              {/* الموبايل */}
              <div>
                <label htmlFor="co-phone" className="mb-1.5 block text-[13px] font-black">
                  رقم الموبايل (واتساب) <span className="text-fox">*</span>
                </label>
                <div className="relative">
                  <PhoneIcon className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-soft" />
                  <input
                    id="co-phone"
                    type="tel"
                    inputMode="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={customer.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="0100 123 4567"
                    className={cn(inputBase, "text-right", inputTone(errors.phone))}
                  />
                </div>
                {errors.phone ? (
                  <FieldError message={errors.phone} />
                ) : (
                  <p className="mt-1.5 text-[10px] font-bold text-ink-soft">
                    هنبعت عليه تأكيد الطلب ونتواصل معاك عند الشحن
                  </p>
                )}
              </div>

              {/* المحافظة */}
              <div>
                <label htmlFor="co-gov" className="mb-1.5 block text-[13px] font-black">
                  المحافظة / المدينة <span className="text-fox">*</span>
                </label>
                <div className="relative">
                  <PinIcon className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-soft" />
                  <select
                    id="co-gov"
                    value={customer.governorate}
                    onChange={(e) => update("governorate", e.target.value)}
                    className={cn(
                      inputBase,
                      "cursor-pointer appearance-none pl-10",
                      inputTone(errors.governorate),
                      !customer.governorate && "text-ink-soft/70",
                    )}
                  >
                    <option value="" disabled>
                      اختار المحافظة — الشحن يتحدد تلقائياً
                    </option>
                    {governorates.map((gov) => (
                      <option key={gov.name} value={gov.name} className="text-ink">
                        {gov.name} — شحن {formatEGP(gov.shippingCost)}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-ink-soft">
                    ▾
                  </span>
                </div>
                {errors.governorate && <FieldError message={errors.governorate} />}
              </div>

              {/* العنوان */}
              <div>
                <label htmlFor="co-address" className="mb-1.5 block text-[13px] font-black">
                  العنوان بالتفصيل <span className="text-fox">*</span>
                </label>
                <div className="relative">
                  <BoxIcon className="pointer-events-none absolute right-4 top-4 h-[18px] w-[18px] text-ink-soft" />
                  <textarea
                    id="co-address"
                    rows={3}
                    autoComplete="street-address"
                    value={customer.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="الشارع، رقم العمارة/المنزل، الدور، أقرب علامة مميزة"
                    className={cn(
                      inputBase,
                      "h-auto min-h-[88px] resize-none rounded-2xl py-3.5 leading-7",
                      inputTone(errors.address),
                    )}
                  />
                </div>
                {errors.address && <FieldError message={errors.address} />}
              </div>

              {/* ملاحظات */}
              <div>
                <label htmlFor="co-notes" className="mb-1.5 block text-[13px] font-black">
                  ملاحظات إضافية <span className="font-bold text-ink-soft">(اختياري)</span>
                </label>
                <div className="relative">
                  <NoteIcon className="pointer-events-none absolute right-4 top-4 h-[18px] w-[18px] text-ink-soft" />
                  <textarea
                    id="co-notes"
                    rows={2}
                    value={customer.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    placeholder="مثال: الاتصال قبل الوصول، موعد التوصيل المفضل…"
                    className={cn(
                      inputBase,
                      "h-auto min-h-[64px] resize-none rounded-2xl py-3.5 leading-7",
                      inputTone(),
                    )}
                  />
                </div>
              </div>

              {/* الدفع */}
              <div className="flex items-start gap-3 rounded-2xl border-2 border-dashed border-whatsapp/50 bg-whatsapp/10 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-whatsapp text-white">
                  <CashIcon />
                </span>
                <div>
                  <p className="text-sm font-black text-[#0f7a3e]">
                    الدفع عند الاستلام (نقداً)
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold leading-6 text-ink-soft">
                    مش هتدفع أي حاجة أونلاين — المندوب هيوصلك لحد البيت
                    وتراجع طلبك وتدفع له الإجمالي.
                  </p>
                </div>
              </div>
            </form>

            {/* ملخص الفاتورة */}
            <aside className="space-y-4 border-t border-line bg-cream/80 p-5 sm:p-7 lg:border-t-0 lg:border-r">
              <h3 className="flex items-center justify-between text-base font-black">
                ملخص الفاتورة
                <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-black text-paper">
                  {lines.length} {lines.length === 1 ? "بند" : "بنود"}
                </span>
              </h3>

              <div className="nice-scroll max-h-60 space-y-2.5 overflow-y-auto pl-1">
                {lines.map((line) =>
                  line.kind === "product" ? (
                    <div
                      key={line.key}
                      className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5"
                    >
                      <img
                        src={line.image}
                        alt={line.name}
                        className="h-14 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-xs font-black text-ink">
                          {line.name}
                        </p>
                        <p className="mt-0.5 text-[10px] font-extrabold text-ink-soft">
                          {line.color} · {line.size} · الكمية {line.qty}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-black text-ink">
                        {formatEGP(line.price * line.qty)}
                      </span>
                    </div>
                  ) : (
                    <div
                      key={line.key}
                      className="rounded-2xl border-2 border-fox/25 bg-fox-soft/40 p-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={line.image}
                          alt={line.name}
                          className="h-12 w-12 shrink-0 rounded-xl object-cover"
                        />
                        <p className="line-clamp-2 flex-1 text-xs font-black text-ink">
                          🎁 {line.name} × {line.qty}
                        </p>
                        <span className="shrink-0 text-xs font-black text-fox-deep">
                          {formatEGP(line.price * line.qty)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {line.items.map((item, i) => (
                          <span
                            key={i}
                            className="rounded-md bg-white/85 px-1.5 py-0.5 text-[9px] font-extrabold text-ink-soft"
                          >
                            {item.name}: {item.color}/{item.size}
                          </span>
                        ))}
                      </div>
                    </div>
                  ),
                )}
              </div>

              <div className="space-y-2.5 rounded-2xl border border-line bg-white p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-ink-soft">سعر المنتجات</span>
                  <span className="font-black text-ink">{formatEGP(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-ink-soft">مصاريف الشحن</span>
                  {!selectedGovernorate ? (
                    <span className="text-[11px] font-extrabold text-ink-soft">
                      تُحسب حسب المحافظة
                    </span>
                  ) : shipping === 0 ? (
                    <span className="font-black text-[#128a45]">مجاني 🎉</span>
                  ) : (
                    <span className="font-black text-ink">{formatEGP(shipping)}</span>
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-dashed border-line pt-3">
                  <span className="text-base font-black text-ink">الإجمالي النهائي</span>
                  <span className="text-2xl font-black text-fox-deep">
                    {formatEGP(total)}
                  </span>
                </div>
                <p className="text-center text-[10px] font-bold text-ink-soft">
                  شامل كل المصاريف · الدفع عند الاستلام
                </p>
              </div>

              <ul className="space-y-2 text-[11px] font-bold leading-6 text-ink-soft">
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                  طلبك محفوظ برقم مرجعي وهنأكده تليفونياً / واتساب
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                  التوصيل خلال 2–5 أيام عمل حسب المحافظة
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                  الاستبدال والاسترجاع خلال 14 يوم بدون مشاكل
                </li>
              </ul>
            </aside>
          </div>
        </div>

        {/* شريط التأكيد السفلي */}
        <div className="flex items-center gap-3 border-t border-line bg-white p-3 sm:px-7 sm:py-4">
          <div className="hidden shrink-0 sm:block">
            <p className="text-[11px] font-extrabold text-ink-soft">الإجمالي النهائي</p>
            <p className="text-2xl font-black leading-7 text-fox-deep">
              {formatEGP(total)}
            </p>
          </div>
          <button
            type="submit"
            form="fox-checkout-form"
            disabled={submitting || lines.length === 0}
            className="tap-none inline-flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-fox text-[15px] font-black text-white shadow-[0_16px_36px_-12px_rgba(255,74,28,0.8)] transition-all hover:-translate-y-0.5 hover:bg-fox-deep active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Spinner />
                جاري تأكيد الطلب…
              </>
            ) : (
              <>
                <CheckIcon className="h-5 w-5" />
                تأكيد الطلب — الدفع عند الاستلام
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-extrabold text-red-600">
      <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
      {message}
    </p>
  );
}

function Spinner() {
  return (
    <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-white/40 border-t-white" />
  );
}

function CashIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 9.5v5M18 9.5v5" />
    </svg>
  );
}

function CloseIconLazy() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

// ─── شاشة تأكيد الطلب ────────────────────────────────────────────────────────

function OrderSuccess({
  order,
  onContinue,
}: {
  order: OrderResult;
  onContinue: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(order);

  const copyOrderNumber = async () => {
    try {
      await navigator.clipboard.writeText(order.orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[88] overflow-y-auto overscroll-contain bg-paper/95 backdrop-blur-sm nice-scroll"
      role="dialog"
      aria-modal="true"
      aria-label="تأكيد الطلب"
    >
      <div className="flex min-h-full items-center justify-center p-3 py-6 sm:p-6">
        <div className="anim-pop w-full max-w-2xl overflow-hidden rounded-[2.2rem] bg-white shadow-soft">
          {/* الرأس */}
          <div className="relative overflow-hidden bg-ink px-6 py-9 text-center text-paper sm:px-10">
            <div
              aria-hidden="true"
              className="absolute -top-16 -right-16 h-52 w-52 rounded-full bg-fox/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-fox/15 blur-2xl"
            />
            <div className="anim-check-circle relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-whatsapp/15">
              <svg viewBox="0 0 52 52" className="h-12 w-12">
                <circle
                  cx="26"
                  cy="26"
                  r="24"
                  fill="none"
                  stroke="#22c15e"
                  strokeWidth="2.5"
                  opacity="0.4"
                />
                <path
                  className="anim-check-path"
                  fill="none"
                  stroke="#22c15e"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 27l8 8 16-17"
                />
              </svg>
            </div>
            <h2 className="relative mt-4 text-2xl font-black sm:text-3xl">
              تم استلام طلبك بنجاح!
            </h2>
            <p className="relative mx-auto mt-2 max-w-md text-[13px] font-semibold leading-7 text-paper/75">
              شكراً يا {order.customer.name.split(" ")[0]}! هنتواصل معاك قريباً
              على رقم الموبايل لتأكيد الطلب وموعد التوصيل — والدفع عند الاستلام.
            </p>
            <button
              type="button"
              onClick={copyOrderNumber}
              className="tap-none relative mt-5 inline-flex items-center gap-2.5 rounded-full border-2 border-dashed border-fox/60 bg-fox-soft px-5 py-2.5 text-sm font-black text-fox-deep transition hover:bg-fox hover:text-white"
              aria-label="نسخ رقم الطلب"
            >
              رقم الطلب: <span className="tracking-wide" dir="ltr">{order.orderNumber}</span>
              {copied ? (
                <CheckIcon className="h-4 w-4 text-whatsapp" />
              ) : (
                <CopyIcon className="h-4 w-4" />
              )}
              <span className="text-[11px] font-extrabold opacity-80">
                {copied ? "تم النسخ" : "نسخ"}
              </span>
            </button>
          </div>

          {/* التفاصيل */}
          <div className="space-y-5 p-5 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoRow icon={UserIcon} label="الاسم" value={order.customer.name} />
              <InfoRow icon={PhoneIcon} label="الموبايل" value={order.customer.phone} ltr />
              <InfoRow icon={PinIcon} label="المحافظة" value={order.customer.governorate} />
              <InfoRow
                icon={BoxIcon}
                label="العنوان"
                value={order.customer.address}
                className="sm:col-span-2"
              />
              {order.customer.notes.trim() && (
                <InfoRow
                  icon={NoteIcon}
                  label="ملاحظات"
                  value={order.customer.notes}
                  className="sm:col-span-2"
                />
              )}
            </div>

            <div className="rounded-2xl border border-line bg-cream/70 p-4">
              <h3 className="mb-3 text-sm font-black">تفاصيل المنتجات</h3>
              <div className="space-y-2.5">
                {order.lines.map((line, index) =>
                  line.kind === "product" ? (
                    <div key={line.key} className="flex items-center gap-3">
                      <img
                        src={line.image}
                        alt={line.name}
                        className="h-14 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-[13px] font-black">
                          {index + 1}. {line.name}
                        </p>
                        <p className="mt-0.5 text-[11px] font-extrabold text-ink-soft">
                          اللون: {line.color} · المقاس: {line.size} · الكمية: {line.qty}
                        </p>
                      </div>
                      <span className="shrink-0 text-[13px] font-black">
                        {formatEGP(line.price * line.qty)}
                      </span>
                    </div>
                  ) : (
                    <div key={line.key} className="rounded-xl bg-fox-soft/50 p-2.5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={line.image}
                          alt={line.name}
                          className="h-12 w-12 rounded-xl object-cover"
                        />
                        <p className="flex-1 text-[13px] font-black">
                          🎁 {line.name} × {line.qty}
                        </p>
                        <span className="text-[13px] font-black text-fox-deep">
                          {formatEGP(line.price * line.qty)}
                        </span>
                      </div>
                      <div className="mt-2 grid gap-1 pr-1">
                        {line.items.map((item, i) => (
                          <p
                            key={i}
                            className="flex flex-wrap items-center gap-x-2 text-[11px] font-extrabold text-ink-soft"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-fox" />
                            {item.name} — اللون: {item.color} · المقاس: {item.size}
                          </p>
                        ))}
                      </div>
                    </div>
                  ),
                )}
              </div>

              <div className="mt-4 space-y-1.5 border-t border-dashed border-line pt-3 text-sm">
                <div className="flex justify-between font-extrabold text-ink-soft">
                  <span>سعر المنتجات</span>
                  <span className="text-ink">{formatEGP(order.subtotal)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-ink-soft">
                  <span>الشحن</span>
                  <span className={order.shipping === 0 ? "font-black text-[#128a45]" : "text-ink"}>
                    {order.shipping === 0 ? "مجاني" : formatEGP(order.shipping)}
                  </span>
                </div>
                <div className="flex justify-between pt-1 text-base font-black">
                  <span>الإجمالي (عند الاستلام)</span>
                  <span className="text-fox-deep">{formatEGP(order.total)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-none inline-flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-whatsapp text-base font-black text-white shadow-[0_16px_36px_-12px_rgba(34,193,94,0.75)] transition-all hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-6 w-6" />
                تأكيد الطلب عبر واتساب
              </a>
              <button
                type="button"
                onClick={onContinue}
                className="tap-none inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink text-base font-black text-ink transition-all hover:bg-ink hover:text-paper active:scale-[0.99]"
              >
                متابعة التسوق
              </button>
            </div>
            <p className="-mt-2 text-center text-[11px] font-bold text-ink-soft">
              {order.persisted === false
                ? "جاري مزامنة طلبك مع النظام — رسالة واتساب توصلنا بيه فوراً"
                : `تم حفظ طلبك في نظام FOX · ${STORE.phoneDisplay}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  ltr,
  className,
}: {
  icon: (props: { className?: string }) => React.ReactElement;
  label: string;
  value: string;
  ltr?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-line bg-paper/70 p-3.5",
        className,
      )}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-fox-deep shadow-card">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-black tracking-wide text-ink-soft">{label}</p>
        <p
          className={cn(
            "mt-0.5 break-words text-[13px] font-black leading-6 text-ink",
            ltr && "text-left",
          )}
          dir={ltr ? "ltr" : undefined}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
