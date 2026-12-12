# Notification inbox reveal

In the silent command-center clip, a right-side panel appears over the dashboard; its heading and top notice appear before the remaining rows. The recording also zooms, which does not prove the actual app zooms. Unlike the dashboard entrance, this reveal follows an explicit inbox action and can be opened repeatedly.

On tap, open one stable surface anchored to the notification action, with a readable title and a clear way to close. Show ready items immediately. If supporting content benefits from polish, prefer a short fade, not a long stagger that makes recent alerts wait or moves hit areas. Keep loading, empty and error states distinct. On desktop choose modal only if the background must be blocked; on mobile consider a full-screen inbox when rows are long. Preserve dashboard context and restore focus on close when appropriate. This persistent inbox is different from a temporary toast.

Test opening, closing and reopening quickly, keyboard and touch, focus, reading order, slow data and reduced motion. A visible item must be usable without waiting for its animation. [shadcn/ui Sheet](https://ui.shadcn.com/docs/components/base/sheet) is for a modal side sheet; use layout rather than a modal for a nonmodal split view. See [notification surfaces](../../../../../feedback/notification-surfaces/README.md).
