import React from "react";
import { BRAND } from "@/brand";
import Button from "@/components/ui/button";

export type Page = "Home" | "Shop" | "Lookbook" | "About" | "Contact";
export const PAGES: Page[] = ["Home", "Shop", "Lookbook", "About", "Contact"];

export default function Header({
  page,
  setPage,
  setOpenNav,         // keep for future mobile drawer
  cartCount,
  setCartOpen,
}: {
  page: Page;
  setPage: (p: Page) => void;
  setOpenNav: (b: boolean) => void;
  cartCount: number;
  setCartOpen: (b: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Brand + logo */}
          <div className="flex items-center gap-3">
            <img
              src="/pushypro-logo.png"
              alt="Pushy Pro Logo"
              className="h-8 w-auto rounded-md"
            />
            <div className="font-extrabold text-xl tracking-tight">
              {BRAND.name}
            </div>
            <span className="hidden md:block text-sm text-neutral-500">
              {BRAND.tagline}
            </span>
          </div>

          {/* Nav (restores your pages) */}
          <nav className="hidden md:flex items-center gap-2">
            {PAGES.map((p) => (
              <Button
                key={p}
                variant={page === p ? "default" : "ghost"}
                onClick={() => setPage(p)}
              >
                {p}
              </Button>
            ))}
          </nav>

          {/* Cart button (optional) */}
          <div className="flex items-center gap-2">
            <Button variant="outline" className="relative" onClick={() => setCartOpen(true)}>
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 text-xs bg-black text-white px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
