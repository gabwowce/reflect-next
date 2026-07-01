"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { startOfMonth, endOfMonth, addMonths, subMonths, isSameMonth, format } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { Link } from "@/i18n/navigation";

interface MonthlyOverviewProps {
  isMember?: boolean;
}

export function MonthlyOverview({ isMember = false }: MonthlyOverviewProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(() => new Date());
  const [stats, setStats] = useState({
    avgMood: 0,
    totalReflections: 0,
    totalRituals: 0,
    moodTrend: "balanced" as "calm" | "tense" | "balanced",
    secondHalfMore: false,
  });
  const [lifetimeStats, setLifetimeStats] = useState<{ totalRituals: number; totalReflections: number } | null>(null);

  const isCurrentMonth = isSameMonth(selectedMonth, new Date());

  useEffect(() => {
    if (user) {
      fetchMonthlyStats(selectedMonth);
    } else {
      setLoading(false);
    }
  }, [user, selectedMonth]);

  useEffect(() => {
    if (user && isMember) {
      fetchLifetimeStats();
    } else {
      setLifetimeStats(null);
    }
  }, [user, isMember]);

  const fetchMonthlyStats = async (month: Date) => {
    setLoading(true);
    const supabase = createClient();
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const midMonth = new Date(start);
    midMonth.setDate(15);

    const [moodRes, ritualRes, journalRes] = await Promise.all([
      supabase
        .from("mood_checkins")
        .select("mood_value, created_at")
        .gte("created_at", start.toISOString())
        .lte("created_at", end.toISOString()),
      supabase
        .from("rituals")
        .select("created_at")
        .gte("created_at", start.toISOString())
        .lte("created_at", end.toISOString()),
      supabase
        .from("journal_entries")
        .select("created_at")
        .gte("created_at", start.toISOString())
        .lte("created_at", end.toISOString()),
    ]);

    const moods = moodRes.data?.map((m) => m.mood_value).filter((m) => m !== null) || [];
    const avgMood = moods.length > 0 ? moods.reduce((a, b) => a + b, 0) / moods.length : 0;

    let moodTrend: "calm" | "tense" | "balanced" = "balanced";
    if (avgMood < 2.5) moodTrend = "calm";
    else if (avgMood > 3.5) moodTrend = "tense";

    const firstHalfCount = [...(moodRes.data || []), ...(journalRes.data || [])].filter(
      (item) => new Date(item.created_at) < midMonth
    ).length;
    const secondHalfCount = [...(moodRes.data || []), ...(journalRes.data || [])].filter(
      (item) => new Date(item.created_at) >= midMonth
    ).length;

    setStats({
      avgMood,
      totalReflections: (journalRes.data?.length || 0) + (moodRes.data?.length || 0),
      totalRituals: ritualRes.data?.length || 0,
      moodTrend,
      secondHalfMore: secondHalfCount > firstHalfCount,
    });
    setLoading(false);
  };

  const fetchLifetimeStats = async () => {
    const supabase = createClient();
    const [moodRes, ritualRes, journalRes] = await Promise.all([
      supabase.from("mood_checkins").select("id", { count: "exact", head: true }),
      supabase.from("rituals").select("id", { count: "exact", head: true }),
      supabase.from("journal_entries").select("id", { count: "exact", head: true }),
    ]);

    setLifetimeStats({
      totalRituals: ritualRes.count || 0,
      totalReflections: (moodRes.count || 0) + (journalRes.count || 0),
    });
  };

  if (!user) {
    return null;
  }

  const generateInsight = () => {
    const monthName = format(selectedMonth, "MMMM");

    if (stats.totalReflections === 0) {
      return isCurrentMonth
        ? `${monthName} is just beginning. Take a moment to check in when you're ready.`
        : `No reflections recorded in ${monthName}.`;
    }

    const moodText = stats.moodTrend === "tense"
      ? "has felt more tense than calm"
      : stats.moodTrend === "calm"
      ? "has felt more calm than tense"
      : "has felt balanced";

    const activityText = stats.secondHalfMore
      ? "You reflected more often in the second half of the month."
      : "You reflected more in the first half of the month.";

    return `${monthName} ${moodText}. ${activityText}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="bg-card/20 backdrop-blur-sm border border-border/20 rounded-2xl p-6 sm:p-8"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl text-foreground">
          {isMember ? format(selectedMonth, "MMMM yyyy") : "This Month"}
        </h2>

        {isMember && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSelectedMonth((prev) => subMonths(prev, 1))}
              className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/20 transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedMonth((prev) => addMonths(prev, 1))}
              disabled={isCurrentMonth}
              className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/20 transition-colors disabled:opacity-30 disabled:pointer-events-none"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="animate-pulse h-12 bg-muted/20 rounded" />
      ) : (
        <>
          {isMember ? (
            <p className="font-body text-sm text-muted-foreground/80 leading-relaxed">
              {generateInsight()}
            </p>
          ) : (
            <div>
              <p className="font-body text-sm text-muted-foreground/80 leading-relaxed mb-4">
                {stats.totalReflections > 0
                  ? `You've reflected ${stats.totalReflections} time${stats.totalReflections !== 1 ? "s" : ""} this month.`
                  : "Start reflecting to see your monthly patterns."
                }
              </p>
              <div className="bg-muted/10 border border-border/20 rounded-xl p-4">
                <p className="font-body text-xs text-muted-foreground/60 mb-2">
                  Premium members see full history with month-by-month browsing and personalized insights.
                </p>
                <Link
                  href="/membership"
                  className="text-xs font-body text-foreground/80 underline underline-offset-2 hover:text-foreground transition-colors"
                >
                  Explore Membership
                </Link>
              </div>
            </div>
          )}

          {isMember && lifetimeStats && (
            <p className="font-body text-xs text-muted-foreground/60 mt-4 pt-4 border-t border-border/20">
              {lifetimeStats.totalRituals} ritual{lifetimeStats.totalRituals !== 1 ? "s" : ""} and{" "}
              {lifetimeStats.totalReflections} reflection{lifetimeStats.totalReflections !== 1 ? "s" : ""} since you began.
            </p>
          )}
        </>
      )}
    </motion.div>
  );
}
