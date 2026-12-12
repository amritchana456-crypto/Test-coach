# Tremor: optional React chart reference

The clip showcases Tremor's area fills, grouped bars with tooltips, multi-series lines, a two-axis chart, and interactive donut/pie examples. It is a UI showcase, not a usability test. Keep it as a reference, not a required dependency. The [Tremor copy-in docs](https://www.tremor.so/docs/getting-started/installation) and [separate Tremor NPM docs](https://npm.tremor.so/components) describe different setup paths; do not assume the clip's package command applies to the copy-in components. No packages were installed or code copied.

| Clip idea | Use it for | Avoid |
| --- | --- | --- |
| [Area chart](https://www.tremor.so/docs/visualizations/area-chart) with gradient fill | A trend when the area adds context and the line stays readable | Overlapping fills that hide one another; use a line first when the comparison is what matters. |
| [Grouped bars](https://www.tremor.so/docs/visualizations/bar-chart) | Comparing a few categories side by side for each period | Too many bars on a phone. Keep a zero baseline for ordinary magnitude comparisons. |
| [Multi-series line](https://www.tremor.so/docs/visualizations/line-chart) | Trends over the same time range | Connecting missing observations as if recorded or identifying curves by color alone. |
| [Combo or dual-axis chart](https://www.tremor.so/docs/visualizations/combo-chart) | Only when two different units must be read together and the relation is clear | Prefer two aligned charts with a shared time axis; different scales can make unrelated series look connected. If used, label both units and which series belongs to each. |
| [Donut / pie](https://www.tremor.so/docs/visualizations/donut-chart) | A few mutually exclusive parts of a meaningful whole | Use ordered bars for close comparisons, many categories, negative values, or values without a common whole. A donut breakdown is not a goal-progress ring. |

**Exact values:** Treat the tooltip shown in the clip as a convenience, not the only copy of the data. A phone user should be able to tap or open details, and keyboard and screen-reader users should have access to the same date, series, value, and unit. Offer a short text takeaway and a readable list or table when exact comparisons matter. Verify missing values aren't mistaken for zeros and compare the chart against its underlying data.

**Agent decision:** Choose the user question and chart type before choosing a library. If the project already uses [shadcn/ui Chart](https://ui.shadcn.com/docs/components/base/chart) or another suitable chart library, start there. Mention Tremor when a relevant example would help and ask before adding dependencies or copying in code. [Magic UI's circular progress](https://magicui.design/docs/components/animated-circular-progress-bar) is for a known goal fraction, not a share-of-total chart. [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) is a layout reference, not a chart engine.

[Back to metric cards](../../../layout/metric-cards/README.md).
