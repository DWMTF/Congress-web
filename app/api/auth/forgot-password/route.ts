/**
 * POST /api/auth/forgot-password
 * Generates a Supabase recovery token_hash and sends a branded Resend email.
 * Body: { email }
 */

import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getPublicBaseUrl, getRequestMeta, isSupabaseServiceError } from "@/lib/auth/request";
import { sendPasswordResetEmail } from "@/lib/email";
import { logger } from "@/lib/logger";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GENERIC_SUCCESS_MESSAGE =
  "If an account exists with that email, we have sent password reset instructions.";

const IP_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_IP = 5;
const EMAIL_COOLDOWN_MS = 60 * 1000;

// Fallback in-memory limiters used if public.system_logs is unavailable in the DB
const ipRequestTimestamps = new Map<string, number[]>();
const emailLastSentAt = new Map<string, number>();

export async function POST(req: NextRequest) {
  const { ip, ua } = getRequestMeta(req);
  const now = Date.now();

  let body: { email?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const service = createServiceClient();

  // ── Per-IP burst protection ─────────────────────────────────
  if (ip !== "unknown") {
    const recentMemory = (ipRequestTimestamps.get(ip) ?? []).filter(
      (ts) => now - ts < IP_WINDOW_MS
    );
    let ipExceeded = recentMemory.length >= MAX_REQUESTS_PER_IP;

    if (!ipExceeded) {
      try {
        const windowStart = new Date(now - IP_WINDOW_MS).toISOString();
        const { count, error: dbErr } = await service
          .from("system_logs")
          .select("id", { count: "exact", head: true })
          .eq("event", "AUTH_PASSWORD_RESET_REQUESTED")
          .eq("ip_address", ip)
          .gte("created_at", windowStart);

        if (!dbErr && (count ?? 0) >= MAX_REQUESTS_PER_IP) {
          ipExceeded = true;
        }
      } catch {
        // Fallback to in-memory counter already evaluated above
      }
    }

    if (ipExceeded) {
      await logger.system.warn(
        "AUTH_PASSWORD_RESET_RATE_LIMITED",
        "IP rate limit exceeded for password reset",
        { metadata: { email }, ipAddress: ip, userAgent: ua }
      );
      return NextResponse.json(
        { error: "Too many reset requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    recentMemory.push(now);
    ipRequestTimestamps.set(ip, recentMemory);
  }

  await logger.system.info(
    "AUTH_PASSWORD_RESET_REQUESTED",
    `Password reset requested for ${email}`,
    { metadata: { email }, ipAddress: ip, userAgent: ua }
  );

  // ── Per-email cooldown (silent 200 to prevent enumeration) ────
  const lastSentMem = emailLastSentAt.get(email) ?? 0;
  if (now - lastSentMem < EMAIL_COOLDOWN_MS) {
    return NextResponse.json({ message: GENERIC_SUCCESS_MESSAGE });
  }

  try {
    const cooldownStart = new Date(now - EMAIL_COOLDOWN_MS).toISOString();
    const { count, error: dbErr } = await service
      .from("system_logs")
      .select("id", { count: "exact", head: true })
      .eq("event", "AUTH_PASSWORD_RESET_SENT")
      .contains("metadata", { email })
      .gte("created_at", cooldownStart);

    if (!dbErr && (count ?? 0) > 0) {
      return NextResponse.json({ message: GENERIC_SUCCESS_MESSAGE });
    }
  } catch {
    // Fallback to in-memory cooldown already checked above
  }

  // ── Generate recovery token via Supabase Admin API ──────────
  const { data, error } = await service.auth.admin.generateLink({
    type: "recovery",
    email,
  });

  if (error && isSupabaseServiceError(error)) {
    await logger.system.error(
      "AUTH_PASSWORD_RESET_SERVICE_ERROR",
      `Authentication service unreachable during password reset for ${email}`,
      {
        metadata: { email, status: error.status ?? null, reason: error.message },
        ipAddress: ip,
        userAgent: ua,
      }
    );
    return NextResponse.json(
      { error: "Authentication service is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  if (error || !data?.properties?.hashed_token) {
    // Return generic 200 even if account does not exist to prevent email enumeration
    await logger.system.info(
      "AUTH_PASSWORD_RESET_SKIPPED",
      `Password reset skipped for ${email}`,
      { metadata: { email, reason: error?.message ?? "No token generated" }, ipAddress: ip, userAgent: ua }
    );
    return NextResponse.json({ message: GENERIC_SUCCESS_MESSAGE });
  }

  const baseUrl = getPublicBaseUrl(req);
  const resetUrl = `${baseUrl}/reset-password?token_hash=${encodeURIComponent(
    data.properties.hashed_token
  )}`;
  const firstName =
    typeof data.user?.user_metadata?.first_name === "string"
      ? data.user.user_metadata.first_name
      : undefined;

  try {
    await sendPasswordResetEmail({ to: email, firstName, resetUrl });
  } catch (mailError) {
    const reason = mailError instanceof Error ? mailError.message : "Email send failed";
    await logger.system.error(
      "AUTH_PASSWORD_RESET_EMAIL_FAILED",
      `Failed to deliver password reset email to ${email}`,
      { metadata: { email, reason }, ipAddress: ip, userAgent: ua }
    );
    return NextResponse.json(
      { error: "Unable to send reset email right now. Please try again later." },
      { status: 500 }
    );
  }

  emailLastSentAt.set(email, Date.now());

  await logger.system.info(
    "AUTH_PASSWORD_RESET_SENT",
    `Password reset email sent to ${email}`,
    { metadata: { userId: data.user?.id, email }, ipAddress: ip, userAgent: ua }
  );

  return NextResponse.json({ message: GENERIC_SUCCESS_MESSAGE });
}
