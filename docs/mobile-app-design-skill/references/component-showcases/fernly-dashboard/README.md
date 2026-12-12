# Fernly: dashboard layout and seven-page map

Source: supplied short clip (1000085506.mp4), matching the [creator's Fernly template page](https://codeandchill.store/templates/fernly) and [alternate component preview](https://mcp.21st.dev/@codeandchill/components/fernly-project-dashboard). The shipped product description is from the creator; the clip is a desktop-width screen recording, not verification of mobile behavior or backend functionality. It has an audio track but no narration was recovered. The full template is paid; no code or assets were copied or installed.

## What stays in place

- **Left rail:** Dashboard, Tasks, Calendar, Analytics and Team; Settings and Help in a separate general group. Logout is an action, not one of the seven pages.
- **Top row:** “Search tasks” on the left; messaging/notification icons beside the profile area on the right, with a visible badge. The clip does not show the exact search or inbox behavior. Keep the placement reliable, but do not assume broad global search or put critical unseen alerts behind the avatar.
- **Content area:** Only the title, controls and content for the current page change. The dashboard shows an Add Project action and an Import Data secondary action, summary cards, a small analytics chart, a reminder and a short projects list. Those previews are distinct from the full destinations.

## Seven pages and why they are separate

| Page | Evidence | Job and pattern to reuse |
| --- | --- | --- |
| Dashboard | Shown | Scan project totals/statuses, the next reminder, recent work and one trend. On a real task-first home, put the action-needed count above a vanity total when it better serves the user. |
| Tasks | Shown | Manage work by status, with a board, filters and a New Task action. Use [Kanban](../../../interactions/drag-and-drop/sorting/kanban-move/README.md) with a non-drag way to change status. |
| Calendar | Shown | Month view plus selected-day agenda. On phones, use an [agenda-first view](../../../layout/agenda-dashboard/README.md) when the grid gets crowded. |
| Analytics | Shown | Investigate trends with a date range, multiple metrics and export. Leave range comparison and table-level detail off Home; expose exact values outside hover. |
| Team | Sidebar and creator description | Browse people and open a profile; use a short detail panel or phone detail page. The clip does not demonstrate it. |
| Settings | Profile form shown | Account/preferences; the Settings form is not the top-right identity control itself. Reuse [grouped settings](../../../layout/grouped-settings/README.md). |
| Help | Sidebar and creator description | Find help without competing with daily work. Its interior isn't shown in the clip. |

**Component checks:** [shadcn/ui Dashboard Blocks](https://ui.shadcn.com/blocks/dashboard) and [Sidebar](https://ui.shadcn.com/docs/components/base/sidebar) are structural references. [Magic UI Bento Grid](https://magicui.design/docs/components/bento-grid) and [React Bits Magic Bento](https://reactbits.dev/components/magic-bento) illustrate card layouts or styling, not routing or page hierarchy. Start from the [overview/workspace decision guide](../../../layout/mobile-dashboard/overview-and-workspaces/README.md).
