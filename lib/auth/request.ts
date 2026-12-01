import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest } from "next/server";

export const RECOVERY_COOKIE_NAME = "dwmtf_recovery";
const RECOVERY_COOKIE_TTL_MS = 10 * 60 * 1000;

/**
 * Extracts client IP address and User-Agent headers for logging and rate-limiting.
 */
export function getRequestMeta(req: NextRequest): { ip: string; ua: string } {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";
  const ua = req.headers.get("user-agent") ?? "";
  return { ip, ua };
}

/**
 * Resolves the canonical public base URL for building email links.
 */
export function getPublicBaseUrl(req: NextRequest): string {
  const base =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : req.nextUrl.origin);
  return base.replace(/\/$/, "");
}

/**
 * Returns true when a Supabase AuthError represents a network/DNS failure or
 * upstream 5xx outage rather than a normal 4xx client/token/user error.
 */
export function isSupabaseServiceError(error: {
  name?: string;
  status?: number;
  message?: string;
} | null | undefined): boolean {
  if (!error) return false;
  if (error.name === "AuthRetryableFetchError") return true;
  if (error.status === 0 || error.status === undefined || error.status >= 500) return true;
  return (error.message ?? "").toLowerCase().includes("fetch failed");
}

function getRecoverySigningSecret(): string {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "fallback-dev-secret";
}

/**
 * Signs an HTTP-only recovery proof token bound to a user ID so a user whose
 * token_hash was consumed can still retry updateUser() if password validation fails.
 */
export function createRecoveryProof(userId: string): string {
  const exp = Date.now() + RECOVERY_COOKIE_TTL_MS;
  const payload = `${userId}.${exp}`;
  const sig = createHmac("sha256", getRecoverySigningSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

/**
 * Verifies a signed recovery proof token and returns true iff it matches userId and has not expired.
 */
export function verifyRecoveryProof(token: string | undefined, userId: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [tokenUserId, expStr, sig] = parts;
  if (tokenUserId !== userId) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expectedSig = createHmac("sha256", getRecoverySigningSecret())
    .update(`${tokenUserId}.${expStr}`)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  return sigBuf.length === expectedBuf.length && timingSafeEqual(sigBuf, expectedBuf);
}
