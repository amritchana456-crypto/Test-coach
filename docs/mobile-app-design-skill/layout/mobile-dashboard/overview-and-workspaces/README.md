# Overview and dedicated workspaces

Use when the app has a repeatable landing page plus distinct tasks such as managing records, checking dates, and investigating trends. The overview answers “What needs me now?”; the destination page answers one deeper question with the tools to act on it. See the [Fernly page map](../../../references/component-showcases/fernly-dashboard/README.md) for a case study. Do not copy its page count or desktop density into every app.

## Decide where each element belongs

| Layer | Keep here | Move out when |
| --- | --- | --- |
| Shared header | Search where routinely useful, notifications/inbox, account/profile. Keep their position consistent across destinations. Label the actual search scope: “Search tasks” is not “Search everything.” | Page-specific actions, filters or exports belong to that page and should not follow the user everywhere. |
| Primary navigation | A short, labeled set of destinations, with current page visible. Utilities such as Settings and Help can have a quieter group. | Do not give each KPI or widget a new destination; related details can share one workspace with a meaningful filter. |
| Overview | One primary next action or answer, a few useful summary cards, then limited previews. Link a preview to the actual work, e.g. “2 pending projects” → the pending filter in Projects. | If people need to search, compare time ranges, edit many records, or schedule repeatedly, give that task a dedicated page. |
| Work page | A descriptive title, the relevant scope/filters, one primary page action, and a layout built for the task: task list/board, calendar/agenda, analytics or settings. | A short contextual read can stay in a detail panel. Save full pages for tasks needing room, stable links, or repeated visits. |

Keep urgent, time-sensitive alerts visible when hiding them would put the user's work at risk. An unread badge is a cue; it isn't a replacement for a destination or list. Keep the notification control independent of the profile menu unless notifications are infrequent and hiding it won't hurt discoverability.

## Adapt the structure for a phone

- Convert a long sidebar to a short set of labeled primary destinations plus a clear More/Settings route when needed. Keep the most important tools reachable; use a labeled search icon leading to a full-width field only if constant search would crowd the header and search is secondary.
- Stack overview content in task priority, not the desktop grid's column order. Prefer one readable lead card, a short queue and one relevant preview to a squeezed row of four cards.
- Use an agenda for a dense calendar; a list or selectable status groups for a cramped board; readable single-column analytics with the same period and units. Do not make horizontal scrolling or gestures the only way to complete the main task.
- Keep shared navigation anchored between pages. Preserve the active destination, filters and list position on return. Do not replay a full reveal or count up from fake zeros on every navigation. Follow [layered reveal](../../../motion/list-stagger/dashboard-entrance/layered-reveal/README.md) only if visual motion helps.

**Agent check:** For each proposed destination, name the job, the action that opens it, and the first action inside. Compare a compact overview + work pages against a one-page design with local sections if the app is small. Show suitable choices and recommend one with a reason before significant changes. Test: “find a task,” “review pending work,” “find the next event,” “compare last month,” and “return to where you were.” Substitute equivalent tasks for the app. Each should have one obvious route and keep useful state on Back.
