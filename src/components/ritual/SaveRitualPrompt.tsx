"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useRouter } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import type { DrawnCard } from "@/data/tarotDeck";

interface SaveRitualPromptProps {
  question: string;
  cards: DrawnCard[];
  spreadName: string;
  ritualAnswers: { questionId: string; answer: string }[];
  readingPreview?: string;
  readingFull?: string;
  unlockLevel?: string;
  emotion: string;
  note?: string;
  onComplete: () => void;
}

export function SaveRitualPrompt({
  question,
  cards,
  spreadName,
  ritualAnswers,
  readingPreview,
  readingFull,
  unlockLevel,
  emotion,
  note,
  onComplete,
}: SaveRitualPromptProps) {
  const t = useTranslations();
  const { user } = useAuth();
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!user) {
      router.push("/auth");
      return;
    }

    setSaving(true);
    const supabase = createClient();

    const { data: ritual, error } = await supabase
      .from("rituals")
      .insert({
        user_id: user.id,
        question,
        cards: cards as any,
        spread_name: spreadName,
        ritual_answers: ritualAnswers as any,
        reading_preview: readingPreview,
        reading_full: readingFull,
        unlock_level: unlockLevel,
        post_ritual_emotion: emotion,
        post_ritual_note: note,
      })
      .select("id")
      .single();

    if (!error && ritual && unlockLevel === "single") {
      await supabase.from("unlocked_readings").insert({
        user_id: user.id,
        ritual_id: ritual.id,
      });
    }

    setSaving(false);

    if (error) {
      toast.error(t("ritual.save.toastError"));
    } else {
      toast.success(t("ritual.save.toastSuccess"));
      onComplete();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md mx-auto px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-6"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ritual/10 border border-ritual/20 mb-4">
          <Check className="w-7 h-7 text-ritual" strokeWidth={1.5} />
        </div>
      </motion.div>

      <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
        {t("ritual.save.title")}
      </h2>

      <p className="text-muted-foreground font-body mb-8">
        {t("ritual.save.subtitle")}
      </p>

      <div className="space-y-3">
        {user ? (
          <Button
            onClick={handleSave}
            disabled={saving}
            variant="ritual"
            className="w-full py-5"
          >
            {saving ? t("ritual.save.saving") : t("ritual.save.saveButton")}
          </Button>
        ) : (
          <div className="space-y-3">
            <Link href="/auth" className="block">
              <Button variant="ritual" className="w-full py-5">
                {t("ritual.save.signInButton")}
              </Button>
            </Link>
            <p className="text-muted-foreground/60 font-body text-xs">
              {t("ritual.save.signInNote")}
            </p>
          </div>
        )}

        <Button
          onClick={onComplete}
          variant="ghost"
          className="w-full font-body text-muted-foreground"
        >
          {t("ritual.save.skipButton")}
        </Button>
      </div>
    </motion.div>
  );
}
