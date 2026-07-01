"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { Navigation } from "@/components/Navigation";
import { toast } from "sonner";

export function AuthPage() {
  const t = useTranslations();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { user, signInWithEmail } = useAuth();

  useEffect(() => {
    if (searchParams.get("error") === "auth_callback_failed") {
      toast.error(t("auth.callbackError"));
    }
  }, [searchParams, t]);

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error(t("auth.emailRequired"));
      return;
    }

    setLoading(true);
    const { error } = await signInWithEmail(email);
    setLoading(false);

    if (error) {
      toast.error(error.message || t("auth.sendFailed"));
    } else {
      setSent(true);
      toast.success(t("auth.checkEmailToast"));
    }
  };

  return (
    <div className="min-h-screen bg-mystical">
      <Navigation />

      <div className="min-h-screen flex items-center justify-center px-6 pt-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl text-foreground mb-3">
              {sent ? t("auth.checkEmailTitle") : t("auth.welcomeTitle")}
            </h1>
            <p className="text-muted-foreground font-body text-sm">
              {sent ? t("auth.checkEmailSubtitle") : t("auth.welcomeSubtitle")}
            </p>
          </div>

          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("auth.emailPlaceholder")}
                className="bg-card border-border/50 text-foreground placeholder:text-muted-foreground/50"
                disabled={loading}
              />
              <Button
                type="submit"
                variant="ritual"
                className="w-full py-5"
                disabled={loading}
              >
                {loading ? t("auth.sending") : t("auth.sendMagicLink")}
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <div className="bg-card/30 border border-border/50 rounded-xl p-6">
                <p className="font-body text-muted-foreground text-sm">
                  {t("auth.checkEmailNote")}
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setSent(false)}
                className="font-body text-sm"
              >
                {t("auth.tryDifferentEmail")}
              </Button>
            </div>
          )}

          <p className="text-center text-xs text-muted-foreground/60 mt-6 font-body">
            {t("auth.noPasswordNote")}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
