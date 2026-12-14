"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart/context";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

function formatLKR(amount: number) {
  if (amount === 0) return "FREE";
  return `Rs. ${amount.toLocaleString("en-LK")}`;
}

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, itemCount, totalLkr, removeItem, updateQty } = useCart();
  const router = useRouter();

  async function handleCheckout() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    onClose();
    if (!user) {
      router.push("/register");
    } else {
      router.push("/checkout");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-deep/30 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-paper shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-deep/10">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-deep/60" strokeWidth={1.75} />
                <h2 className="font-display font-semibold text-lg text-deep">Your Cart</h2>
                {itemCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
                    {itemCount}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-deep/5 transition-colors"
              >
                <X className="h-4 w-4 text-deep/60" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <ShoppingCart className="h-10 w-10 text-deep/15 mb-4" strokeWidth={1.25} />
                  <p className="text-deep/40 text-sm">Your cart is empty</p>
                  <p className="text-deep/30 text-xs mt-1">Browse packages to get started</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.packageId}-${item.tierId}`}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-deep/8 bg-white p-4"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-deep leading-snug">{item.packageName}</p>
                      <p className="text-xs text-deep/50 mt-0.5">{item.tierName}</p>
                      <p className="text-sm font-semibold text-teal mt-1.5">
                        {formatLKR(item.unitPriceLkr * item.quantity)}
                        {item.quantity > 1 && item.unitPriceLkr > 0 && (
                          <span className="text-xs font-normal text-deep/40 ml-1.5">
                            ({formatLKR(item.unitPriceLkr)} × {item.quantity})
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        onClick={() => removeItem(item.packageId, item.tierId)}
                        className="text-deep/30 hover:text-red-400 transition-colors"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateQty(item.packageId, item.tierId, item.quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-deep/15 hover:bg-deep/5 transition-colors"
                        >
                          <Minus className="h-3 w-3 text-deep/60" />
                        </button>
                        <span className="w-5 text-center text-sm font-medium text-deep">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.packageId, item.tierId, item.quantity + 1)}
                          disabled={item.quantity >= 10}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-deep/15 hover:bg-deep/5 transition-colors disabled:opacity-30"
                        >
                          <Plus className="h-3 w-3 text-deep/60" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-deep/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-deep">Total</span>
                  <span className="text-xl font-bold text-teal">{formatLKR(totalLkr)}</span>
                </div>
                <Button onClick={handleCheckout} className="w-full py-3.5">
                  Proceed to Checkout →
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
