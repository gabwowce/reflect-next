"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAmbientSound } from "@/contexts/AmbientSoundContext";

export function AmbientSoundToggle({ className = "" }: { className?: string }) {
  const { enabled, toggle } = useAmbientSound();
  const t = useTranslations("nav");

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={t(enabled ? "ambientSoundOn" : "ambientSoundOff")}
      title={t(enabled ? "ambientSoundOn" : "ambientSoundOff")}
      className={`text-muted-foreground hover:text-foreground transition-colors ${className}`}
    >
      {enabled ? <Volume2 className="w-4 h-4" strokeWidth={1.5} /> : <VolumeX className="w-4 h-4" strokeWidth={1.5} />}
    </button>
  );
}
