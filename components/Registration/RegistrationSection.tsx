"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, AlertCircle, LogIn, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import StepProgress from "./StepProgress";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { TextInput, PasswordInput } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

type AuthMode = "choose" | "login" | "register";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  organization: string;
}

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -60 : 60, opacity: 0 }),
};

export default function RegistrationSection() {
  const router = useRouter();
  const [authMode, setAuthMode] = useState<AuthMode>("choose");
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    organization: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ── Login state ───────────────────────────────────────────────
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error ?? "Invalid email or password.");
        return;
      }
      router.push("/checkout");
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  }

  const goNext = () => { setDirection(1); setStep((s) => Math.min(s + 1, 2)); };
  const goBack = () => { setError(""); setDirection(-1); setStep((s) => Math.max(s - 1, 0)); };

  const passwordsMatch = form.password === form.confirmPassword;

  const canProceed =
    (step === 0 &&
      form.firstName.trim() !== "" &&
      form.lastName.trim() !== "" &&
      form.email.trim() !== "" &&
      form.password.length >= 8 &&
      passwordsMatch) ||
    step === 1 ||
    step === 2;

  async function handleRegister() {
    setError("");
    setLoading(true);
    try {
      const regRes = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          firstName: form.firstName,
          lastName: form.lastName,
          organization: form.organization || undefined,
        }),
      });
      const regData = await regRes.json();
      if (!regRes.ok) {
        setError(regData.error ?? "Registration failed. Please try again.");
        return;
      }

      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      if (!loginRes.ok) {
        setError("Account created but sign-in failed. Please log in manually.");
        return;
      }

      setDirection(1);
      setStep(2);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="register"
      className="relative w-full bg-paper py-12 md:py-16 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-teal/[0.04] to-transparent pointer-events-none" />

      <SectionHeading
        eyebrow="Registration"
        title="Create your account"
        subtitle="Set up your account to complete your package checkout."
        align="center"
        className="relative mx-auto mb-10"
      />

      {/* ── Gate + login ───────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {authMode !== "register" && (
          <motion.div
            key={authMode}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-xl mx-auto mb-4"
          >
            <GlassCard className="p-8 md:p-12">
              {authMode === "choose" && (
                <>
                  <h3 className="font-display font-semibold text-xl text-deep mb-2">
                    Do you have an account?
                  </h3>
                  <p className="text-sm text-deep/55 mb-8">
                    Sign in to continue to checkout, or create a new account to register.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setAuthMode("login")}
                      className="text-left rounded-2xl border border-deep/10 hover:border-teal/50 bg-white hover:bg-teal/[0.03] p-6 transition-all duration-300 group"
                    >
                      <LogIn className="h-6 w-6 mb-4 text-deep/40 group-hover:text-teal transition-colors" strokeWidth={1.75} />
                      <p className="font-medium text-deep mb-1">Sign in</p>
                      <p className="text-sm text-deep/55">I already have an account</p>
                    </button>
                    <button
                      onClick={() => setAuthMode("register")}
                      className="text-left rounded-2xl border border-teal bg-teal/[0.06] shadow-[0_0_0_1px_rgba(58,175,169,0.3)] p-6 transition-all duration-300"
                    >
                      <UserPlus className="h-6 w-6 mb-4 text-teal" strokeWidth={1.75} />
                      <p className="font-medium text-deep mb-1">Create account</p>
                      <p className="text-sm text-deep/55">New to the Congress</p>
                    </button>
                  </div>
                </>
              )}

              {authMode === "login" && (
                <>
                  <button
                    onClick={() => { setLoginError(""); setAuthMode("choose"); }}
                    className="text-sm text-deep/50 hover:text-deep transition-colors mb-6 inline-flex items-center gap-1"
                  >
                    ← Back
                  </button>
                  <h3 className="font-display font-semibold text-xl text-deep mb-2">
                    Welcome back
                  </h3>
                  <p className="text-sm text-deep/55 mb-6">Sign in to continue to checkout.</p>
                  <form onSubmit={handleLogin} className="space-y-4" noValidate>
                    <TextInput
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Email address"
                      type="email"
                      autoComplete="email"
                      required
                    />
                    <PasswordInput
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Password"
                      autoComplete="current-password"
                    />
                    <div className="flex justify-end">
                      <Link
                        href="/forgot-password"
                        className="text-xs text-teal hover:underline font-medium"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    {loginError && (
                      <div className="flex items-start gap-2 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                        <AlertCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                        <p className="text-sm text-red-600">{loginError}</p>
                      </div>
                    )}
                    <Button type="submit" disabled={loginLoading} className="w-full py-3">
                      {loginLoading ? "Signing in…" : "Sign in"}
                    </Button>
                  </form>
                  <p className="mt-5 text-xs text-deep/40 text-center">
                    Don&apos;t have an account?{" "}
                    <button onClick={() => setAuthMode("register")} className="text-teal hover:underline font-medium">
                      Register here
                    </button>
                  </p>
                </>
              )}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Multi-step registration form ───────────────────────── */}
      <AnimatePresence>
        {authMode === "register" && (
          <motion.div
            key="register-flow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {step < 2 && (
              <div className="flex items-center justify-center mb-8">
                <button
                  onClick={() => { setError(""); setAuthMode("choose"); }}
                  className="text-sm text-deep/50 hover:text-deep transition-colors inline-flex items-center gap-1"
                >
                  ← Already have an account? Sign in
                </button>
              </div>
            )}

            <StepProgress current={step} />

            <div className="relative max-w-xl mx-auto">
              <GlassCard className="p-8 md:p-12 min-h-[380px] flex flex-col overflow-hidden">
                <div className="flex-1">
                  <AnimatePresence mode="wait" custom={direction}>

                    {/* ── Step 0: Personal details ──────────────── */}
                    {step === 0 && (
                      <motion.div
                        key="step-0"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter" animate="center" exit="exit"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <h3 className="font-display font-semibold text-xl text-deep mb-6">
                          Create your account
                        </h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <TextInput
                              value={form.firstName}
                              onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                              placeholder="First name"
                              autoComplete="given-name"
                            />
                            <TextInput
                              value={form.lastName}
                              onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                              placeholder="Last name"
                              autoComplete="family-name"
                            />
                          </div>
                          <TextInput
                            value={form.email}
                            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                            placeholder="Email address"
                            type="email"
                            autoComplete="email"
                          />
                          <PasswordInput
                            value={form.password}
                            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                            placeholder="Password (min. 8 characters)"
                            autoComplete="new-password"
                          />
                          <div className="relative">
                            <PasswordInput
                              value={form.confirmPassword}
                              onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))}
                              placeholder="Re-enter password"
                              autoComplete="new-password"
                            />
                            {form.confirmPassword && !passwordsMatch && (
                              <p className="mt-1.5 text-xs text-red-500 pl-1">Passwords do not match</p>
                            )}
                            {form.confirmPassword && passwordsMatch && form.password.length >= 8 && (
                              <p className="mt-1.5 text-xs text-teal pl-1">✓ Passwords match</p>
                            )}
                          </div>
                          <TextInput
                            value={form.organization}
                            onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))}
                            placeholder="Organization (optional)"
                            autoComplete="organization"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* ── Step 1: Review ────────────────────────── */}
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter" animate="center" exit="exit"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <h3 className="font-display font-semibold text-xl text-deep mb-6">
                          Confirm your details
                        </h3>
                        <dl className="space-y-4">
                          {[
                            { label: "Name", value: `${form.firstName} ${form.lastName}`.trim() || "—" },
                            { label: "Email", value: form.email || "—" },
                            { label: "Organization", value: form.organization || "—" },
                          ].map((row) => (
                            <div key={row.label} className="flex items-center justify-between border-b border-deep/10 pb-4">
                              <dt className="text-sm text-deep/55">{row.label}</dt>
                              <dd className="font-medium text-deep">{row.value}</dd>
                            </div>
                          ))}
                        </dl>

                        {error && (
                          <div className="flex items-start gap-2 mt-4 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                            <AlertCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                            <p className="text-sm text-red-600">{error}</p>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* ── Step 2: Account created ───────────────── */}
                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter" animate="center" exit="exit"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="text-center flex flex-col items-center justify-center h-full py-6"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 mb-6">
                          <Check className="h-6 w-6 text-teal" />
                        </span>
                        <h3 className="font-display font-semibold text-xl text-deep mb-2">
                          Account created!
                        </h3>
                        <p className="text-deep/60 max-w-sm mb-8">
                          Your account is ready. Proceed to checkout to complete your package registration.
                        </p>
                        <Button onClick={() => router.push("/checkout")} className="px-8">
                          Go to checkout →
                        </Button>
                        <button
                          type="button"
                          onClick={() => router.push("/")}
                          className="mt-4 text-xs font-medium text-deep/50 hover:text-deep hover:underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          I&apos;ll pay later
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Nav buttons (steps 0–1) */}
                {step < 2 && (
                  <div className="flex items-center justify-between mt-10 pt-6 border-t border-deep/10">
                    <button
                      onClick={goBack}
                      disabled={step === 0}
                      className="text-sm font-medium text-deep/60 disabled:opacity-0 hover:text-deep transition-colors"
                    >
                      ← Back
                    </button>

                    {step === 0 && (
                      <Button onClick={goNext} disabled={!canProceed} className="px-6 py-3 text-sm">
                        Continue
                      </Button>
                    )}

                    {step === 1 && (
                      <Button onClick={handleRegister} disabled={loading} className="px-6 py-3 text-sm">
                        {loading ? "Creating account…" : "Create account"}
                      </Button>
                    )}
                  </div>
                )}
              </GlassCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
