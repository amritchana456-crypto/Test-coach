import * as React from "react";
import { cn } from "@/lib/utils";

export function LoveCoverCard({
  imageSrc,
  title,
  subtitle,
  meta,
  action,
  className,
}: {
  imageSrc: string;
  title: string;
  subtitle: string;
  meta?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] bg-[#0C0C0C] shadow-[0_14px_40px_rgba(12,12,12,0.14)] min-h-[290px] flex flex-col justify-end",
        className
      )}
    >
      <img
        src={imageSrc}
        alt="Love Bhullar"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[rgba(12,12,12,0.88)] via-[rgba(12,12,12,0.28)] to-transparent"
      />
      <div className="relative z-10 flex items-end justify-between gap-4 p-6">
        <div className="space-y-1">
          {meta && (
            <p className="text-[12px] font-medium text-white/80">{meta}</p>
          )}
          <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
            {title}
          </h2>
          <p className="text-[14px] text-white/80">{subtitle}</p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
