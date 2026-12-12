# Calendar reschedule by date

The clip shows a calendar chip apparently moving between dates and a confirmation toast. It doesn't verify the save or notification. This is different from [reordering a list](../../sorting/reorder-list/README.md): the item's scheduled date changes.

- On a phone, make **Open item → Reschedule → Choose date → Save** the primary path. Offer drag only where a full calendar has enough room. Both paths must follow the same rules.
- Preview a valid date during the drag. Handle blocked dates, conflicting items, and cancellation without moving the confirmed item. Preserve the existing time and duration where appropriate, and explicitly show any change that affects other people.
- Only confirm the new date after the save succeeds; otherwise restore the old placement and offer a retry. Say someone was notified only if that separate action is confirmed.
- Check keyboard and single-tap access, long names, narrow layouts, date boundaries and time zones, save failures, and immediate navigation away after saving.

[shadcn/ui Calendar](https://ui.shadcn.com/docs/components/base/calendar) can provide date selection; it is not a rescheduling engine. [FullCalendar eventDrop](https://fullcalendar.io/docs/eventDrop) describes drop and revert support. See [W3C dragging alternatives](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html).
