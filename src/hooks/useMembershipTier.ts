"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import type { MembershipTier } from "@/lib/membership";

export function useMembershipTier() {
  const { user } = useAuth();
  const [tier, setTier] = useState<MembershipTier>("free");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setTier("free");
      setLoading(false);
      return;
    }

    setLoading(true);
    const supabase = createClient();
    supabase
      .from("profiles")
      .select("membership_tier")
      .eq("user_id", user.id)
      .single()
      .then(({ data }) => {
        const value = data?.membership_tier;
        setTier(value === "plus" || value === "premium" ? value : "free");
        setLoading(false);
      });
  }, [user]);

  return { tier, loading };
}
