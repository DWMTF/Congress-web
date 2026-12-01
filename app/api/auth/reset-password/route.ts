/**
 * POST /api/auth/reset-password
 * Verifies a Supabase recovery token_hash, updates the password, and revokes sessions.
 * Body: { token_hash, password }
 */

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  RECOVERY_COOKIE_NAME,
  createRecoveryProof,
  getRequestMeta,
  isSupabaseServiceError,
  verifyRecoveryProof,
} from "@/lib/auth/request";
import { logger } from "@/lib/logger";

const MIN_PASSWORD_LENGTH = 8;

export async function POST(req: NextRequest) {
  const { ip, ua } = getRequestMeta(req);

  let body: { token_hash?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const tokenHash =
    typeof body.token_hash === "string" ? body.token_hash.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!tokenHash) {
    return NextResponse.json(
      { error: "Reset token is missing. Please request a new reset link." },
      { status: 400 }
    );
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return NextResponse.json(
      { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const supabase = await createClient();

  // If verifyOtp already succeeded on an earlier attempt whose updateUser failed
  // (e.g. same_password), allow retrying with the signed recovery cookie.
  let verifiedUser: { id: string; email?: string } | null = null;
  const recoveryCookie = req.cookies.get(RECOVERY_COOKIE_NAME)?.value;
  if (recoveryCookie) {
    const { data: currentData } = await supabase.auth.getUser();
    if (currentData.user && verifyRecoveryProof(recoveryCookie, currentData.user.id)) {
      verifiedUser = currentData.user;
    }
  }

  if (!verifiedUser) {
    // Verify the single-use recovery token only upon form submission so email
    // link scanners pre-fetching the GET page cannot invalidate the token.
    const { data: verifyData, error: verifyError } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: "recovery",
    });

    if (verifyError || !verifyData.user) {
      if (isSupabaseServiceError(verifyError)) {
        await logger.system.error(
          "AUTH_PASSWORD_RESET_SERVICE_ERROR",
          "Authentication service unreachable while verifying recovery token",
          {
            metadata: { status: verifyError?.status ?? null, reason: verifyError?.message },
            ipAddress: ip,
            userAgent: ua,
          }
        );
        return NextResponse.json(
          { error: "Authentication service is temporarily unavailable. Please try again later." },
          { status: 503 }
        );
      }

      await logger.system.warn(
        "AUTH_PASSWORD_RESET_FAILED",
        "Invalid or expired password reset token",
        {
          metadata: { reason: verifyError?.message ?? "Verification failed" },
          ipAddress: ip,
          userAgent: ua,
        }
      );
      return NextResponse.json(
        { error: "This reset link is invalid or has expired. Please request a new one." },
        { status: 400 }
      );
    }

    verifiedUser = verifyData.user;
  }

  const { error: updateError } = await supabase.auth.updateUser({ password });

  if (updateError) {
    const isSamePassword =
      updateError.code === "same_password" ||
      updateError.message.toLowerCase().includes("different from the old password");

    await logger.system.warn(
      "AUTH_PASSWORD_RESET_FAILED",
      `Failed to update password for user ${verifiedUser.id}`,
      {
        metadata: { userId: verifiedUser.id, reason: updateError.message },
        ipAddress: ip,
        userAgent: ua,
      }
    );

    const response = NextResponse.json(
      {
        error: isSamePassword
          ? "Your new password must be different from your current password."
          : updateError.message || "Could not update password. Please try again.",
      },
      { status: 400 }
    );

    // Keep recovery verified in an HTTP-only signed cookie so the user can fix
    // their password and re-submit without failing on the consumed token_hash.
    response.cookies.set(RECOVERY_COOKIE_NAME, createRecoveryProof(verifiedUser.id), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/api/auth/reset-password",
      maxAge: 600,
    });
    return response;
  }

  // Revoke all active sessions globally so old sessions cannot persist.
  await supabase.auth.signOut();

  await logger.system.info(
    "AUTH_PASSWORD_RESET_COMPLETED",
    `Password reset completed for user ${verifiedUser.id}`,
    {
      metadata: { userId: verifiedUser.id, email: verifiedUser.email },
      ipAddress: ip,
      userAgent: ua,
    }
  );

  const response = NextResponse.json({
    message: "Your password has been updated. You can now sign in.",
  });
  response.cookies.delete({
    name: RECOVERY_COOKIE_NAME,
    path: "/api/auth/reset-password",
  });
  return response;
}
