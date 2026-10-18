import type { Metadata, Viewport } from "next";
import { Anton, Cormorant_Garamond, Inter_Tight } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { brand, shortStory } from "@/lib/content/brand";
import "./globals.css";

const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], display: "swap" });
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"], display: "swap" });
// Closest open match to the serif COMPOSURE wordmark artwork.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `Composure — ${brand.line}`, template: "%s — Composure" },
  description: shortStory[0],
  openGraph: {
    type: "website",
    siteName: "Composure",
    title: `Composure — ${brand.line}`,
    description: shortStory[0],
    images: [{ url: "/models/group-five.jpg", width: 2304, height: 1728, alt: "Five people in Composure tees" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#171717",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${interTight.variable} ${anton.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <CartProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
