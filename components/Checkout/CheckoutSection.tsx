"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Lock, ShoppingCart } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart/context";
import { createClient } from "@/lib/supabase/client";

function formatLKR(amount: number) {
  if (amount === 0) return "FREE";
  return `Rs. ${amount.toLocaleString("en-LK")}`;
}

export default function CheckoutSection() {
  const router = useRouter();
  const { items, totalLkr, clearCart } = useCart();
  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace("/register"); return; }

      const { data, error: regError } = await supabase
        .from("registrations")
        .select("id, status")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (regError || !data) { router.replace("/register"); return; }
      if (data.status === "confirmed") { router.replace("/payment/success"); return; }

      setRegistrationId(data.id);
      setLoading(false);
    }
    load();
  }, [router]);

  useEffect(() => {
    if (!loading && items.length === 0) {
      router.replace("/packages");
    }
  }, [loading, items, router]);

  async function handlePay() {
    if (!registrationId || items.length === 0) return;
    setError("");
    setPaying(true);
    try {
      const res = await fetch("/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationId, items }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Payment initiation failed. Please try again.");
        return;
      }
      clearCart();
      window.location.href = data.redirectUrl;
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setPaying(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 animate-pulse">
          <ShoppingCart className="h-5 w-5 text-teal" strokeWidth={1.5} />
        </span>
      </div>
    );
  }

  return (
    <section className="relative w-full bg-paper py-12 md:py-16 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal/[0.04] to-transparent pointer-events-none" />

      <div className="relative max-w-xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-teal/80 mb-3">Checkout</p>
          <h1 className="font-display font-semibold text-3xl text-deep mb-3">
            Review your order
          </h1>
          <p className="text-deep/55">Confirm your selected packages and proceed to secure payment.</p>
        </div>

        <GlassCard className="p-8 md:p-12">
          <div className="space-y-3 mb-6">
            {items.map((item) => (
              <div
                key={`${item.packageId}-${item.tierId}`}
                className="flex items-start justify-between gap-3 py-3 border-b border-deep/8 last:border-b-0"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-deep leading-snug">{item.packageName}</p>
                  <p className="text-xs text-deep/50 mt-0.5">{item.tierName}</p>
                  {item.quantity > 1 && (
                    <p className="text-xs text-deep/40 mt-0.5">
                      {formatLKR(item.unitPriceLkr)} × {item.quantity}
                    </p>
                  )}
                </div>
                <p className="text-sm font-semibold text-teal shrink-0">
                  {formatLKR(item.unitPriceLkr * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-deep/10 mb-8">
            <span className="text-sm font-semibold text-deep">Total amount</span>
            <span className="text-2xl font-bold text-teal">{formatLKR(totalLkr)}</span>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-6">
              <AlertCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <Button onClick={handlePay} disabled={paying} className="w-full py-3.5">
            {paying ? "Redirecting to payment…" : "Proceed to secure payment →"}
          </Button>

          <div className="flex items-center justify-center gap-2 mt-4">
            <Lock className="h-3 w-3 text-deep/30" />
            <p className="text-xs text-deep/40">
              Secured by OnePay · Visa · Mastercard · AMEX · Lanka QR
            </p>
          </div>
        </GlassCard>

        <p className="text-center mt-5 text-xs text-deep/40">
          <button
            onClick={() => router.push("/packages")}
            className="text-deep/50 hover:text-deep underline underline-offset-2 transition-colors cursor-pointer"
          >
            ← Back to packages
          </button>
        </p>
      </div>
    </section>
  );
}
