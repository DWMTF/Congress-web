"use client";

import { useState } from "react";
import { CalendarDays, Info, Minus, Plus, Check } from "lucide-react";
import { PACKAGES, type Package } from "@/lib/payment/packages";
import { useCart } from "@/lib/cart/context";
import { SectionHeading } from "@/components/ui/SectionHeading";

function formatLKR(amount: number) {
  if (amount === 0) return "FREE";
  return `Rs. ${amount.toLocaleString("en-LK")}`;
}

function PackageCard({ pkg }: { pkg: Package }) {
  const { getQty, upsertItem } = useCart();
  const [localQty, setLocalQty] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    pkg.tiers.forEach((t) => { init[t.id] = 0; });
    return init;
  });

  const hasAnyInCart = pkg.tiers.some((t) => getQty(pkg.id, t.id) > 0);

  function handleAdd(tierId: string) {
    const tier = pkg.tiers.find((t) => t.id === tierId)!;
    const newQty = (localQty[tierId] || 0) + 1;
    setLocalQty((prev) => ({ ...prev, [tierId]: newQty }));
    upsertItem(
      { packageId: pkg.id, tierId, packageName: pkg.name, tierName: tier.label, unitPriceLkr: tier.priceLkr },
      newQty
    );
  }

  function handleDecrement(tierId: string) {
    const tier = pkg.tiers.find((t) => t.id === tierId)!;
    const newQty = Math.max(0, (localQty[tierId] || 0) - 1);
    setLocalQty((prev) => ({ ...prev, [tierId]: newQty }));
    upsertItem(
      { packageId: pkg.id, tierId, packageName: pkg.name, tierName: tier.label, unitPriceLkr: tier.priceLkr },
      newQty
    );
  }

  return (
    <div className={`relative flex flex-col rounded-3xl border bg-white p-6 transition-all duration-300 ${
      hasAnyInCart ? "border-teal shadow-[0_0_0_1px_rgba(58,175,169,0.3)] shadow-teal/5" : "border-deep/10 hover:border-deep/20"
    }`}>
      {hasAnyInCart && (
        <span className="absolute top-4 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-teal">
          <Check className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
        </span>
      )}

      <div className="mb-4 flex-1">
        <p className="font-display font-semibold text-deep leading-snug mb-1 pr-8">{pkg.name}</p>
        <div className="flex items-center gap-1.5 text-xs text-deep/45 mb-3">
          <CalendarDays className="h-3.5 w-3.5" />
          <span>{pkg.date}</span>
        </div>
        <div className="flex items-start gap-1.5 text-xs text-deep/50 bg-deep/[0.03] rounded-xl px-3 py-2">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-teal/60" />
          <span>{pkg.remark}</span>
        </div>
      </div>

      <div className="space-y-2.5 mt-4 pt-4 border-t border-deep/8">
        {pkg.tiers.map((tier) => {
          const qty = localQty[tier.id] || 0;
          return (
            <div key={tier.id} className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-medium text-deep truncate">{tier.label}</p>
                <p className={`text-sm font-semibold ${tier.priceLkr === 0 ? "text-teal" : "text-deep/70"}`}>
                  {formatLKR(tier.priceLkr)}
                </p>
              </div>

              {qty === 0 ? (
                <button
                  onClick={() => handleAdd(tier.id)}
                  className="flex items-center gap-1.5 rounded-full bg-deep px-3.5 py-1.5 text-xs font-medium text-paper hover:bg-deep/85 transition-colors shrink-0"
                >
                  <Plus className="h-3 w-3" />
                  Add
                </button>
              ) : (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleDecrement(tier.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-deep/15 hover:bg-deep/5 transition-colors"
                  >
                    <Minus className="h-3 w-3 text-deep/60" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold text-deep">{qty}</span>
                  <button
                    onClick={() => handleAdd(tier.id)}
                    disabled={qty >= 10}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-teal bg-teal/10 hover:bg-teal/20 transition-colors disabled:opacity-30"
                  >
                    <Plus className="h-3 w-3 text-teal" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function PackagesSection() {
  return (
    <section className="relative w-full bg-paper py-12 md:py-16 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-teal/[0.04] to-transparent pointer-events-none" />

      <SectionHeading
        eyebrow="Packages"
        title="Choose your congress experience"
        subtitle="Select the events you'd like to attend. Add multiple packages and check out in one payment."
        align="center"
        className="relative mx-auto mb-10"
      />

      <div className="relative max-w-5xl mx-auto grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {PACKAGES.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>
    </section>
  );
}
