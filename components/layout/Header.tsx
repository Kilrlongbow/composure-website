"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mark, Wordmark } from "@/components/brand/Brand";
import { useCart } from "@/components/cart/CartProvider";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/journal", label: "Journal" },
  { href: "/community", label: "Community" },
];

export function Header() {
  const pathname = usePathname();
  const { cart, open } = useCart();
  // Menu is tied to the path it was opened on, so navigating closes it.
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const menuOpen = menuFor === pathname;
  const [scrolled, setScrolled] = useState(false);

  // Over the dark home hero the header sits transparent, in bone.
  const overHero = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = cart?.totalQuantity ?? 0;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        overHero ? "bg-transparent text-bone" : "border-b border-ink/10 bg-bone/85 text-ink backdrop-blur-md"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-bone"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 md:px-8">
        <nav aria-label="Primary" className="hidden flex-1 gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`eyebrow transition-opacity hover:opacity-100 ${
                pathname.startsWith(item.href) ? "opacity-100" : "opacity-65"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="eyebrow flex-1 text-left lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuFor(menuOpen ? null : pathname)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <Link href="/" aria-label="Composure — home" className="flex items-center gap-2.5">
          <Mark size={18} accent />
          <Wordmark className="text-[0.9rem] sm:text-lg" />
        </Link>

        <div className="flex flex-1 items-center justify-end gap-5 md:gap-7">
          <Link href="/search" className="eyebrow hidden opacity-80 hover:opacity-100 sm:inline">
            Search
          </Link>
          <button
            onClick={open}
            className="eyebrow opacity-80 hover:opacity-100"
            aria-label={`Open bag, ${count} items`}
          >
            Bag <span className="tabular-nums">({count})</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-ink/10 bg-bone lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-6">
              {[...nav, { href: "/search", label: "Search" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-2 font-display text-4xl uppercase">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
