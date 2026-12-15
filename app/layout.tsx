import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { safeSanityFetch } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY, type SiteSettingsData } from "@/sanity/lib/queries";
import { CartProvider } from "@/lib/cart/context";
import CartShell from "@/components/Cart/CartShell";
import { MotionAppProvider } from "@/components/ui/MotionPrimitives";
import BlueMindCursorLayer from "@/components/ui/BlueMindCursorLayer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await safeSanityFetch<SiteSettingsData>(
    SITE_SETTINGS_QUERY,
    {},
    ["siteSettings"]
  );

  const title =
    settings?.organizationName ||
    settings?.title ||
    "Deraniyagala Water Mountain Tourism Foundation";
  const favicon = settings?.faviconUrl || "/images/wmtf.ico";
  const logo = settings?.logoUrl || "/images/wmtf.png";

  return {
    title: {
      default: title,
      template: `%s — ${title}`,
    },
    description: title,
    icons: {
      icon: [
        { url: favicon },
        { url: "/images/wmtf.ico", sizes: "any" },
      ],
      apple: [
        { url: logo },
        { url: "/images/wmtf.png" },
      ],
      shortcut: [favicon],
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionAppProvider>
          <BlueMindCursorLayer />
          <CartProvider>
            {children}
            <CartShell />
          </CartProvider>
        </MotionAppProvider>
      </body>
    </html>
  );
}
