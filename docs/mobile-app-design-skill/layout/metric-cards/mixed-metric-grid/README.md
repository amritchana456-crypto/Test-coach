# Mixed metric grid

**Difference from [metric cards](../README.md):** the weather board combines full-width time plots with smaller tiles for a current value, a scale, a direction and a time arc. The shape reflects the kind of data, not a consistent visual decoration.

**Agent:** Use a full-width timeline where time/value labels need space. Use an arc or gauge only with a meaningful range and accessible text; it is not automatically progress. Show direction as text as well as a pointer, label forecasts or estimates separately from observed values when both appear, and don't imply data that the source doesn't provide. Fitness example: weekly trend can be full width; today's measured totals can be compact. Don't copy weather-specific gauges into unrelated health metrics.

**Test:** compare with a text-only layout, enlarge text, remove one data series, check units and chronological ordering, and verify chart labels agree with the source. [shadcn/ui Chart](https://ui.shadcn.com/docs/components/aria/chart) can supply the chart base; Magic UI rings and React Bits bento visuals aren't substitutes for scales or data.
