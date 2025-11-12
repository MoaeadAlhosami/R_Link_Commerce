"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ModalClose } from "@/components/ui/modal";
import { useCart } from "@/context/cart-context";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer({
  open,
  onOpenChange
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const { items, subtotalAmount, clear } = useCart();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-black/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.div
                className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l bg-white shadow-lg"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
          <div className="flex h-full flex-col">
            <div className="relative border-b p-4">
              <ModalClose className="right-4 top-4" />
              <Dialog.Title className="text-lg font-semibold">Your Cart</Dialog.Title>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="rounded-lg border bg-white p-6 text-center text-sm text-gray-600">
                  Your cart is empty.
                </div>
              ) : (
                items.map((it) => <CartItemRow key={it.productId} item={it} />)
              )}
            </div>
            <div className="border-t p-4">
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">{subtotalAmount.toFixed(2)}</span>
              </div>
              <div className="mt-4 grid gap-2">
                <Button className="w-full">Checkout</Button>
                <Link href="/cart" onClick={() => onOpenChange(false)} className="w-full">
                  <Button className="w-full" variant="outline">
                    Go to Cart
                  </Button>
                </Link>
                <Button className="w-full" variant="outline" onClick={() => clear()}>
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}


