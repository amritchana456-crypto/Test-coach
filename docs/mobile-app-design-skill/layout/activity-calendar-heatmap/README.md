# Activity calendar heatmap

**Use when:** People want to see *which days* had activity and spot patterns over weeks or months. Use a short history list if they primarily need exact entries, or bars if they primarily compare weekly totals. A heatmap is not a to-do list or a streak counter.

**Observed:** The Build Index Habitlark clip shows four views: Today (action cards), Habits (habit list and editing), Year (a colored day grid), and Insights (summary charts). The new pattern is the Year view. Reuse the [action-queue dashboard](../action-queue-dashboard/README.md) for what needs doing and [metric cards](../metric-cards/README.md) for summaries. The clip is a desktop showcase, not proof of working data, accessibility, or mobile behavior. The code shown in the clip is not needed.

## Design it around real days

- Pick one measure per heatmap and label it. Example: “Habits completed per day” with a legend for 0, 1, 2–3, and 4+. These bands are examples; pick bands that mean something for the data, or use a simple completed/not-completed view for one binary habit. If it shows several habits together, name the aggregate and say what any filter changes.
- Make recorded zero, unknown/no data, and future days distinct. If a day had no scheduled habits, do not imply the user missed anything. Use a consistent calendar time zone and define week-start and day boundaries for the user. Keep past activity even if a streak resets.
- Use month labels, a visible legend, and day details as text. Don't rely on color or hover for meaning. On phones, prefer a month view with previous/next controls or a recent-weeks summary over shrinking a full year into tiny targets. Put the exact date and value in an accessible list or table; if cells are interactive, reveal details on tap and keyboard activation too.
- Keep the action of logging today separate from browsing history. Put yearly patterns behind History or Year unless history is the main reason people open the screen. On a smaller app, Today and History can be enough; the four showcase views are not required.

**Check:** Verify one date against the underlying history, including a zero day, a no-data day and a future day. Try a month boundary, time-zone change, a narrow screen, zoom, keyboard and screen-reader access. Check that the summary and filtered day details agree.

**References:** [GitHub's contribution calendar](https://docs.github.com/en/account-and-profile/concepts/contributions-on-your-profile) is a real example of a long-range activity view, not a model for habit or time-zone rules. [shadcn/ui Chart](https://ui.shadcn.com/docs/components/base/chart) can support the separate analytics view. [Magic UI Animated Circular Progress Bar](https://magicui.design/docs/components/animated-circular-progress-bar) is only a visual cue for a defined total. [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) can inspire the card layout. None is a drop-in calendar heatmap; straightforward calendar cells and a text alternative are enough.
