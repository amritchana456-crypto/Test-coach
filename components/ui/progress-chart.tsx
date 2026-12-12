"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { WeightPoint } from "@/data/types";

export function ProgressChart({
  data,
  unit = "kg",
}: {
  data: WeightPoint[];
  unit?: "kg" | "lbs";
}) {
  const chartData = data.map((point) => ({
    label: point.dateLabel,
    weight:
      unit === "lbs"
        ? Number((point.weightKg * 2.20462).toFixed(1))
        : point.weightKg,
  }));

  return (
    <div className="h-[190px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 14, right: 12, left: -8, bottom: 0 }}
        >
          <defs>
            <linearGradient id="bhullarLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFAE87" />
              <stop offset="50%" stopColor="#FF6FAE" />
              <stop offset="100%" stopColor="#5CB6FF" />
            </linearGradient>
            <linearGradient id="bhullarAreaGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFAE87" stopOpacity={0.34} />
              <stop offset="50%" stopColor="#FF6FAE" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#5CB6FF" stopOpacity={0.32} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 4"
            vertical={false}
            stroke="rgba(12,12,12,0.06)"
          />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#5F656B", fontSize: 12 }}
            dy={8}
          />
          <YAxis
            width={40}
            domain={["dataMin - 1", "dataMax + 1"]}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${Math.round(v)}`}
            tick={{ fill: "#7C8288", fontSize: 11 }}
          />
          <Tooltip
            cursor={{ stroke: "#0C0C0C", strokeWidth: 1, strokeDasharray: "2 3" }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const value = payload[0].value;
              return (
                <div className="rounded-full bg-[#0C0C0C] px-3 py-1 text-[12px] font-semibold text-white tabular-nums shadow-[0_8px_20px_rgba(12,12,12,0.2)]">
                  {value} {unit}
                </div>
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="weight"
            isAnimationActive={false}
            stroke="url(#bhullarLineGrad)"
            strokeWidth={2.5}
            fill="url(#bhullarAreaGrad)"
            activeDot={{
              r: 5,
              fill: "#0C0C0C",
              stroke: "#FFFFFF",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
