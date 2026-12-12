# Agenda dashboard

**Observed:** The Meetings mockup distinguishes a current meeting, glanceable counts, an upcoming preview on Home, and a dedicated date-grouped list with a visible overlap label. The screenshot contains a floating action and bottom destinations; their interaction is unverified.

**Agent:** Give Home one current/next item with a clear action. Show useful counts only when each can explain its scope; link explicitly to the full agenda instead of hiding upcoming items behind a horizontal gesture. In Agenda, group by date, show time and relevant time zone, and indicate conflicts or changes with text. Keep the primary action reachable without overlaying the last content row; provide an empty-day state.

**Fitness example:** show today's workout or next coaching call first, then the next few scheduled sessions and See schedule. Keep the full week on a separate screen. Test none/today/many, time zone and boundary dates, long labels, cancelled slots, clear focus and safe-area space. [shadcn/ui Card](https://ui.shadcn.com/docs/components/base/card) is a structure reference; [Magic UI Bento Grid](https://magicui.design/docs/components/bento-grid) is an optional grouping reference, not an agenda.

See [Calm entrance, less crowded schedule](schedule-density/README.md) for a worked desktop-to-phone example.
