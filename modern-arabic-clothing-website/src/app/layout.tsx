import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fox-wear.example"),
  title: "FOX Wear | متجر ملابس شبابي — هوديز · تيشرتات · قمصان · كابات",
  description:
    "متجر فوكس للملابس الشبابية العصرية: هوديز ميلتون، تيشيرتات قطن 100%، قمصان، كابات وبناطيل. خامات أصلية، أسعار واضحة، الدفع عند الاستلام وشحن لكل محافظات مصر.",
  keywords: [
    "FOX",
    "فوكس",
    "ملابس شبابي",
    "هودي",
    "تيشرت",
    "كاب",
    "بنطال",
    "ملابس حريمي ورجالي",
    "ستريت وير مصر",
  ],
  openGraph: {
    title: "FOX Wear | البس اللي يعبّر عنك",
    description:
      "تشكيلة فوكس الجديدة — هوديز وتيشيرتات وكابات وباقات توفير. الدفع عند الاستلام.",
    images: ["/images/hero-fox.jpg"],
    locale: "ar_EG",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#17150e",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Cairo:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="min-h-dvh bg-paper font-ar text-ink">{children}</body>
    </html>
  );
}
