"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CartItem } from "./types";

export type { CartItem };

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  totalLkr: number;
  upsertItem: (item: Omit<CartItem, "quantity">, quantity: number) => void;
  removeItem: (packageId: string, tierId: string) => void;
  updateQty: (packageId: string, tierId: string, quantity: number) => void;
  clearCart: () => void;
  getQty: (packageId: string, tierId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "dwmtf_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const upsertItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) =>
          prev.filter((i) => !(i.packageId === item.packageId && i.tierId === item.tierId))
        );
        return;
      }
      setItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.packageId === item.packageId && i.tierId === item.tierId
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity };
          return next;
        }
        return [...prev, { ...item, quantity }];
      });
    },
    []
  );

  const removeItem = useCallback((packageId: string, tierId: string) => {
    setItems((prev) => prev.filter((i) => !(i.packageId === packageId && i.tierId === tierId)));
  }, []);

  const updateQty = useCallback((packageId: string, tierId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => !(i.packageId === packageId && i.tierId === tierId)));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.packageId === packageId && i.tierId === tierId
          ? { ...i, quantity: Math.min(quantity, 10) }
          : i
      )
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const getQty = useCallback(
    (packageId: string, tierId: string) =>
      items.find((i) => i.packageId === packageId && i.tierId === tierId)?.quantity ?? 0,
    [items]
  );

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalLkr = items.reduce((sum, i) => sum + i.unitPriceLkr * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, itemCount, totalLkr, upsertItem, removeItem, updateQty, clearCart, getQty }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
