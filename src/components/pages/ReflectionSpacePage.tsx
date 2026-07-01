"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { MoodCheckin } from "@/components/space/MoodCheckin";
import { JournalSection } from "@/components/space/JournalSection";
import { PastReflections } from "@/components/space/PastReflections";
import { RitualOverlay, type RitualData } from "@/components/space/RitualOverlay";
import { SpaceSidebar } from "@/components/space/SpaceSidebar";
import { CollapsibleSection } from "@/components/space/CollapsibleSection";
import { MonthlyOverview } from "@/components/space/MonthlyOverview";
import { ReflectionCalendar } from "@/components/space/ReflectionCalendar";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";

type SectionId = "checkin" | "write" | "ritual" | "history" | null;

export function ReflectionSpacePage() {
  const { user } = useAuth();
  const [ritualOpen, setRitualOpen] = useState(false);
  const [moodContext, setMoodContext] = useState({ mood: 3, stress: "medium", word: "" });
  const [journalContent, setJournalContent] = useState("");
  const [lastRitual, setLastRitual] = useState<RitualData | null>(null);
  const [isMember, setIsMember] = useState(false);
  const [openSection, setOpenSection] = useState<SectionId>("checkin");
  const [checkinSaveStatus, setCheckinSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [writeSaveStatus, setWriteSaveStatus] = useState<"idle" | "saving" | "saved">("idle");

  useEffect(() => {
    if (user) {
      checkMembership();
    }
  }, [user]);

  const checkMembership = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("profiles")
      .select("membership_tier")
      .eq("user_id", user!.id)
      .single();

    if (data?.membership_tier === "premium") {
      setIsMember(true);
    }
  };

  const handleMoodChange = (mood: number, stress: string, word?: string) => {
    setMoodContext({ mood, stress, word: word || "" });
  };

  const handleJournalChange = (content: string) => {
    setJournalContent(content);
  };

  const handleBeginRitual = () => {
    setRitualOpen(true);
  };

  const handleRitualComplete = (ritual: RitualData) => {
    setLastRitual(ritual);
  };

  const handleSectionToggle = (sectionId: SectionId) => {
    setOpenSection(openSection === sectionId ? null : sectionId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Decorative background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2 }}
        >
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-tarot-lavender/20 blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-tarot-gold/10 blur-3xl" />
        </motion.div>
      </div>

      <main className="relative pt-20 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center pt-8 pb-6"
          >
            <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-2">
              Your Reflection Space
            </h1>
            <p className="text-muted-foreground/70 font-body text-sm">
              A quiet room. Take your time.
            </p>
            {!isMember && user && (
              <p className="text-xs text-muted-foreground/40 font-body mt-2">
                Some features are limited without membership.
              </p>
            )}
          </motion.div>

          {/* Two-column layout */}
          <div className="flex gap-8">
            {/* Main content area */}
            <div className="flex-1 max-w-2xl mx-auto lg:mx-0 space-y-4">
              {/* Check-in */}
              <CollapsibleSection
                title="Check-in"
                isOpen={openSection === "checkin"}
                onToggle={() => handleSectionToggle("checkin")}
                saveStatus={checkinSaveStatus}
              >
                <MoodCheckin
                  onMoodChange={handleMoodChange}
                  initialMood={moodContext.mood}
                  initialStress={moodContext.stress}
                  initialWord={moodContext.word}
                  onSaveStatusChange={setCheckinSaveStatus}
                />
              </CollapsibleSection>

              {/* Write */}
              <CollapsibleSection
                title="Write"
                isOpen={openSection === "write"}
                onToggle={() => handleSectionToggle("write")}
                saveStatus={writeSaveStatus}
              >
                <JournalSection
                  onJournalChange={handleJournalChange}
                  onBeginRitual={handleBeginRitual}
                  currentContent={journalContent}
                  moodContext={moodContext}
                  onSaveStatusChange={setWriteSaveStatus}
                />
              </CollapsibleSection>

              {/* Post-ritual integration */}
              {lastRitual && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-ritual/10 border border-ritual/20 rounded-2xl p-5"
                >
                  <h3 className="font-display text-base text-foreground mb-2">
                    What shifted, if anything?
                  </h3>
                  <p className="text-muted-foreground/70 font-body text-sm mb-3">
                    You felt <span className="text-foreground">{lastRitual.postEmotion}</span> after
                    your ritual about &quot;{lastRitual.question.slice(0, 40)}...&quot;
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {lastRitual.cards.slice(0, 3).map((card, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-0.5 rounded-full bg-card/50 text-muted-foreground font-body"
                      >
                        {card.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Past Reflections */}
              <CollapsibleSection
                title="Past Reflections"
                isOpen={openSection === "history"}
                onToggle={() => handleSectionToggle("history")}
              >
                <PastReflections isMember={isMember} />
              </CollapsibleSection>

              {/* Mobile-only sections */}
              <div className="lg:hidden space-y-4">
                <MonthlyOverview isMember={isMember} />
                <ReflectionCalendar isMember={isMember} />
              </div>
            </div>

            {/* Sidebar (desktop only) */}
            <SpaceSidebar isMember={isMember} />
          </div>
        </div>
      </main>

      <RitualOverlay
        isOpen={ritualOpen}
        onClose={() => setRitualOpen(false)}
        prefillQuestion={journalContent.slice(0, 200)}
        moodContext={moodContext}
        onRitualComplete={handleRitualComplete}
      />
    </div>
  );
}
