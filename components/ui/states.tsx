import * as React from "react";
import { WifiOff, CalendarX2, AlertCircle } from "lucide-react";

export function SkeletonCard() {
  return (
    <div
      aria-label="Loading card"
      className="bhullar-card animate-pulse space-y-3.5 p-5"
    >
      <div className="h-4 w-28 rounded-full bg-[#ECECEF]" />
      <div className="h-8 w-40 rounded-full bg-[#ECECEF]" />
      <div className="h-3.5 w-full rounded-full bg-[#F2F2F5]" />
      <div className="h-3.5 w-2/3 rounded-full bg-[#F2F2F5]" />
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bhullar-card flex flex-col items-center justify-center gap-2.5 p-6 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F7F8] text-[#5F656B]">
        <CalendarX2 className="h-5 w-5" />
      </span>
      <h4 className="text-[15px] font-semibold text-[#0C0C0C]">{title}</h4>
      <p className="max-w-[260px] text-[13px] leading-relaxed text-[#5F656B]">
        {description}
      </p>
    </div>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-center gap-3 rounded-[20px] border border-[rgba(229,72,77,0.22)] bg-[rgba(229,72,77,0.08)] px-4 py-3 text-[13px] text-[#B42328]"
    >
      <AlertCircle className="h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function OfflineBanner() {
  return (
    <div className="flex items-center gap-3 rounded-[20px] border border-[rgba(245,165,36,0.26)] bg-[rgba(245,165,36,0.12)] px-4 py-3 text-[13px] text-[#7A4D00]">
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>No internet right now. Your saved plan is still ready.</span>
    </div>
  );
}
