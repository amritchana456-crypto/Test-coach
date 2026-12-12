"use client";

import * as React from "react";
import { motion } from "motion/react";
import {
  Home,
  Dumbbell,
  MessageCircle,
  TrendingUp,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MOTION } from "@/design/motion";

const NAV_ITEMS = [
  { id: "today", label: "Today", icon: Home },
  { id: "plan", label: "Plan", icon: Dumbbell },
  { id: "chat", label: "Chat", icon: MessageCircle },
  { id: "progress", label: "Progress", icon: TrendingUp },
];

export function FloatingNav({
  activeId,
  onSelect,
  showPlus = true,
  onPlusClick,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  showPlus?: boolean;
  onPlusClick?: () => void;
}) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-2.5">
      <nav
        aria-label="Preview bottom bar"
        className="glass-surface flex items-center gap-0.5 sm:gap-1 rounded-full p-1 sm:p-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeId;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.95 }}
              transition={{ duration: MOTION.fast, ease: MOTION.ease }}
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex min-h-[46px] min-w-[54px] sm:min-h-[48px] sm:min-w-[60px] flex-col items-center justify-center gap-0.5 rounded-full px-2 sm:px-3 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0C]",
                isActive ? "text-[#0C0C0C]" : "text-[#5F656B] hover:text-[#0C0C0C]"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="floating-nav-pill"
                  transition={{ duration: MOTION.base, ease: MOTION.ease }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#EFEFF2]/90"
                />
              )}
              <Icon className={cn("h-5 w-5", isActive && "stroke-[2.4]")} />
              <span>{item.label}</span>
            </motion.button>
          );
        })}
      </nav>
      {showPlus && (
        <motion.button
          type="button"
          aria-label="Quick add"
          whileTap={{ scale: 0.94 }}
          transition={{ duration: MOTION.fast, ease: MOTION.ease }}
          onClick={onPlusClick}
          className="flex h-[50px] w-[50px] sm:h-[56px] sm:w-[56px] shrink-0 items-center justify-center rounded-full bg-[#0C0C0C] text-white shadow-[0_12px_28px_rgba(12,12,12,0.22)] hover:bg-[#1E1E20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0C] focus-visible:ring-offset-2"
        >
          <Plus className="h-5 w-5 sm:h-6 sm:w-6" />
        </motion.button>
      )}
    </div>
  );
}
