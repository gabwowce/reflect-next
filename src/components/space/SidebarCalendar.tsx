"use client";

import { useState, useEffect } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, subMonths, addMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";

interface DayData {
  date: Date;
  moodValue: number | null;
  stressLevel: string | null;
  oneWord: string | null;
  hasRitual: boolean;
}

interface SidebarCalendarProps {
  isMember?: boolean;
  onDaySelect?: (date: Date, data: DayData) => void;
}

export function SidebarCalendar({ isMember = false, onDaySelect }: SidebarCalendarProps) {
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

  const handleDayClick = (day: Date) => {
    const dateKey = format(day, "yyyy-MM-dd");
    const data = dayData.get(dateKey);
    if (data) {
      const newSelected = selectedDay?.date && isSameDay(selectedDay.date, day) ? null : data;
      setSelectedDay(newSelected);
      if (newSelected) {
        onDaySelect?.(day, newSelected);
      }
    }
  };

  if (!user) {
    return (
      <div className="text-center py-4">
        <p className="text-xs text-muted-foreground/60 font-body">
          Sign in to see your calendar
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm text-foreground/80 uppercase tracking-wide">
          Calendar
        </h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => canNavigateBack && setCurrentMonth(subMonths(currentMonth, 1))}
            disabled={!canNavigateBack}
            className={`p-1 rounded transition-colors ${
              canNavigateBack
                ? "text-muted-foreground hover:text-foreground hover:bg-muted/20"
                : "text-muted-foreground/30 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-body text-foreground/80 min-w-[70px] text-center">
            {format(currentMonth, "MMM yyyy")}
          </span>
          <button
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted/20 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {!canNavigateBack && (
        <p className="text-xs text-muted-foreground/40 font-body text-center mb-3">
          Members can view past months
        </p>
      )}

      {loading ? (
        <div className="h-32 flex items-center justify-center">
          <div className="animate-pulse text-xs text-muted-foreground">Loading...</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-7 gap-1">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} className="text-center text-xs text-muted-foreground/40 font-body pb-1">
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
                  className={`aspect-square rounded-full flex items-center justify-center transition-all text-xs ${
                    hasData
                      ? `${getMoodColor(data?.moodValue || null, data?.hasRitual || false)} cursor-pointer hover:ring-1 hover:ring-foreground/20`
                      : "cursor-default"
                  } ${isSelected ? "ring-1 ring-foreground/40" : ""}`}
                >
                  {data?.hasRitual && (
                    <span className="w-1 h-1 rounded-full bg-ritual/70" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedDay && (
            <div className="mt-4 pt-3 border-t border-border/20">
              <p className="text-xs font-body text-foreground/80 mb-2">
                {format(selectedDay.date, "MMMM d")}
              </p>
              <div className="space-y-1 text-xs font-body text-muted-foreground/70">
                {selectedDay.moodValue && (
                  <p>{["Calm", "Settled", "Neutral", "Unsettled", "Tense"][selectedDay.moodValue - 1]}</p>
                )}
                {selectedDay.stressLevel && (
                  <p className="capitalize">{selectedDay.stressLevel} stress</p>
                )}
                {selectedDay.oneWord && (
                  <p>"{selectedDay.oneWord}"</p>
                )}
                {selectedDay.hasRitual && (
                  <p className="text-ritual/70">Ritual completed</p>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
