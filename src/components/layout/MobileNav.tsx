"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function MobileNav({
  open,
  onOpenChange
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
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
                className="fixed left-0 top-0 z-50 h-full w-80 max-w-[80%] rounded-r-lg border-r bg-white p-4 shadow-lg"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold">Mini E-Commerce</span>
            </div>
            <Dialog.Close aria-label="Close" className="rounded p-2 hover:bg-gray-100">
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>
          <nav className="mt-6 grid gap-2 text-sm">
            <Link onClick={() => onOpenChange(false)} href="/" className="rounded px-3 py-2 hover:bg-gray-100 transition-colors duration-200">
              Home
            </Link>
            <Link onClick={() => onOpenChange(false)} href="/categories" className="rounded px-3 py-2 hover:bg-gray-100 transition-colors duration-200">
              Categories
            </Link>
            <Link onClick={() => onOpenChange(false)} href="/products" className="rounded px-3 py-2 hover:bg-gray-100 transition-colors duration-200">
              Products
            </Link>
            <Link onClick={() => onOpenChange(false)} href="/cart" className="rounded px-3 py-2 hover:bg-gray-100 transition-colors duration-200">
              Cart
            </Link>
          </nav>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}


