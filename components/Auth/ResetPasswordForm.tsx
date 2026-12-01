"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { PasswordInput } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenHash = searchParams.get("token_hash") ?? "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token_hash: tokenHash, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Unable to reset password. Please request a new link.");
        return;
      }

      router.push("/login?reset=success");
      router.refresh();
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!tokenHash) {
    return (
      <GlassCard className="w-full max-w-md p-8 md:p-12">
        <h1 className="font-display font-semibold text-2xl text-deep mb-2">
          Invalid reset link
        </h1>
        <p className="text-deep/60 text-sm mb-6 leading-relaxed">
          This password reset link is missing a verification token or is incomplete. Please request a new reset link.
        </p>
        <Link
          href="/forgot-password"
          className="inline-flex w-full items-center justify-center rounded-full font-medium px-8 py-3 bg-deep text-paper hover:bg-deep/90 transition-colors text-sm"
        >
          Request new reset link
        </Link>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="w-full max-w-md p-8 md:p-12">
      <h1 className="font-display font-semibold text-2xl text-deep mb-2">
        Choose a new password
      </h1>
      <p className="text-deep/60 text-sm mb-8">
        Enter a new password of at least 8 characters for your Congress account.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <PasswordInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="New password (min. 8 characters)"
          autoComplete="new-password"
          minLength={8}
          required
        />
        <PasswordInput
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm new password"
          autoComplete="new-password"
          minLength={8}
          required
        />

        {error && (
          <p className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3">{error}</p>
        )}

        <Button type="submit" disabled={loading} className="w-full py-3">
          {loading ? "Updating password…" : "Update password"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-deep/50 text-center">
        Need a new link?{" "}
        <Link href="/forgot-password" className="text-teal hover:underline font-medium">
          Request another reset email
        </Link>
      </p>
    </GlassCard>
  );
}
