"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { useAutoSave } from "@/hooks/useAutoSave";

interface JournalSectionProps {
  onJournalChange?: (content: string, promptType: string, promptTemplate?: string) => void;
  onBeginRitual?: () => void;
  currentContent?: string;
  moodContext?: { mood: number; stress: string; word: string };
  onSaveStatusChange?: (status: "idle" | "saving" | "saved") => void;
}

const guidedPrompts = [
  {
    id: "circling",
    title: "What's been circling in my mind lately?",
    prompts: [
      { label: "Situation", placeholder: "Describe what keeps coming up..." },
      { label: "Emotion", placeholder: "How does this make you feel?" },
      { label: "Clarity", placeholder: "What would clarity look like here?" },
    ],
  },
  {
    id: "decision",
    title: "A decision that feels heavy right now",
    prompts: [
      { label: "The decision", placeholder: "What are you trying to decide?" },
      { label: "What's pulling you", placeholder: "What draws you toward each option?" },
      { label: "What you're afraid of", placeholder: "What's the fear underneath?" },
    ],
  },
  {
    id: "avoiding",
    title: "Something I'm avoiding feeling",
    prompts: [
      { label: "What it is", placeholder: "Name it, even vaguely..." },
      { label: "Why it's hard", placeholder: "What makes this difficult to face?" },
      { label: "A small step", placeholder: "What would be the gentlest way to approach it?" },
    ],
  },
];

export function JournalSection({ onJournalChange, onBeginRitual, currentContent = "", moodContext, onSaveStatusChange }: JournalSectionProps) {
  const { user } = useAuth();
  const [mode, setMode] = useState<"select" | "free" | "guided">("select");
  const [selectedPrompt, setSelectedPrompt] = useState<typeof guidedPrompts[0] | null>(null);
  const [freeContent, setFreeContent] = useState(currentContent);
  const [guidedAnswers, setGuidedAnswers] = useState<Record<string, string>>({});

  const getCurrentContent = useCallback(() => {
    if (mode === "free") return freeContent;
    if (mode === "guided") {
      return Object.entries(guidedAnswers)
        .map(([key, val]) => `${key}: ${val}`)
        .join("\n\n");
    }
    return "";
  }, [mode, freeContent, guidedAnswers]);

  const saveJournalEntry = useCallback(async () => {
    if (!user) return;
    const content = getCurrentContent();
    if (!content.trim()) return;

    const supabase = createClient();
    await supabase.from("journal_entries").insert({
      user_id: user.id,
      content,
      prompt_type: mode,
      prompt_template: selectedPrompt?.id || null,
      mood_before: moodContext ? String(moodContext.mood) : null,
      stress_level: moodContext?.stress || null,
      one_word_feeling: moodContext?.word || null,
    });
  }, [user, getCurrentContent, mode, selectedPrompt, moodContext]);

  const { triggerSave } = useAutoSave({
    onSave: saveJournalEntry,
    debounceMs: 2000,
    onStatusChange: onSaveStatusChange
  });

  const handleFreeWrite = (content: string) => {
    setFreeContent(content);
    onJournalChange?.(content, "free");
    if (user) triggerSave();
  };

  const handleGuidedAnswer = (label: string, value: string) => {
    const newAnswers = { ...guidedAnswers, [label]: value };
    setGuidedAnswers(newAnswers);
    const combinedContent = Object.entries(newAnswers)
      .map(([key, val]) => `${key}: ${val}`)
      .join("\n\n");
    onJournalChange?.(combinedContent, "guided", selectedPrompt?.id);
    if (user) triggerSave();
  };

  const handleSelectPrompt = (prompt: typeof guidedPrompts[0]) => {
    setSelectedPrompt(prompt);
    setGuidedAnswers({});
    setMode("guided");
  };

  const handleBack = () => {
    setMode("select");
    setSelectedPrompt(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground font-body">
          {mode === "select" ? "Choose how you'd like to write" : mode === "free" ? "A blank space" : selectedPrompt?.title}
        </p>
        {mode !== "select" && (
          <button
            onClick={handleBack}
            className="text-sm text-muted-foreground hover:text-foreground font-body transition-colors"
          >
            ← Back
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {mode === "select" && (
          <motion.div
            key="select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            <button
              onClick={() => setMode("free")}
              className="w-full text-left p-3 rounded-xl bg-card/40 border border-border/40 hover:border-border/60 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-base text-foreground mb-0.5">Free write</h3>
                  <p className="text-xs text-muted-foreground font-body">
                    Write whatever comes.
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
            </button>

            <div className="pt-2">
              <p className="text-xs text-muted-foreground/60 font-body mb-2 uppercase tracking-wide">
                Guided
              </p>
              {guidedPrompts.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => handleSelectPrompt(prompt)}
                  className="w-full text-left p-3 rounded-xl bg-card/40 border border-border/40 hover:border-border/60 transition-all group mb-2"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-body text-sm text-foreground/90">{prompt.title}</h3>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {mode === "free" && (
          <motion.div
            key="free"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Textarea
              value={freeContent}
              onChange={(e) => handleFreeWrite(e.target.value)}
              placeholder="Let it flow..."
              className="min-h-[160px] resize-none bg-card/20 border-border/30 text-foreground placeholder:text-muted-foreground/40 font-body text-base leading-relaxed focus:ring-1 focus:ring-ritual/30 focus:border-ritual/50"
            />
            <p className="text-xs text-muted-foreground/50 font-body text-center mt-2">
              Your writing is private
            </p>
          </motion.div>
        )}

        {mode === "guided" && selectedPrompt && (
          <motion.div
            key="guided"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {selectedPrompt.prompts.map((prompt) => (
              <div key={prompt.label}>
                <label className="block text-sm text-foreground/80 font-body mb-2">
                  {prompt.label}
                </label>
                <Textarea
                  value={guidedAnswers[prompt.label] || ""}
                  onChange={(e) => handleGuidedAnswer(prompt.label, e.target.value)}
                  placeholder={prompt.placeholder}
                  className="min-h-[70px] resize-none bg-card/20 border-border/30 text-foreground placeholder:text-muted-foreground/40 font-body text-sm leading-relaxed focus:ring-1 focus:ring-ritual/30 focus:border-ritual/50"
                />
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 pt-4 border-t border-border/20 text-center"
      >
        <p className="text-muted-foreground/70 font-body text-xs mb-3">
          Need more structure?
        </p>
        <Button
          onClick={onBeginRitual}
          variant="outline"
          size="sm"
          className="font-body border-ritual/30 text-foreground hover:bg-ritual/10 hover:border-ritual/50"
        >
          Begin a Ritual
        </Button>
        <p className="text-xs text-muted-foreground/40 font-body mt-2">
          Members receive deeper interpretations.
        </p>
      </motion.div>
    </div>
  );
}
