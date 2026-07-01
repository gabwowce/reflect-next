"use client";

import { motion } from "framer-motion";
import { QuickStatus } from "./QuickStatus";
import { SidebarCalendar } from "./SidebarCalendar";

interface SpaceSidebarProps {
  isMember: boolean;
  onDaySelect?: (date: Date, data: any) => void;
}

export function SpaceSidebar({ isMember, onDaySelect }: SpaceSidebarProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="hidden lg:block lg:w-80 xl:w-96 shrink-0"
    >
      <div className="sticky top-24 space-y-6">
        <div className="bg-card/20 backdrop-blur-sm border border-border/20 rounded-2xl p-5">
          <QuickStatus />
        </div>

        <div className="bg-card/20 backdrop-blur-sm border border-border/20 rounded-2xl p-5">
          <SidebarCalendar isMember={isMember} onDaySelect={onDaySelect} />
        </div>
      </div>
    </motion.aside>
  );
}
