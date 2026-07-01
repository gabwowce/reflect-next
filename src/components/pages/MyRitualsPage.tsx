"use client";

import { useEffect, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { format } from "date-fns";

interface Ritual {
  id: string;
  question: string;
  cards: { name: string; orientation?: string }[];
  spread_name: string;
  post_ritual_emotion: string | null;
  unlock_level: string | null;
  created_at: string;
}

export function MyRitualsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [rituals, setRituals] = useState<Ritual[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchRituals();
    }
  }, [user]);

  const fetchRituals = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("rituals")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setRituals(data as unknown as Ritual[]);
    }
    setLoading(false);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-mystical">
        <Navigation />
        <div className="min-h-screen flex items-center justify-center pt-14">
          <p className="text-muted-foreground font-body">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mystical">
      <Navigation />

      <div className="max-w-3xl mx-auto px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-2">
            My Rituals
          </h1>
          <p className="text-muted-foreground font-body mb-8">
            Your past reflections and insights.
          </p>

          {rituals.length === 0 ? (
            <div className="bg-card/30 border border-border/50 rounded-2xl p-8 text-center">
              <p className="text-muted-foreground font-body mb-4">
                You haven&apos;t saved any rituals yet.
              </p>
              <button
                onClick={() => router.push("/")}
                className="font-body text-sm text-foreground underline underline-offset-4"
              >
                Begin your first ritual
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {rituals.map((ritual, index) => (
                <motion.div
                  key={ritual.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="bg-card/30 border border-border/50 rounded-xl p-5"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <p className="font-body text-foreground leading-relaxed">
                      &quot;{ritual.question}&quot;
                    </p>
                    <span className="text-xs text-muted-foreground font-body whitespace-nowrap">
                      {format(new Date(ritual.created_at), "MMM d, yyyy")}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {ritual.cards.slice(0, 3).map((card, i) => (
                      <span
                        key={i}
                        className="text-xs bg-muted/30 text-muted-foreground px-2 py-1 rounded-full font-body"
                      >
                        {card.name}
                        {card.orientation === "reversed" && " ↓"}
                      </span>
                    ))}

                    {ritual.post_ritual_emotion && (
                      <span className="text-xs bg-ritual/10 text-foreground/70 px-2 py-1 rounded-full font-body ml-auto">
                        Felt: {ritual.post_ritual_emotion}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
