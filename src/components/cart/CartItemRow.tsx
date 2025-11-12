"use client";

import Image from "next/image";
import { useCart, CartItem } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { blurDataURL } from "@/lib/utils";

export function CartItemRow({ item }: { item: CartItem }) {
  const { increment, decrement, remove } = useCart();
  return (
    <div className="grid grid-cols-[80px_1fr_auto] items-center gap-4 rounded-lg border bg-white p-3 sm:grid-cols-[100px_1fr_auto]">
      <div className="relative h-20 w-20 overflow-hidden rounded-md border sm:h-24 sm:w-24">
        <Image
          src={item.mainImageUrl || ""}
          alt={item.name}
          fill
          sizes="96px"
          className="object-cover"
          placeholder="blur"
          blurDataURL={blurDataURL(16, 16)}
        />
      </div>
      <div>
        <div className="font-medium">{item.name}</div>
        <div className="mt-1 text-sm text-gray-600">{item.priceFormatted}</div>
        <div className="mt-2 inline-flex items-center rounded border">
          <button
            className="px-3 py-1 text-sm hover:bg-gray-100"
            onClick={() => decrement(item.productId)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <div className="min-w-[40px] text-center text-sm">{item.quantity}</div>
          <button
            className="px-3 py-1 text-sm hover:bg-gray-100"
            onClick={() => increment(item.productId)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="text-sm font-semibold">
          {(item.priceAmount * item.quantity).toFixed(2)}
        </div>
        <Button variant="outline" size="sm" onClick={() => remove(item.productId)}>
          Remove
        </Button>
      </div>
    </div>
  );
}


