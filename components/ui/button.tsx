"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, type HTMLMotionProps } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOTION } from "@/design/motion";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0C0C] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 select-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary: "bg-[#0C0C0C] text-white hover:bg-[#1E1E20] shadow-[0_6px_18px_rgba(12,12,12,0.16)]",
        secondary:
          "bg-[#F7F7F8] text-[#0C0C0C] border border-[rgba(12,12,12,0.07)] hover:bg-[#EFEFF1]",
        glass:
          "bg-white/75 text-[#0C0C0C] border border-white/90 hover:bg-white shadow-[0_4px_14px_rgba(12,12,12,0.05)]",
        done: "bg-[rgba(47,191,138,0.14)] text-[#0F7653] border border-[rgba(47,191,138,0.28)] hover:bg-[rgba(47,191,138,0.22)]",
        danger:
          "bg-[rgba(229,72,77,0.12)] text-[#B42328] border border-[rgba(229,72,77,0.22)] hover:bg-[rgba(229,72,77,0.18)]",
      },
      size: {
        md: "min-h-[44px] px-5 text-[14px]",
        lg: "min-h-[50px] px-6 text-[15px]",
        chip: "min-h-[38px] px-4 text-[13px]",
        icon: "h-[44px] w-[44px] p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children">,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

export function Button({
  className,
  variant,
  size,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: MOTION.tapScale }}
      transition={{ duration: MOTION.fast, ease: MOTION.ease }}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function DoneChip({
  label = "Done",
  active = false,
  onClick,
}: {
  label?: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: MOTION.tapScale }}
      transition={{ duration: MOTION.fast, ease: MOTION.ease }}
      className={cn(
        "inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2FBF8A] focus-visible:ring-offset-2",
        active
          ? "bg-[#2FBF8A] text-white shadow-[0_6px_16px_rgba(47,191,138,0.28)]"
          : "bg-[rgba(47,191,138,0.14)] text-[#0F7653] hover:bg-[rgba(47,191,138,0.22)]"
      )}
    >
      <span
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-full border-[1.75px]",
          active ? "border-white text-white" : "border-[#0F7653] text-[#0F7653]"
        )}
      >
        <Check className="h-3 w-3 stroke-[3]" />
      </span>
      {label}
    </motion.button>
  );
}
