# Action-queue dashboard

**Observed:** The HRM dashboard anatomy screenshot combines primary navigation, KPIs, trends, payroll status, upcoming dates and pending requests. Its density fits a desktop reference better than a phone.

**Difference from [Agenda dashboard](../agenda-dashboard/README.md):** the main job is prioritizing work that needs action, not seeing what happens next in time.

**Agent:** Put the queue that needs decisions first. Make a KPI explain its window and link to the matching filtered list if it acts as a control. Put trends and reference statistics below the work queue. On a phone preserve the ordering and use details pages rather than squeezing the desktop grid into a tiny screen. Avoid misusing alerts for ordinary metrics.

**Fitness example:** coach dashboard starts with Check-ins to review, then Active clients, then upcoming sessions and trends. Test zero/many urgent items, count/list agreement, permissions, partial data, keyboard operation and narrow widths. [shadcn/ui Chart](https://ui.shadcn.com/docs/components/aria/chart) for actual charts; [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) for visual inspiration only.
