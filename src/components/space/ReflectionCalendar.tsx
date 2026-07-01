"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, subMonths, addMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { Link } from "@/i18n/navigation";

interface DayData {
  date: Date;
  moodValue: number | null;
  stressLevel: string | null;
  oneWord: string | null;
  hasRitual: boolean;
}

interface ReflectionCalendarProps {
  isMember?: boolean;
}

export function ReflectionCalendar({ isMember = false }: ReflectionCalendarProps) {
  const { user } = useAuth();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [dayData, setDayData] = useState<Map<string, DayData>>(new Map());
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null);

  const canNavigateBack = isMember;

  useEffect(() => {
    if (user) {
      fetchMonthData();
    } else {
      setLoading(false);
    }
  }, [user, currentMonth]);

  const fetchMonthData = async () => {
    const supabase = createClient();
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);

    const [moodRes, ritualRes] = await Promise.all([
      supabase
        .from("mood_checkins")
        .select("*")
        .gte("created_at", start.toISOString())
        .lte("created_at", end.toISOString()),
      supabase
        .from("rituals")
        .select("created_at")
        .gte("created_at", start.toISOString())
        .lte("created_at", end.toISOString()),
    ]);

    const dataMap = new Map<string, DayData>();

    moodRes.data?.forEach((checkin) => {
      const dateKey = format(new Date(checkin.created_at), "yyyy-MM-dd");
      const existing = dataMap.get(dateKey);
      if (!existing || (checkin.mood_value && (!existing.moodValue || checkin.created_at > existing.date.toISOString()))) {
        dataMap.set(dateKey, {
          date: new Date(checkin.created_at),
          moodValue: checkin.mood_value,
          stressLevel: checkin.stress_level,
          oneWord: checkin.one_word,
          hasRitual: existing?.hasRitual || false,
        });
      }
    });

    ritualRes.data?.forEach((ritual) => {
      const dateKey = format(new Date(ritual.created_at), "yyyy-MM-dd");
      const existing = dataMap.get(dateKey);
      if (existing) {
        existing.hasRitual = true;
      } else {
        dataMap.set(dateKey, {
          date: new Date(ritual.created_at),
          moodValue: null,
          stressLevel: null,
          oneWord: null,
          hasRitual: true,
        });
      }
    });

    setDayData(dataMap);
    setLoading(false);
  };

  const getMoodColor = (moodValue: number | null, hasRitual: boolean): string => {
    if (!moodValue && !hasRitual) return "bg-transparent";
    if (!moodValue && hasRitual) return "bg-ritual/30";

    const colors = [
      "bg-emerald-400/40",
      "bg-emerald-300/30",
      "bg-amber-300/30",
      "bg-orange-300/30",
      "bg-rose-300/30",
    ];
    return colors[(moodValue ?? 0) - 1] || "bg-muted/20";
  };

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const handlePrevMonth = () => {
    if (canNavigateBack) {
      setCurrentMonth(subMonths(currentMonth, 1));
      setSelectedDay(null);
    }
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
    setSelectedDay(null);
  };

  const handleDayClick = (day: Date) => {
    const dateKey = format(day, "yyyy-MM-dd");
    const data = dayData.get(dateKey);
    if (data) {
      setSelectedDay(selectedDay?.date && isSameDay(selectedDay.date, day) ? null : data);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-card/20 backdrop-blur-sm border border-border/20 rounded-2xl p-6 sm:p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-xl text-foreground">
          Reflection Calendar
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevMonth}
            disabled={!canNavigateBack}
            className={`p-1 rounded-full transition-colors ${
              canNavigateBack
                ? "text-muted-foreground hover:text-foreground hover:bg-muted/20"
                : "text-muted-foreground/30 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-body text-foreground min-w-[100px] text-center">
            {format(currentMonth, "MMMM yyyy")}
          </span>
          <button
            onClick={handleNextMonth}
            className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/20 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!canNavigateBack && (
        <p className="text-xs text-muted-foreground/50 font-body text-center mb-4">
          Members can view past months
        </p>
      )}

      {loading ? (
        <div className="h-48 flex items-center justify-center">
          <div className="animate-pulse text-sm text-muted-foreground">Loading...</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} className="text-center text-xs text-muted-foreground/50 font-body pb-2">
                {d}
              </div>
            ))}

            {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {days.map((day) => {
              const dateKey = format(day, "yyyy-MM-dd");
              const data = dayData.get(dateKey);
              const hasData = data && (data.moodValue || data.hasRitual);
              const isSelected = selectedDay && isSameDay(selectedDay.date, day);

              return (
                <button
                  key={dateKey}
                  onClick={() => handleDayClick(day)}
                  disabled={!hasData}
                  className={`aspect-square rounded-full flex items-center justify-center transition-all ${
                    hasData
                      ? `${getMoodColor(data?.moodValue || null, data?.hasRitual || false)} cursor-pointer hover:ring-2 hover:ring-foreground/20`
                      : "cursor-default"
                  } ${isSelected ? "ring-2 ring-foreground/40" : ""}`}
                >
                  {data?.hasRitual && (
                    <span className="w-1.5 h-1.5 rounded-full bg-ritual/70" />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {selectedDay && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-6 pt-4 border-t border-border/20">
                  <p className="text-sm font-body text-foreground mb-3">
                    {format(selectedDay.date, "MMMM d, yyyy")}
                  </p>
                  <div className="space-y-2 text-sm font-body text-muted-foreground">
                    {selectedDay.moodValue && (
                      <p>Mood: {["Calm", "Settled", "Neutral", "Unsettled", "Tense"][selectedDay.moodValue - 1]}</p>
                    )}
                    {selectedDay.stressLevel && (
                      <p>Stress: <span className="capitalize">{selectedDay.stressLevel}</span></p>
                    )}
                    {selectedDay.oneWord && (
                      <p>Feeling: "{selectedDay.oneWord}"</p>
                    )}
                    {selectedDay.hasRitual && (
                      <p className="text-ritual/80">Completed a ritual</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </motion.div>
  );
}
