import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./motion.css";

const satoshi = localFont({
  src: [
    { path: "../public/fonts/satoshi-400.woff2", weight: "400" },
    { path: "../public/fonts/satoshi-500.woff2", weight: "500" },
    { path: "../public/fonts/satoshi-700.woff2", weight: "700" },
    { path: "../public/fonts/satoshi-900.woff2", weight: "900" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const editorial = localFont({
  src: [
    { path: "../public/fonts/instrument-serif-regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/instrument-serif-italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-editorial", display: "swap",
});
const handwritten = localFont({
  src: "../public/fonts/caveat-regular.ttf", weight: "400", variable: "--font-handwriting", display: "swap", preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rpragya.github.io"),
  title: "Pragya Rai — Software Engineer",
  description: "Software Engineer in Pune, India. Customer-facing web products, internal business software and interactive mobile experiences. Explore Pragya Rai’s work and engineering case studies.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pragya Rai — Software Engineer",
    description: "Thoughtful on the surface. Engineered underneath. Web products, business systems and interactive experiences.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/social-card.png", width: 1200, height: 630, alt: "Pragya Rai, Software Engineer in Pune, India" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#101113", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${satoshi.variable} ${editorial.variable} ${handwritten.variable}`}>
      {/* Writing extensions can add attributes to body before React hydrates. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
