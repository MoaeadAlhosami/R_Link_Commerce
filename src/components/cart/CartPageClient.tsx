"use client";

import { useCart } from "@/context/cart-context";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { Button } from "@/components/ui/button";

export function CartPageClient() {
  const { items, subtotalAmount, clear } = useCart();
  return (
    <section className="container py-10">
      <h1 className="mb-6 text-2xl font-semibold">Your Cart</h1>
      {items.length === 0 ? (
        <div className="rounded-lg border bg-white p-8 text-center text-sm text-gray-600">
          Your cart is empty.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {items.map((it) => (
              <CartItemRow key={it.productId} item={it} />
            ))}
          </div>
          <aside className="h-fit rounded-lg border bg-white p-4">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-medium">{subtotalAmount.toFixed(2)}</span>
            </div>
            <div className="mt-6 space-y-2">
              <Button className="w-full">Checkout</Button>
              <Button className="w-full" variant="outline" onClick={() => clear()}>
                Clear Cart
              </Button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}


