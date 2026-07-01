"use client";

import { useState, useCallback, forwardRef, useImperativeHandle } from "react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { useAutoSave } from "@/hooks/useAutoSave";

interface MoodCheckinProps {
  onMoodChange?: (mood: number, stress: string, word?: string) => void;
  initialMood?: number;
  initialStress?: string;
  initialWord?: string;
  onSaveStatusChange?: (status: "idle" | "saving" | "saved") => void;
}

export interface MoodCheckinRef {
  getSaveStatus: () => "idle" | "saving" | "saved";
}

const moodLabels = ["Calm", "Settled", "Neutral", "Unsettled", "Tense"];

export const MoodCheckin = forwardRef<MoodCheckinRef, MoodCheckinProps>(function MoodCheckin({
  onMoodChange,
  initialMood = 3,
  initialStress = "medium",
  initialWord = "",
  onSaveStatusChange
}, ref) {
  const { user } = useAuth();
  const [mood, setMood] = useState(initialMood);
  const [stress, setStress] = useState(initialStress);
  const [word, setWord] = useState(initialWord);

  const saveMoodCheckin = useCallback(async () => {
    if (!user) return;
    const supabase = createClient();
    await supabase.from("mood_checkins").insert({
      user_id: user.id,
      mood_value: mood,
      stress_level: stress,
      one_word: word || null,
      context_type: "reflection_space",
    });
  }, [user, mood, stress, word]);

  const { saveStatus, triggerSave } = useAutoSave({
    onSave: saveMoodCheckin,
    onStatusChange: onSaveStatusChange
  });

  useImperativeHandle(ref, () => ({
    getSaveStatus: () => saveStatus
  }));

  const handleMoodChange = (newMood: number) => {
    setMood(newMood);
    onMoodChange?.(newMood, stress, word);
    if (user) triggerSave();
  };

  const handleStressChange = (newStress: string) => {
    setStress(newStress);
    onMoodChange?.(mood, newStress, word);
    if (user) triggerSave();
  };

  const handleWordChange = (newWord: string) => {
    setWord(newWord);
    onMoodChange?.(mood, stress, newWord);
    if (user) triggerSave();
  };

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground/70 text-sm font-body text-center">
        No pressure. Just notice.
      </p>

      <div>
        <div className="flex justify-between text-xs text-muted-foreground mb-3 font-body">
          <span>Calm</span>
          <span>Tense</span>
        </div>
        <div className="relative">
          <div className="flex justify-between gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                onClick={() => handleMoodChange(value)}
                className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                  value <= mood
                    ? "bg-ritual/60"
                    : "bg-muted/40"
                }`}
              />
            ))}
          </div>
          <p className="text-center text-sm text-foreground/80 font-body mt-3">
            {moodLabels[mood - 1]}
          </p>
        </div>
      </div>

      <div>
        <p className="text-sm text-muted-foreground font-body mb-3 text-center">
          Stress level
        </p>
        <div className="flex justify-center gap-3">
          {["low", "medium", "high"].map((level) => (
            <button
              key={level}
              onClick={() => handleStressChange(level)}
              className={`px-4 py-2 rounded-full font-body text-sm capitalize transition-all ${
                stress === level
                  ? "bg-primary/20 text-foreground border border-primary/40"
                  : "bg-card/50 text-muted-foreground border border-border/50 hover:border-border"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm text-muted-foreground font-body mb-3 text-center">
          One word to describe this moment (optional)
        </p>
        <Input
          value={word}
          onChange={(e) => handleWordChange(e.target.value)}
          placeholder="..."
          className="max-w-[200px] mx-auto text-center bg-card/30 border-border/50 text-foreground placeholder:text-muted-foreground/40 font-body"
        />
      </div>
    </div>
  );
});
