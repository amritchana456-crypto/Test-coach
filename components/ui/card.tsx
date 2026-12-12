import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("bhullar-card p-5 sm:p-6", className)} {...props} />;
}

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "top" | "sky" | "rim";
}

export function GlowCard({
  variant = "top",
  className,
  ...props
}: GlowCardProps) {
  const glowClass =
    variant === "sky"
      ? "bhullar-glow-sky"
      : variant === "rim"
        ? "bhullar-glow-rim"
        : "bhullar-glow-top";

  return (
    <div
      className={cn(
        "rounded-[28px] border border-[rgba(255,255,255,0.85)] p-5 shadow-[0_12px_36px_rgba(12,12,12,0.055)] sm:p-6",
        glowClass,
        className
      )}
      {...props}
    />
  );
}
