"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { AmbientSoundToggle } from "@/components/AmbientSoundToggle";

interface NavigationProps {
  hideOnRitual?: boolean;
}

function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className={`flex items-center gap-1 font-body text-xs ${className}`}>
      {(["lt", "en"] as const).map((lng) => (
        <button
          key={lng}
          onClick={() => router.replace(pathname, { locale: lng })}
          className={`px-1.5 py-0.5 rounded uppercase transition-colors ${
            locale === lng
              ? "text-foreground font-medium"
              : "text-muted-foreground/60 hover:text-foreground"
          }`}
        >
          {lng}
        </button>
      ))}
    </div>
  );
}

export function Navigation({ hideOnRitual = false }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const t = useTranslations("nav");

  if (hideOnRitual) return null;

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/space", label: t("mySpace") },
    { href: "/my-rituals", label: t("myRituals"), requiresAuth: true },
    { href: "/membership", label: t("membership") },
    { href: "/about", label: t("about") },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="font-display text-lg text-foreground hover:text-foreground/80 transition-colors">
            Reflect
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              if (link.requiresAuth && !user) return null;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-body text-sm transition-colors ${
                    isActive(link.href)
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <span className="font-body text-xs text-muted-foreground">{user.email}</span>
                <Button variant="ghost" size="sm" onClick={() => signOut()} className="font-body text-sm">
                  {t("signOut")}
                </Button>
              </>
            ) : (
              <Link href="/auth">
                <Button variant="ghost" size="sm" className="font-body text-sm">
                  {t("signIn")}
                </Button>
              </Link>
            )}
            <AmbientSoundToggle />
            <LanguageSwitcher />
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-background border-b border-border/30"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => {
                if (link.requiresAuth && !user) return null;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block font-body text-sm py-2 transition-colors ${
                      isActive(link.href) ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-border/30 flex items-center justify-between gap-3">
                <AmbientSoundToggle />
                {user ? (
                  <div className="space-y-2">
                    <p className="font-body text-xs text-muted-foreground">{user.email}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { signOut(); setMobileMenuOpen(false); }}
                      className="font-body text-sm p-0 h-auto"
                    >
                      {t("signOut")}
                    </Button>
                  </div>
                ) : (
                  <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="font-body text-sm p-0 h-auto">
                      {t("signIn")}
                    </Button>
                  </Link>
                )}
                <LanguageSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
