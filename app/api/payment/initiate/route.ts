/**
 * POST /api/payment/initiate
 * Saves selected packages and creates an OnePay checkout link.
 * Body: { registrationId, items: CartItem[] }
 * Returns: { redirectUrl }
 */

import { NextRequest, NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";
import { createCheckoutLink, generateReference } from "@/lib/payment/onepay";
import type { CartItem } from "@/lib/cart/types";

function ipFrom(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  const ip = ipFrom(req);
  const ua = req.headers.get("user-agent") ?? "";

  // ── Auth guard ────────────────────────────────────────────────
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { registrationId: string; items: CartItem[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { registrationId, items } = body;

  if (!registrationId) {
    return NextResponse.json({ error: "registrationId is required" }, { status: 400 });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "At least one package must be selected" }, { status: 400 });
  }

  // ── Validate items ────────────────────────────────────────────
  for (const item of items) {
    if (!item.packageId || !item.tierId || !item.packageName || !item.tierName) {
      return NextResponse.json({ error: "Invalid cart item" }, { status: 400 });
    }
    if (typeof item.quantity !== "number" || item.quantity < 1 || item.quantity > 10) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
    }
    if (typeof item.unitPriceLkr !== "number" || item.unitPriceLkr < 0) {
      return NextResponse.json({ error: "Invalid price" }, { status: 400 });
    }
  }

  const service = createServiceClient();

  // ── Load registration ─────────────────────────────────────────
  const { data: reg, error: regError } = await service
    .from("registrations")
    .select("*")
    .eq("id", registrationId)
    .eq("user_id", user.id)
    .single();

  if (regError || !reg) {
    await logger.warn("PAYMENT_INITIATE", "Registration not found or not owned by user", {
      registrationId,
      metadata: { userId: user.id },
      ipAddress: ip,
      userAgent: ua,
    });
    return NextResponse.json({ error: "Registration not found" }, { status: 404 });
  }

  if (reg.status === "confirmed") {
    return NextResponse.json({ error: "This registration is already paid" }, { status: 409 });
  }

  // ── Calculate total ───────────────────────────────────────────
  const totalLkr = items.reduce((sum, item) => sum + item.unitPriceLkr * item.quantity, 0);

  // ── Save package selections (idempotent) ──────────────────────
  await service.from("registration_packages").delete().eq("registration_id", registrationId);

  const { error: pkgError } = await service.from("registration_packages").insert(
    items.map((item) => ({
      registration_id: registrationId,
      package_id: item.packageId,
      tier_id: item.tierId,
      package_name: item.packageName,
      tier_name: item.tierName,
      quantity: item.quantity,
      unit_price_lkr: item.unitPriceLkr,
    }))
  );

  if (pkgError) {
    await logger.error("PAYMENT_INITIATE", "Failed to save registration packages", {
      registrationId,
      metadata: { error: pkgError.message },
      ipAddress: ip,
      userAgent: ua,
    });
    return NextResponse.json({ error: "Could not save package selection" }, { status: 500 });
  }

  // ── Update registration total ─────────────────────────────────
  await service
    .from("registrations")
    .update({ amount_lkr: totalLkr })
    .eq("id", registrationId);

  // ── Build redirect URL ────────────────────────────────────────
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const reference = generateReference();
  const redirectUrl = `${baseUrl}/payment/callback?ref=${reference}`;

  // ── Create payment record ─────────────────────────────────────
  const { data: payment, error: paymentError } = await service
    .from("payments")
    .insert({
      registration_id: registrationId,
      reference,
      amount_lkr: totalLkr,
      currency: "LKR",
      status: "initiated",
    })
    .select("id")
    .single();

  if (paymentError || !payment) {
    await logger.error("PAYMENT_INITIATE", "Failed to create payment record", {
      registrationId,
      metadata: { error: paymentError?.message },
      ipAddress: ip,
      userAgent: ua,
    });
    return NextResponse.json({ error: "Could not initiate payment" }, { status: 500 });
  }

  await logger.info("PAYMENT_INITIATE", "Payment record created, calling OnePay", {
    paymentId: payment.id,
    registrationId,
    metadata: { reference, totalLkr, itemCount: items.length },
    ipAddress: ip,
    userAgent: ua,
  });

  // ── Call OnePay ───────────────────────────────────────────────
  let checkoutResult;
  try {
    checkoutResult = await createCheckoutLink({
      reference,
      amount: totalLkr,
      customerFirstName: reg.first_name,
      customerLastName: reg.last_name,
      customerEmail: reg.email,
      customerPhone: "+94000000000",
      redirectUrl,
      additionalData: `registrationId:${registrationId}`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);

    await logger.error("PAYMENT_INITIATE", "OnePay checkout link creation failed", {
      paymentId: payment.id,
      registrationId,
      metadata: { error: message, reference },
      ipAddress: ip,
      userAgent: ua,
    });

    await service.from("payments").update({ status: "failed" }).eq("id", payment.id);

    return NextResponse.json({ error: "Payment gateway error. Please try again." }, { status: 502 });
  }

  // ── Update payment record with gateway data ───────────────────
  await service
    .from("payments")
    .update({
      status: "pending",
      onepay_transaction_id: checkoutResult.ipgTransactionId,
      gateway_redirect_url: checkoutResult.redirectUrl,
      raw_response: checkoutResult as unknown as Record<string, unknown>,
    })
    .eq("id", payment.id);

  await logger.info("PAYMENT_INITIATE", "OnePay checkout link created successfully", {
    paymentId: payment.id,
    registrationId,
    metadata: {
      ipgTransactionId: checkoutResult.ipgTransactionId,
      reference,
      grossAmount: checkoutResult.grossAmount,
    },
    ipAddress: ip,
    userAgent: ua,
  });

  return NextResponse.json({
    redirectUrl: checkoutResult.redirectUrl,
    reference,
    paymentId: payment.id,
  });
}
