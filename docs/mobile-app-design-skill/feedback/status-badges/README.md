# Status badges

**Observed:** The specimen shows compact status chips with icons, text, and tinted backgrounds: Queued, Scheduled, In progress, Ready, Waiting, Paused and Reviewing, plus a separate High Priority cue.

**Agent:** Use a badge to describe current state; make it a button only when it has a real action. Don't mix urgency with lifecycle state: a check-in can be **Waiting** and **High priority** at the same time. Define state labels from real data. Pair color with clear words, add an icon only if it helps, and avoid reusing one color to mean unrelated outcomes. One relevant badge per row is usually enough; allow wrap and use a readable accessible label.

**Check:** no colors, long labels, compact cards, inconsistent updates and live announcements. Don't announce every badge again on a feed refresh. [shadcn/ui Badge](https://ui.shadcn.com/docs/components/base/badge) is the display base. For a message about a change rather than a persistent status, see [Notification surfaces](../notification-surfaces/README.md).
