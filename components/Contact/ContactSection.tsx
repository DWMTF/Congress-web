"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  ArrowRight,
  Check,
  Loader2,
  Building2,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextInput } from "@/components/ui/FormField";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import Footer from "@/components/Footer";
import type { SiteSettingsData } from "@/sanity/lib/queries";

interface ContactSectionProps {
  settings?: SiteSettingsData | null;
  heading?: {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    cardEyebrow?: string;
  };
  hideFooter?: boolean;
}

export default function ContactSection({
  settings,
  heading,
  hideFooter = false,
}: ContactSectionProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const organizationName = settings?.organizationName;
  const contactAddress = settings?.contactAddress;
  const contactEmail = settings?.contactEmail;
  const contactPhone = settings?.contactPhone;
  const mapQuery = settings?.mapLocationQuery;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const trimmed = email.trim();
    if (!trimmed) {
      setErrorMessage("Please enter an email address.");
      return;
    }

    if (!trimmed.includes("@") || !trimmed.includes(".")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Unable to subscribe. Please try again.");
        return;
      }

      setSubscribed(true);
      setEmail("");
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    { icon: Instagram, url: settings?.instagramUrl, label: "Instagram" },
    { icon: Facebook, url: settings?.facebookUrl, label: "Facebook" },
    { icon: Twitter, url: settings?.twitterUrl, label: "X (Twitter)" },
    { icon: Linkedin, url: settings?.linkedinUrl, label: "LinkedIn" },
  ].filter((s) => Boolean(s.url));

  return (
    <section id="contact" className="relative w-full bg-paper pt-16 md:pt-20">
      <div className="px-6">
        {(heading?.eyebrow || heading?.title) && (
          <MotionReveal>
            <SectionHeading
              eyebrow={heading.eyebrow || ""}
              title={heading.title || ""}
              subtitle={heading.subtitle}
              align="center"
              className="mx-auto mb-10 md:mb-12"
            />
          </MotionReveal>
        )}

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 mb-14 md:mb-16">
          {/* Contact card */}
          <MotionReveal>
            <GlassCard className="h-full p-8 md:p-10 border border-deep/10 hover:border-teal/35">
              {heading?.cardEyebrow && (
                <p className="eyebrow text-teal mb-6">{heading.cardEyebrow}</p>
              )}
              <dl className="space-y-5">
                {organizationName && (
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-deep/50 mb-0.5">
                        Organization
                      </dt>
                      <dd className="text-deep font-semibold">{organizationName}</dd>
                    </div>
                  </div>
                )}

                {contactAddress && (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-deep/50 mb-0.5">
                        Location
                      </dt>
                      <dd className="text-deep font-medium whitespace-pre-line">
                        {contactAddress}
                      </dd>
                    </div>
                  </div>
                )}

                {contactEmail && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-deep/50 mb-0.5">
                        Email
                      </dt>
                      <dd className="text-deep font-medium">
                        <a
                          href={`mailto:${contactEmail}`}
                          className="hover:underline hover:text-teal transition-colors"
                        >
                          {contactEmail}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}

                {contactPhone && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-deep/50 mb-0.5">
                        Phone / WhatsApp
                      </dt>
                      <dd className="text-deep font-medium">
                        {contactPhone.includes("X") ? (
                          <span>{contactPhone}</span>
                        ) : (
                          <a
                            href={`tel:${contactPhone}`}
                            className="hover:underline hover:text-teal transition-colors"
                          >
                            {contactPhone}
                          </a>
                        )}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>

              {socialLinks.length > 0 && (
                <div className="flex items-center gap-3 mt-8 pt-6 border-t border-deep/10">
                  {socialLinks.map(({ icon: Icon, url, label }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-deep/15 text-deep/70 hover:text-teal hover:border-teal/50 hover:-translate-y-0.5 hover:shadow-md hover:shadow-teal/15 transition-all duration-200"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </GlassCard>
          </MotionReveal>

          {/* Newsletter + map */}
          <MotionReveal delay={0.08} className="flex flex-col gap-6">
            <GlassCard className="p-8 md:p-10 border border-deep/10 hover:border-teal/35">
              {settings?.newsletterEyebrow && (
                <p className="eyebrow text-teal mb-4">
                  {settings.newsletterEyebrow}
                </p>
              )}
              {settings?.newsletterDescription && (
                <p className="text-deep/65 mb-6">
                  {settings.newsletterDescription}
                </p>
              )}

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="flex items-center gap-3 p-4 bg-teal/10 border border-teal/25 rounded-2xl text-deep"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-teal text-paper shrink-0">
                    <span className="animate-pulse-ring absolute inset-0 rounded-full bg-teal" />
                    <Check className="relative h-4 w-4" />
                  </span>
                  <p className="text-sm font-medium">
                    {settings?.newsletterSuccessMessage || "Thank you for subscribing."}
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <form onSubmit={handleSubmit} className="flex gap-3">
                    <TextInput
                      type="email"
                      required
                      disabled={loading}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage("");
                      }}
                      placeholder="you@email.com"
                      className="flex-1 min-w-0 rounded-full"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      aria-label="Subscribe"
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-deep text-paper hover:bg-deep/90 hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </button>
                  </form>
                  {errorMessage && (
                    <p className="text-xs text-red-600 font-medium pl-3 animate-in fade-in duration-150">
                      {errorMessage}
                    </p>
                  )}
                </div>
              )}
            </GlassCard>

            {mapQuery && (
              <div className="flex-1 rounded-[2rem] overflow-hidden min-h-[200px] border border-deep/10 hover:border-teal/35 transition-colors">
                <iframe
                  title="Location map"
                  className="w-full h-full grayscale-[20%] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                  style={{ minHeight: 200 }}
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    mapQuery
                  )}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
                />
              </div>
            )}
          </MotionReveal>
        </div>
      </div>

      {!hideFooter && <Footer settings={settings} />}
    </section>
  );
}
