import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react";
import type { SiteSettingsData } from "@/sanity/lib/queries";

interface FooterProps {
  settings?: SiteSettingsData | null;
}

export default function Footer({ settings }: FooterProps) {
  const organizationName = settings?.organizationName || settings?.title || "";
  const copyrightText =
    settings?.registrationNumber &&
    settings?.footerCopyright?.includes("[Registration Number]")
      ? settings.footerCopyright.replace(
          "[Registration Number]",
          settings.registrationNumber
        )
      : settings?.footerCopyright || "";

  const socialLinks = [
    { icon: Instagram, url: settings?.instagramUrl, label: "Instagram" },
    { icon: Facebook, url: settings?.facebookUrl, label: "Facebook" },
    { icon: Twitter, url: settings?.twitterUrl, label: "X (Twitter)" },
    { icon: Linkedin, url: settings?.linkedinUrl, label: "LinkedIn" },
  ].filter((s) => Boolean(s.url));

  return (
    <footer className="relative border-t border-deep/10 bg-paper py-10 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src={settings?.logoUrl || "/images/wmtf.png"}
              alt={organizationName || "Logo"}
              width={32}
              height={32}
              className="h-8 w-8 object-contain shrink-0"
            />
            <div>
              {organizationName && (
                <p className="font-display font-semibold text-sm text-deep">
                  {organizationName}
                </p>
              )}
              {settings?.footerSubtitle && (
                <p className="text-xs text-deep/55 mt-0.5">
                  {settings.footerSubtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-deep/65">
            <Link href="/about" className="hover:text-teal transition-colors">
              About Us
            </Link>
            <Link href="/projects" className="hover:text-teal transition-colors">
              Our Projects
            </Link>
            <Link href="/gallery" className="hover:text-teal transition-colors">
              Gallery
            </Link>
            <Link href="/governance" className="hover:text-teal transition-colors">
              Governance
            </Link>
            <Link
              href="/congress"
              className="hover:text-teal text-deep font-medium transition-colors"
            >
              Blue Mind Congress 2027
            </Link>
            <Link href="/sponsorship" className="hover:text-teal transition-colors">
              Sponsorship
            </Link>
            <Link href="/press" className="hover:text-teal transition-colors">
              Press
            </Link>
            <Link href="/register" className="hover:text-teal transition-colors">
              Register
            </Link>
            <Link href="/contact" className="hover:text-teal transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

        {(copyrightText || socialLinks.length > 0) && (
          <div className="border-t border-deep/10 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {copyrightText && (
              <p className="text-xs md:text-sm text-deep/55 leading-relaxed max-w-4xl">
                {copyrightText}
              </p>
            )}

            {socialLinks.length > 0 && (
              <div className="flex items-center gap-2.5 shrink-0">
                {socialLinks.map(({ icon: Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-deep/15 text-deep/65 hover:text-teal hover:border-teal/50 hover:-translate-y-0.5 hover:shadow-md hover:shadow-teal/15 transition-all duration-200"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </footer>
  );
}
