"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  ChevronDown,
  LogOut,
  CreditCard,
  LayoutDashboard,
  Radio,
  PenTool,
  ShoppingCart,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/lib/cart/context";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Governance & Leadership", href: "/governance" },
  { label: "Contact Us", href: "/contact" },
];

interface NavbarProps {
  title?: string;
  logoUrl?: string;
}

export default function Navbar({ title, logoUrl }: NavbarProps = {}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const { itemCount } = useCart();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== scrolled) setScrolled(next);
  });

  const brandName = title || "";

  // ── Fetch current role & user info ────────────────────────────
  const fetchUserRole = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated && data.user) {
          setUserEmail(data.user.email ?? null);
          setIsAdmin(Boolean(data.isAdmin));
          setLoadingAuth(false);
          return;
        }
      }
    } catch {
      // Fallback to client auth
    }

    try {
      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        setUserEmail(data.user.email ?? null);
        const metaRole =
          (data.user.app_metadata?.role as string) || (data.user.user_metadata?.role as string);
        setIsAdmin(metaRole === "admin" || metaRole === "super_admin");
      } else {
        setUserEmail(null);
        setIsAdmin(false);
      }
    } catch {
      setUserEmail(null);
      setIsAdmin(false);
    } finally {
      setLoadingAuth(false);
    }
  }, [supabase]);

  // ── Watch auth state ──────────────────────────────────────────
  useEffect(() => {
    let active = true;
    (async () => {
      if (active) await fetchUserRole();
    })();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
      if (!active) return;
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        await fetchUserRole();
      } else if (event === "SIGNED_OUT") {
        setUserEmail(null);
        setIsAdmin(false);
        setLoadingAuth(false);
      } else if (session?.user) {
        setUserEmail(session.user.email ?? null);
        const metaRole =
          (session.user.app_metadata?.role as string) ||
          (session.user.user_metadata?.role as string);
        setIsAdmin(metaRole === "admin" || metaRole === "super_admin");
        setLoadingAuth(false);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [fetchUserRole, supabase]);

  // ── Close dropdown on outside click ──────────────────────────
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function handleLogout() {
    setMenuOpen(false);
    setMobileNavOpen(false);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    setUserEmail(null);
    setIsAdmin(false);
    router.push("/");
    router.refresh();
  }

  const isLoggedIn = userEmail !== null;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-xl border-b border-deep/10 shadow-sm shadow-deep/5"
          : "bg-paper/95 backdrop-blur-md border-b border-deep/10"
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 px-5 md:px-8 py-3.5">
        {/* Logo + Official Foundation Name */}
        <Link
          href="/"
          onClick={() => setMobileNavOpen(false)}
          className="group flex items-center gap-3 min-w-0 shrink-0"
        >
          <Image
            src={logoUrl || "/images/wmtf.png"}
            alt={brandName || "Logo"}
            width={38}
            height={38}
            className="h-9 w-9 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
            priority
          />
          {brandName && (
            <span className="font-display font-semibold text-deep text-xs sm:text-sm 2xl:text-base leading-tight tracking-tight max-w-[185px] sm:max-w-[260px] lg:max-w-[210px] xl:max-w-[260px] 2xl:max-w-none transition-colors group-hover:text-teal">
              {brandName}
            </span>
          )}
        </Link>

        {/* Desktop Navigation (6 Main Tabs with sliding active underline) */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap text-[13px] xl:text-sm transition-colors py-1.5 ${
                  isActive
                    ? "text-deep font-semibold"
                    : "text-deep/75 hover:text-deep"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-deep via-teal to-sky-400"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Cart + Auth + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Cart icon */}
          <button
            onClick={() => window.dispatchEvent(new Event("dwmtf:open-cart"))}
            className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-deep/5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5 text-deep/70" strokeWidth={1.75} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-teal text-[10px] font-bold text-white">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>

          {/* Auth */}
          {loadingAuth ? (
            <div className="hidden sm:block h-9 w-24 animate-pulse rounded-full bg-deep/[0.04]" aria-hidden />
          ) : !isLoggedIn ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="text-xs xl:text-sm font-medium text-deep/80 hover:text-deep transition-colors px-2.5 py-2 whitespace-nowrap"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-deep text-paper text-xs xl:text-sm font-medium px-4 py-2 hover:bg-deep/90 hover:-translate-y-0.5 active:scale-95 transition-all shadow-sm whitespace-nowrap"
              >
                Register
              </Link>
            </div>
          ) : (
            <div ref={menuRef} className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-full bg-deep/[0.06] border border-deep/10 text-sm font-medium text-deep px-3 py-1.5 hover:bg-deep/10 transition-colors cursor-pointer"
              >
                <span className="h-6 w-6 rounded-full bg-teal/20 flex items-center justify-center text-teal text-xs font-bold">
                  {userEmail ? userEmail[0].toUpperCase() : "U"}
                </span>
                <span className="hidden xl:block max-w-[120px] truncate">{userEmail}</span>
                {isAdmin && (
                  <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-teal/20 text-teal uppercase tracking-wide">
                    Admin
                  </span>
                )}
                <ChevronDown className={`h-3.5 w-3.5 text-deep/50 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-deep/10 bg-white shadow-xl shadow-deep/5 overflow-hidden z-50"
                  >
                    {isAdmin && (
                      <>
                        <Link
                          href="/admin"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-teal hover:bg-teal/[0.08] transition-colors"
                        >
                          <LayoutDashboard className="h-4 w-4 text-teal shrink-0" />
                          Admin Dashboard
                        </Link>
                        <a
                          href="/studio"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-teal hover:bg-teal/[0.08] transition-colors"
                        >
                          <PenTool className="h-4 w-4 text-teal shrink-0" />
                          Content CMS (Studio)
                        </a>
                        <div className="border-t border-deep/10" />
                      </>
                    )}

                    <Link
                      href="/congress"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-deep/80 hover:bg-teal/[0.06] hover:text-deep transition-colors"
                    >
                      <Sparkles className="h-4 w-4 text-teal shrink-0" />
                      Blue Mind Congress 2027
                    </Link>
                    <Link
                      href="/watch"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-deep/80 hover:bg-teal/[0.06] hover:text-deep transition-colors"
                    >
                      <Radio className="h-4 w-4 text-teal shrink-0" />
                      Live Stream
                    </Link>
                    <Link
                      href="/packages"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-deep/80 hover:bg-teal/[0.06] hover:text-deep transition-colors"
                    >
                      <CreditCard className="h-4 w-4 text-teal shrink-0" />
                      Packages
                    </Link>
                    <div className="border-t border-deep/10" />
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-deep/80 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <LogOut className="h-4 w-4 shrink-0" />
                      Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-deep/15 text-deep hover:bg-deep/5 transition-colors cursor-pointer"
            aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-deep/10 bg-paper shadow-lg"
          >
            <div className="px-5 py-5 space-y-4">
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileNavOpen(false)}
                      className={`px-3 py-2.5 rounded-xl text-sm transition-colors ${
                        isActive
                          ? "bg-teal/10 text-deep font-semibold"
                          : "text-deep/80 hover:bg-deep/5 hover:text-deep"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/congress"
                  onClick={() => setMobileNavOpen(false)}
                  className={`px-3 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-2 ${
                    pathname.startsWith("/congress")
                      ? "bg-teal/10 text-deep font-semibold"
                      : "text-teal font-medium hover:bg-teal/5"
                  }`}
                >
                  <Sparkles className="h-4 w-4" />
                  Blue Mind Congress 2027 (Flagship Event)
                </Link>
              </div>

              {!isLoggedIn && !loadingAuth && (
                <div className="pt-3 border-t border-deep/10 flex items-center gap-3 sm:hidden">
                  <Link
                    href="/login"
                    onClick={() => setMobileNavOpen(false)}
                    className="flex-1 text-center rounded-full border border-deep/15 text-sm font-medium text-deep py-2.5 hover:bg-deep/5 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileNavOpen(false)}
                    className="flex-1 text-center rounded-full bg-deep text-paper text-sm font-medium py-2.5 hover:bg-deep/90 transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
