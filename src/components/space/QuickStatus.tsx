"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";

const moodLabels = ["Calm", "Settled", "Neutral", "Unsettled", "Tense"];

interface StatusData {
  latestMood: number | null;
  latestStress: string | null;
  lastReflectionDate: Date | null;
}

export function QuickStatus() {
  const { user } = useAuth();
  const [status, setStatus] = useState<StatusData>({
    latestMood: null,
    latestStress: null,
    lastReflectionDate: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchStatus();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchStatus = async () => {
    const supabase = createClient();
    const [moodRes, journalRes, ritualRes] = await Promise.all([
      supabase
        .from("mood_checkins")
        .select("mood_value, stress_level, created_at")
        .order("created_at", { ascending: false })
        .limit(1),
      supabase
        .from("journal_entries")
        .select("created_at")
        .order("created_at", { ascending: false })
        .limit(1),
      supabase
        .from("rituals")
        .select("created_at")
        .order("created_at", { ascending: false })
        .limit(1),
    ]);

    const latestMood = moodRes.data?.[0]?.mood_value || null;
    const latestStress = moodRes.data?.[0]?.stress_level || null;

    const dates = [
      moodRes.data?.[0]?.created_at,
      journalRes.data?.[0]?.created_at,
      ritualRes.data?.[0]?.created_at,
    ]
      .filter((d): d is string => !!d)
      .map((d) => new Date(d))
      .sort((a, b) => b.getTime() - a.getTime());

    setStatus({
      latestMood,
      latestStress,
      lastReflectionDate: dates[0] || null,
    });
    setLoading(false);
  };

  if (!user || loading) {
    return (
      <div className="space-y-3">
        <div className="h-4 bg-muted/20 rounded animate-pulse w-20" />
        <div className="h-4 bg-muted/20 rounded animate-pulse w-24" />
        <div className="h-4 bg-muted/20 rounded animate-pulse w-28" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-display text-sm text-foreground/80 uppercase tracking-wide">
        Right now
      </h3>

      <div className="space-y-3 text-sm font-body">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground/70">Mood</span>
          <span className="text-foreground/90">
            {status.latestMood ? moodLabels[status.latestMood - 1] : "—"}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground/70">Stress</span>
          <span className="text-foreground/90 capitalize">
            {status.latestStress || "—"}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground/70">Last visit</span>
          <span className="text-foreground/90">
            {status.lastReflectionDate
              ? format(status.lastReflectionDate, "MMM d")
              : "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
