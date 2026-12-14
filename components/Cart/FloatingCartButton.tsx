"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart/context";

export default function FloatingCartButton({ onOpen }: { onOpen: () => void }) {
  const { itemCount } = useCart();

  if (itemCount === 0) return null;

  return (
    <button
      onClick={onOpen}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-deep px-5 py-3 text-paper shadow-xl hover:bg-deep/90 transition-colors"
    >
      <ShoppingCart className="h-4 w-4" strokeWidth={2} />
      <span className="text-sm font-medium">Cart</span>
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
        {itemCount}
      </span>
    </button>
  );
}
