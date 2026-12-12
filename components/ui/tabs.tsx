"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { MOTION } from "@/design/motion";

export interface TabOption {
  id: string;
  label: string;
}

export function SegmentedTabs({
  tabs,
  value,
  onChange,
  className,
  layoutId = "segmented-pill",
}: {
  tabs: TabOption[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
  layoutId?: string;
}) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center rounded-full bg-[#EFEFF2] p-1 border border-[rgba(12,12,12,0.04)]",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === value;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative z-10 min-h-[38px] rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0C]",
              isActive ? "text-[#0C0C0C]" : "text-[#5F656B] hover:text-[#0C0C0C]"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: MOTION.base, ease: MOTION.ease }}
                className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_8px_rgba(12,12,12,0.07)]"
              />
            )}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
