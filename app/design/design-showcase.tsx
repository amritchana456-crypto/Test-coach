"use client";

import * as React from "react";
import { ArrowRight, Check, Flame, CalendarClock, Sparkles } from "lucide-react";
import type { ClientDashboardData, WeightUnit } from "@/data/types";
import { formatWeight } from "@/lib/utils";
import { Card, GlowCard } from "@/components/ui/card";
import { Button, DoneChip } from "@/components/ui/button";
import { SegmentedTabs } from "@/components/ui/tabs";
import { DayPicker } from "@/components/ui/day-picker";
import { LoveCoverCard } from "@/components/ui/love-cover-card";
import { FloatingNav } from "@/components/ui/floating-nav";
import { ProgressChart } from "@/components/ui/progress-chart";
import { BarbellLoader } from "@/components/ui/barbell-loader";
import {
  SkeletonCard,
  EmptyState,
  ErrorBanner,
  OfflineBanner,
} from "@/components/ui/states";

const WEEK_DAYS = [
  { id: "mon", letter: "M", date: "14" },
  { id: "tue", letter: "T", date: "15" },
  { id: "wed", letter: "W", date: "16" },
  { id: "thu", letter: "T", date: "17" },
  { id: "fri", letter: "F", date: "18" },
  { id: "sat", letter: "S", date: "19" },
  { id: "sun", letter: "S", date: "20" },
];

export function DesignShowcase({ data }: { data: ClientDashboardData }) {
  const [unit, setUnit] = React.useState<WeightUnit>("kg");
  const [planTab, setPlanTab] = React.useState("workout");
  const [selectedDay, setSelectedDay] = React.useState("tue");
  const [navTab, setNavTab] = React.useState("today");
  const [doneToggle, setDoneToggle] = React.useState(false);

  const weightParts = formatWeight(data.client.currentWeightKg, unit);
  const deltaValue =
    unit === "lbs"
      ? (data.client.weightDeltaKg * 2.20462).toFixed(1)
      : data.client.weightDeltaKg.toFixed(1);

  return (
    <main className="mx-auto w-full max-w-[1160px] px-4 pt-6 pb-32 sm:px-6 lg:px-8">
      {/* Top Header */}
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium text-[#5F656B]">
            Phase 0 · Style Test Page
          </p>
          <h1 className="text-[28px] font-semibold tracking-[-0.025em] text-[#0C0C0C] sm:text-[32px]">
            Bhullar / Coach
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <SegmentedTabs
            layoutId="unit-toggle"
            value={unit}
            onChange={(val) => setUnit(val as WeightUnit)}
            tabs={[
              { id: "kg", label: "kg" },
              { id: "lbs", label: "lbs" },
            ]}
          />
          <img
            src={data.coach.avatarUrl}
            alt={data.coach.name}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow-[0_4px_14px_rgba(12,12,12,0.12)]"
          />
        </div>
      </header>

      {/* Row 1: Coach Cover Card + Single Hero Glow Pricing Card */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LoveCoverCard
            imageSrc={data.coach.mobileCoverUrl}
            meta="Coach Love · Auckland, NZ"
            title="Welcome back, Sam."
            subtitle="Time to work. Hit your numbers."
            className="h-full min-h-[300px] sm:min-h-[330px]"
            action={
              <Button variant="glass" size="md">
                Start
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />
        </div>

        <GlowCard variant="top" className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium text-[#0C0C0C]">
              <Sparkles className="h-3.5 w-3.5" />
              Most Popular
            </span>
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0C0C0C]">
              3-Month Transformation
            </h2>
            <div className="flex items-baseline gap-1 tabular-nums">
              <span className="text-[36px] font-semibold tracking-[-0.03em] text-[#0C0C0C]">
                $250
              </span>
              <span className="text-[14px] text-[#5F656B]">/ 3 months</span>
            </div>
            <p className="text-[14px] leading-relaxed text-[#43474D]">
              Full workout plan, smart meal swaps, weekly chats, and 4-week photo check-ins with Love.
            </p>
          </div>

          <div className="space-y-3">
            <Button variant="primary" size="lg" className="w-full">
              Book with $75 deposit
            </Button>
            <ul className="space-y-1.5 text-[13px] text-[#0C0C0C]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#0F7653]" />
                $75 counts toward your full plan
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#0F7653]" />
                1-on-1 30-min call with Love
              </li>
            </ul>
          </div>
        </GlowCard>
      </section>

      {/* Row 2: Stat Card + Weight Chart + Workout "Load the Bar" */}
      <section className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        <Card className="flex flex-col justify-between gap-4 lg:col-span-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-medium text-[#5F656B]">
              Body weight
            </span>
            <span className="rounded-full bg-[#F7F7F8] px-3 py-1 text-[12px] font-semibold text-[#0F7653] tabular-nums">
              {deltaValue} {unit}
            </span>
          </div>
          <div className="tabular-nums">
            <span className="text-[36px] font-semibold tracking-[-0.03em] text-[#0C0C0C]">
              {weightParts.whole}
            </span>
            <span className="text-[28px] font-semibold text-[#7C8288]">
              {weightParts.decimal}
            </span>
            <span className="ml-1.5 text-[16px] font-medium text-[#5F656B]">
              {weightParts.unit}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-[rgba(12,12,12,0.06)] pt-3 text-[13px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0C0C0C]">
              <Flame className="h-4 w-4 text-[#FF7E47]" />
              {data.client.streakDays} day streak
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#5F656B]">
              <CalendarClock className="h-4 w-4" />
              Check-in tomorrow
            </span>
          </div>
        </Card>

        <Card className="lg:col-span-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-[16px] font-semibold text-[#0C0C0C]">
              Weight trend
            </h3>
            <span className="text-[12px] text-[#5F656B]">Last 6 weeks</span>
          </div>
          <ProgressChart data={data.weightHistory} unit={unit} />
        </Card>

        <Card className="md:col-span-2 lg:col-span-4">
          <BarbellLoader
            exerciseName={data.todayExerciseName}
            totalSets={4}
            initialCompleted={2}
          />
        </Card>
      </section>

      {/* Row 3: Buttons, Tabs, and Day Picker */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[16px] font-semibold text-[#0C0C0C]">
              Tabs &amp; buttons
            </h3>
            <SegmentedTabs
              layoutId="plan-tab-demo"
              value={planTab}
              onChange={setPlanTab}
              tabs={[
                { id: "workout", label: "Workout" },
                { id: "meals", label: "Meals" },
              ]}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary">Start Workout</Button>
            <Button variant="secondary">Swap Food</Button>
            <DoneChip
              label={doneToggle ? "Saved" : "Done"}
              active={doneToggle}
              onClick={() => setDoneToggle((v) => !v)}
            />
            <Button variant="danger" size="chip">
              Cancel
            </Button>
          </div>
        </Card>

        <Card className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-semibold text-[#0C0C0C]">
              Week picker
            </h3>
            <span className="text-[12px] text-[#5F656B]">December</span>
          </div>
          <DayPicker
            days={WEEK_DAYS}
            selectedId={selectedDay}
            onSelect={setSelectedDay}
          />
        </Card>
      </section>

      {/* Row 4: Floating Glass Bottom Nav Preview */}
      <section className="mb-6 space-y-3">
        <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0C0C0C]">
          Floating bottom bar
        </h2>
        <div className="rounded-[28px] border border-[rgba(12,12,12,0.05)] bg-white/45 px-3 py-6 sm:px-6 overflow-x-auto">
          <FloatingNav activeId={navTab} onSelect={setNavTab} showPlus />
        </div>
      </section>

      {/* Row 5: Boring States (Loading, Empty, Error, Offline) */}
      <section className="space-y-4">
        <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0C0C0C]">
          Loading, empty &amp; alert states
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <SkeletonCard />
          <EmptyState
            title="No check-in photos yet"
            description="Upload your front, back, left, and right photos to start your 4-week tracker."
          />
          <div className="flex flex-col justify-center gap-3">
            <OfflineBanner />
            <ErrorBanner message="Could not save this set. Tap again to retry." />
          </div>
        </div>
      </section>
    </main>
  );
}
