"use client";

import { useState } from "react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { TextInput } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Unable to process request. Please try again.");
        return;
      }

      setSubmittedMessage(
        data.message ??
          "If an account exists with that email, we have sent password reset instructions."
      );
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <GlassCard className="w-full max-w-md p-8 md:p-12">
      <h1 className="font-display font-semibold text-2xl text-deep mb-2">
        Reset your password
      </h1>
      <p className="text-deep/60 text-sm mb-8">
        Enter the email address associated with your Congress account and we&apos;ll send you a reset link.
      </p>

      {submittedMessage ? (
        <div className="space-y-6">
          <div className="text-sm text-deep bg-teal/10 border border-teal/25 rounded-xl px-4 py-3.5 leading-relaxed">
            {submittedMessage}
          </div>
          <p className="text-xs text-deep/50 leading-relaxed">
            Please check your inbox and spam folder. The link is single-use and expires shortly.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full font-medium px-8 py-3 bg-deep text-paper hover:bg-deep/90 transition-colors text-sm"
            >
              Back to Sign in
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmittedMessage("");
                setError("");
              }}
              className="text-xs text-deep/50 hover:text-deep transition-colors py-1"
            >
              Try a different email address
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <TextInput
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            type="email"
            autoComplete="email"
            required
          />

          {error && (
            <p className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3">{error}</p>
          )}

          <Button type="submit" disabled={loading} className="w-full py-3">
            {loading ? "Sending link…" : "Send reset link"}
          </Button>
        </form>
      )}

      <p className="mt-6 text-sm text-deep/50 text-center">
        Remembered your password?{" "}
        <Link href="/login" className="text-teal hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </GlassCard>
  );
}
