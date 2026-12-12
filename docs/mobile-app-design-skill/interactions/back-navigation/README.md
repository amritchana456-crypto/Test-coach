# Back navigation should preserve context

The Glide Studio clip contrasts an edge swipe that appears to leave the app with three behaviors. The mockup doesn't prove real navigation or restoration. These are navigation and recovery rules, not a new animation style.

1. [Back goes one step](one-step/README.md): return Day 2 → Lisbon → Trips instead of jumping to the app root.
2. [Ask before losing work](unsaved-work/README.md): use confirmation for actual loss, not every ordinary Back or app exit.
3. [Keep the user's place](restore-context/README.md): restore the relevant screen position and filters when returning.

**Quick test:** Open a detail from a scrolled and filtered list. Go Back with the visible button, then with the supported system gesture. Both should return to the same context. Repeat after making an unsaved change, canceling a back gesture, and backgrounding the app. Test what happens from a direct link as well.

[shadcn/ui Alert Dialog](https://ui.shadcn.com/docs/components/base/alert-dialog) can render the confirmation. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) only move visuals; neither fixes Back or remembers the user's place.

When a link leaves the current screen or app, use the [external link handoff guide](external-link-handoff/README.md) to choose the right surface, label the switch and preserve the return point.
