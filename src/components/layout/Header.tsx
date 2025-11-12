"use client";

import Link from "next/link";
import { ShoppingCart, Menu } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useState } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  const { totalQuantity } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            className="rounded p-2 hover:bg-gray-100 md:hidden"
            aria-label="Open navigation"
            onClick={() => setNavOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-semibold">Mini E-Commerce</span>
          </Link>
        </div>
        <nav className="hidden items-center gap-6 lg:flex">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-brand">
            Home
          </Link>
          <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-brand">
            Categories
          </Link>
          <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-brand">
            Products
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <button
            className="relative inline-flex items-center rounded-md border px-3 py-2 text-sm font-medium hover:border-brand hover:text-brand"
            aria-label="Open cart"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="ml-2 hidden md:inline">Cart</span>
            {totalQuantity > 0 && (
              <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand px-1 text-xs font-semibold text-white">
                {totalQuantity}
              </span>
            )}
          </button>
        </div>
      </div>
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
      <MobileNav open={navOpen} onOpenChange={setNavOpen} />
    </header>
  );
}


