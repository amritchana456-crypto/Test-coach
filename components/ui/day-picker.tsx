"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { MOTION } from "@/design/motion";

export interface DayItem {
  id: string;
  letter: string;
  date: string;
  hasWorkout?: boolean;
}

export function DayPicker({
  days,
  selectedId,
  onSelect,
}: {
  days: DayItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-7 gap-1">
      {days.map((day) => {
        const isSelected = day.id === selectedId;
        return (
          <motion.button
            key={day.id}
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={{ duration: MOTION.fast, ease: MOTION.ease }}
            onClick={() => onSelect(day.id)}
            aria-pressed={isSelected}
            className={cn(
              "flex min-w-0 flex-col items-center gap-1.5 rounded-full py-2 px-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0C]",
              isSelected
                ? "bg-white shadow-[0_6px_18px_rgba(12,12,12,0.07)]"
                : "hover:bg-white/60"
            )}
          >
            <span
              className={cn(
                "text-[11px] font-medium",
                isSelected ? "text-[#0C0C0C]" : "text-[#5F656B]"
              )}
            >
              {day.letter}
            </span>
            <span
              className={cn(
                "flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[13px] sm:text-[14px] font-semibold tabular-nums transition-colors",
                isSelected
                  ? "bg-[#0C0C0C] text-white shadow-[0_4px_12px_rgba(12,12,12,0.18)]"
                  : "border border-[rgba(12,12,12,0.08)] bg-[#F7F7F8] text-[#5F656B]"
              )}
            >
              {day.date}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
