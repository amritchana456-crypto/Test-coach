# Structure a dashboard for mobile

The North Tech Group clip compares a flat dashboard against ten examples. The useful critique is **no hierarchy**. A plain number or list can be the best answer; needing more charts or live data is not a rule. The reel is an edited showcase, not a usability test or evidence of live connections.

## Decide the order before choosing cards

1. Ask what someone came here to **do, check, or compare**. Put the evidence that supports that decision and the next action near the top. An action queue or next appointment beats a revenue chart on a task-first home.
2. Build the first pass in one column: **primary action or answer → two or three supporting facts if useful → short list or one chart → link to detail**. Treat that as a starting point, not a template every screen needs. Put units, period, and last update where they change the meaning.
3. Choose the simplest matching view below. Keep the same data, filters, and reading order when changing the visual style or moving between widths. Give each chart a readable takeaway or text detail. Make loading, zero, empty, stale and error states distinct.
4. Ask the owner to pick between two or three app-appropriate structures when the choice is meaningful. Preview with real-length labels, one long list, a slow load, and large text. Check that the top task is obvious before scrolling and that no main action requires sideways scrolling or a gesture.

**Example:** For an operations app, put “3 orders need review” and its action first, then a short list and a link to all orders. For a reporting app, put this week's key metric and period first, then one trend and a link to the report. Don't force both to use the same hero card.

## Ten examples, by purpose

| Clip label | What it is useful for | Pattern |
| --- | --- | --- |
| 01 Bento | Mixed-size tiles for a deliberate overview. | [Bento](../card-layouts/bento/README.md) and [mixed metrics](../metric-cards/mixed-metric-grid/README.md) |
| 02 Neon Analytics | Theme variation on trend and metric cards, not another information structure. | [Dark accents](../../foundations/dark-accent-surfaces/README.md) |
| 03 Leaderboard | Ranking items or participants who can meaningfully be compared. | [Leaderboard](leaderboard/README.md) |
| 04 KPI Strip | A few figures that put a recent-items list in context. | [KPI strip](kpi-strip/README.md) |
| 05 Goal Rings | Progress toward real, named targets. | [Goal rings](goal-rings/README.md) |
| 06 Regions Map | Geography plus a ranked list of values; list first if comparison matters more than location. | [Regions map](regions-map/README.md) |
| 07 Funnel | Show where the same group drops out of a process. | [Funnel](funnel/README.md) |
| 08 Glass | A surface treatment; it should not change what the screen communicates. | [Glass surfaces](../../foundations/glass-surfaces/refractive-glass/README.md) |
| 09 Live Feed | Recent events and a clearly stated connection state. | [Live feed](live-feed/README.md) |
| 10 Drag Widgets | Optional dashboard personalization, not a setup requirement. | [Magnetic grid](../../interactions/drag-and-drop/organization/magnetic-grid/README.md) |

See [Agenda](../agenda-dashboard/README.md) for what happens next, [Action queue](../action-queue-dashboard/README.md) for work that needs a decision, and [Cards](../card-layouts/README.md) for the shapes of individual sections.

**Reference check:** [shadcn/ui Chart](https://ui.shadcn.com/docs/components/aria/chart) is a chart wrapper, [Magic UI Bento Grid](https://magicui.design/docs/components/bento-grid) is an optional grid example, and [Magic UI Dotted Map](https://magicui.design/docs/components/dotted-map) is a visual map reference, and [React Bits Count Up](https://reactbits.dev/text-animations/count-up) animates a number but does not measure or refresh it. None decides what goes first or supplies meaningful data.

For the visual handoff after sign-in, see [dashboard entrance](../../motion/list-stagger/dashboard-entrance/README.md). Pick the first useful card before animating anything.

When a dashboard has distinct work areas, see [Overview and dedicated workspaces](overview-and-workspaces/README.md) to decide what stays on Home and what moves to its own page.
