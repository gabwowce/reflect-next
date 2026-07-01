"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { ChevronDown } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { Link } from "@/i18n/navigation";

interface Ritual {
  id: string;
  question: string;
  cards: any[];
  spread_name: string;
  post_ritual_emotion: string | null;
  created_at: string;
  reading_preview: string | null;
}

interface PastReflectionsProps {
  isMember?: boolean;
}

export function PastReflections({ isMember = false }: PastReflectionsProps) {
  const { user } = useAuth();
  const [rituals, setRituals] = useState<Ritual[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchRituals();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchRituals = async () => {
    const supabase = createClient();
    const limit = isMember ? 5 : 3;

    const { data, error } = await supabase
      .from("rituals")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (!error && data) {
      setRituals(data as Ritual[]);
    }
    setLoading(false);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (!user) {
    return (
      <div className="text-center py-4">
        <p className="text-muted-foreground/70 font-body text-sm mb-3">
          Sign in to save and revisit your rituals.
        </p>
        <Link
          href="/auth"
          className="text-sm font-body text-foreground underline underline-offset-4 hover:text-foreground/80"
        >
          Sign in
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-3">
        <div className="h-14 bg-muted/20 rounded-xl animate-pulse" />
        <div className="h-14 bg-muted/20 rounded-xl animate-pulse" />
      </div>
    );
  }

  return (
    <div>
      {rituals.length === 0 ? (
        <p className="text-muted-foreground/60 font-body text-sm text-center py-4">
          No reflections yet. Your rituals will appear here.
        </p>
      ) : (
        <div className="space-y-2">
          {rituals.map((ritual) => (
            <div
              key={ritual.id}
              className="bg-card/30 border border-border/30 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleExpand(ritual.id)}
                className="w-full p-3 text-left flex items-start justify-between gap-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-body text-foreground/90 text-sm leading-relaxed truncate">
                    "{ritual.question}"
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground font-body">
                      {format(new Date(ritual.created_at), "MMM d")}
                    </span>
                    {ritual.post_ritual_emotion && (
                      <span className="text-xs text-ritual/80 font-body capitalize">
                        {ritual.post_ritual_emotion}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground transition-transform shrink-0 mt-1 ${
                    expandedId === ritual.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {expandedId === ritual.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 pb-3 pt-0">
                      <div className="border-t border-border/20 pt-3">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {ritual.cards.slice(0, 3).map((card: any, i: number) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-0.5 rounded-full bg-muted/30 text-muted-foreground font-body"
                            >
                              {card.name}
                            </span>
                          ))}
                        </div>

                        {ritual.reading_preview && (
                          <p className="text-xs text-muted-foreground/80 font-body leading-relaxed line-clamp-2">
                            {ritual.reading_preview}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {rituals.length >= 3 && (
            <Link
              href="/my-rituals"
              className="block text-center text-xs font-body text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              View all →
            </Link>
          )}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-border/10 text-center">
        <p className="text-xs text-muted-foreground/50 font-body mb-1">
          Go deeper with patterns and insights.
        </p>
        <Link
          href="/membership"
          className="text-xs font-body text-foreground/70 underline underline-offset-2 hover:text-foreground transition-colors"
        >
          Explore Membership
        </Link>
      </div>
    </div>
  );
}
