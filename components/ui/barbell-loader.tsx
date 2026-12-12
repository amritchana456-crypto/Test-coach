"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw } from "lucide-react";
import { DoneChip } from "./button";
import { MOTION } from "@/design/motion";
import { cn } from "@/lib/utils";

const PLATE_COLORS = [
  "bg-[#0C0C0C]",
  "bg-[#2FBF8A]",
  "bg-[#5CB6FF]",
  "bg-[#FF6FAE]",
];

export function BarbellLoader({
  exerciseName,
  totalSets = 4,
  initialCompleted = 2,
}: {
  exerciseName: string;
  totalSets?: number;
  initialCompleted?: number;
}) {
  const [completed, setCompleted] = React.useState(initialCompleted);
  const allDone = completed >= totalSets;

  const handleCompleteSet = () => {
    setCompleted((prev) => Math.min(totalSets, prev + 1));
  };

  const handleReset = () => {
    setCompleted(0);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0C0C0C]">
            {exerciseName}
          </h3>
          <p className="text-[13px] text-[#5F656B]">
            {allDone
              ? "All sets done. Nice work."
              : `${completed} of ${totalSets} sets done`}
          </p>
        </div>
        <span className="rounded-full bg-[#F7F7F8] px-3 py-1.5 text-[12px] font-semibold text-[#0C0C0C] tabular-nums">
          80 kg
        </span>
      </div>

      {/* Minimal matte-dark barbell visual */}
      <div
        aria-label={`Barbell with ${completed} of ${totalSets} sets loaded`}
        className="relative flex h-[92px] items-center justify-center rounded-[22px] bg-[#F7F7F8] px-4 overflow-hidden"
      >
        {/* Left plates */}
        <div className="flex items-center justify-end gap-1 min-w-[68px]">
          <AnimatePresence>
            {Array.from({ length: completed }).map((_, i) => (
              <motion.div
                key={`l-${i}`}
                initial={{ x: -32, opacity: 0, scaleY: 0.7 }}
                animate={{ x: 0, opacity: 1, scaleY: 1 }}
                exit={{ x: -24, opacity: 0 }}
                transition={{ duration: MOTION.base, ease: MOTION.ease }}
                className={cn(
                  "rounded-[5px] shadow-[0_2px_6px_rgba(12,12,12,0.16)]",
                  PLATE_COLORS[i % PLATE_COLORS.length],
                  i === 0 ? "h-[54px] w-[12px]" : i === 1 ? "h-[46px] w-[11px]" : "h-[38px] w-[10px]"
                )}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Bar shaft */}
        <div className="mx-1 h-[8px] flex-1 max-w-[190px] rounded-full bg-[#1C1C1E] shadow-inner" />

        {/* Right plates */}
        <div className="flex items-center justify-start gap-1 min-w-[68px]">
          <AnimatePresence>
            {Array.from({ length: completed }).map((_, i) => (
              <motion.div
                key={`r-${i}`}
                initial={{ x: 32, opacity: 0, scaleY: 0.7 }}
                animate={{ x: 0, opacity: 1, scaleY: 1 }}
                exit={{ x: 24, opacity: 0 }}
                transition={{ duration: MOTION.base, ease: MOTION.ease }}
                className={cn(
                  "rounded-[5px] shadow-[0_2px_6px_rgba(12,12,12,0.16)]",
                  PLATE_COLORS[i % PLATE_COLORS.length],
                  i === 0 ? "h-[54px] w-[12px]" : i === 1 ? "h-[46px] w-[11px]" : "h-[38px] w-[10px]"
                )}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Tap controls (swipe alternative always present) */}
      <div className="flex items-center justify-between gap-3">
        <DoneChip
          label={allDone ? "Finished" : "Done set"}
          active={allDone}
          onClick={handleCompleteSet}
        />
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-[#5F656B] hover:bg-[#F7F7F8] hover:text-[#0C0C0C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0C]"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>
    </div>
  );
}
