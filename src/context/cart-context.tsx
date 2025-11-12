"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { parseAmount } from "@/lib/utils";

export type CartItem = {
  productId: number;
  name: string;
  priceAmount: number;
  priceFormatted: string;
  mainImageUrl: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  totalQuantity: number;
  subtotalAmount: number;
};

type CartContextValue = CartState & {
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "rlink_store_cart_v1";

function computeState(items: CartItem[]): CartState {
  const totalQuantity = items.reduce((sum, it) => sum + it.quantity, 0);
  const subtotalAmount = items.reduce((sum, it) => sum + it.priceAmount * it.quantity, 0);
  return { items, totalQuantity, subtotalAmount };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
      if (raw) {
        const parsed: CartItem[] = JSON.parse(raw);
        setItems(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = useCallback((item: Omit<CartItem, "quantity">, qty: number = 1) => {
    setItems((prev) => {
      const index = prev.findIndex((p) => p.productId === item.productId);
      if (index >= 0) {
        const copy = [...prev];
        copy[index] = { ...copy[index], quantity: copy[index].quantity + qty };
        return copy;
      }
      return [...prev, { ...item, quantity: qty }];
    });
  }, []);

  const increment = useCallback((productId: number) => {
    setItems((prev) =>
      prev.map((it) => (it.productId === productId ? { ...it, quantity: it.quantity + 1 } : it))
    );
  }, []);

  const decrement = useCallback((productId: number) => {
    setItems((prev) =>
      prev
        .map((it) => (it.productId === productId ? { ...it, quantity: it.quantity - 1 } : it))
        .filter((it) => it.quantity > 0)
    );
  }, []);

  const remove = useCallback((productId: number) => {
    setItems((prev) => prev.filter((it) => it.productId !== productId));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  const state = useMemo(() => computeState(items), [items]);

  const value: CartContextValue = {
    ...state,
    addItem,
    increment,
    decrement,
    remove,
    clear
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}


