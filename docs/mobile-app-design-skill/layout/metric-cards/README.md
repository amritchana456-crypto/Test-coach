# Metric cards

**Observed:** A light 2×2 health dashboard uses one value and compact graphic per tile; a battery widget puts percent first and time-to-full second; a dark watch concept gives each metric its own view. These are visual references, not health, charging or chart claims.

1. Put the **label, value, unit, and timeframe** in real text. Don't require someone to decode a tiny chart or remember what color means.
2. Use a **ring for a real fraction of a defined goal**, a line for change over time, and bars for comparison or discrete periods. If you don't have the denominator, time series or meaningful bars, show the value alone. Do not fabricate a trend or silently use zero for missing data.
3. Pick one visual cue per tile. Preserve order and reading hierarchy if a 2×2 grid needs to become a single column. Offer a textual summary or detailed accessible view when the chart adds information.
4. Distinguish metric state (e.g. goal completion) from [task progress](../../preloaders/measurable-progress/README.md) (e.g. download completion). Use accurate last update and estimated labels when relevant.

**Variants:** [At-a-glance status](at-a-glance-status/README.md) and [one-metric detail](one-metric-detail/README.md). Fitness example: Steps shows value and goal only if both are known; Sleep can show duration and recent trend when there is data. Don't show four colorful charts just because the mockup does.

**Test:** long/large values, localized numbers and units, no data, over-goal values, reduced motion, narrow width, contrast without color, and chart/text agreement.

**References:** [shadcn/ui Chart](https://ui.shadcn.com/docs/components/aria/chart) for chart implementation; [Magic UI Animated Circular Progress Bar](https://magicui.design/docs/components/animated-circular-progress-bar) is a ring visual to adapt if motion is appropriate; [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) is a layout/visual reference, not a charting engine.

**Variant:** [Mixed metric grid](mixed-metric-grid/README.md) spans wider plots and compact values when they answer different questions.

**Optional chart reference:** [Tremor chart examples and selection checks](../../references/chart-libraries/tremor/README.md) for detailed dashboards. Reuse an existing chart library where possible.
