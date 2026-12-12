# Pull to refresh: resisted drag

The “Why premium apps feel smooth” narration explains that the finger moves farther than the list. Its 35% example describes list travel relative to finger travel, **not** amount downloaded, a refresh threshold, or a platform default.

Use on a list or feed a person reasonably expects to update. At the top, the list or indicator can move a smaller distance than a downward drag. Provide a visible release cue at the native or chosen threshold. Release before it and the list returns without refreshing; release after it and request one refresh. Keep existing content available while it refreshes. Separate refreshing, updated, failed and offline states; do not make a short decorative pull count as confirmed fresh data.

Prefer the platform's existing refresh implementation. Offer a visible named Refresh action where this gesture is available so the same task works without pulling. Don't put a custom refresh on top of browser/system behavior or interrupt ordinary scrolling, zooming, or text selection. Preserve the person's position when possible and don't replay the entrance animation. Reduced motion can use a static status instead of a spring effect.

**Check:** pull below/above threshold, drag while not at the top, rapid repeats, failure/offline, a valid refresh returning no changes, and refresh via keyboard or tap. Try the app's normal platform behavior before tuning resistance.

References: [Android Pull to refresh](https://developer.android.com/develop/ui/compose/components/pull-to-refresh), [Apple refreshable](https://developer.apple.com/documentation/swiftui/view/refreshable(action:)), and [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) for the non-gesture action. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) are visual references, not refresh implementations.
