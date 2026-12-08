import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://rpragya.github.io"),
  title: "Pragya Rai — Full Stack Developer",
  description: "Full stack developer in Pune, India. I build thoughtful interfaces and reliable APIs with React, Next.js, Python and Django. Explore my work and experience.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pragya Rai — Full Stack Developer",
    description: "Thoughtful interfaces. Reliable systems. Explore my selected work.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/social-card.png", width: 1200, height: 630, alt: "Pragya Rai, full stack developer in Pune, India" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#181818", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={satoshi.variable}>
      <body>{children}</body>
    </html>
  );
}
