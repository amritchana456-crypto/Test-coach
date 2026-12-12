# Dashboard entrance: stable shell, small card stagger

The Physio Clinic Portal showcase shows a steady sidebar with dashboard metrics and chart bars appearing or filling in. It does not show real sign-in, a role change, or how the data loads. The login-to-dashboard entrance below applies the visual idea to that separate use case. No clip timing is treated as a specification.

## Two different motions

- **Page handoff:** After confirmed sign-in, open the appropriate destination immediately. Show the frame, heading, and primary action as soon as they are available. For ordinary page changes, keep persistent navigation still and try a short content fade or an instant switch. Use movement only if it helps explain the navigation.
- **Card entrance:** On the first arrival at that dashboard, keep card slots fixed. Let a few already-ready supporting cards rise a few pixels and settle in reading order. Show the first useful card right away. Do not animate every card or restart on every tab, filter change, data refresh, scroll, or Back.

**Timing probe, not a rule:** Try up to three supporting cards, roughly 6–10 px of rise, 35–45 ms between starts, and 140–180 ms for each card. End the complete entrance in roughly a quarter second. Animate inner decoration if moving an interactive card would make the hit target drift. Never let a user focus an invisible control or wait to use an available action.

## Layout and data still come first

Order the first card by what the person needs in that view, not by what looks best animated. An operator might see “Orders to review” first; a viewer might see a report summary first. Reuse the motion recipe, not a fixed sequence or assumed permissions. Leave unavailable data in an honest skeleton or pending state, reserve its space, and show it when ready without restarting the whole sequence. Don't count revenue from a fake zero or make an empty chart look like confirmed data.

**Test:** compare with no motion on a small phone. Use slow and already-loaded data, interrupted navigation, keyboard focus, large text, repeat visits, and reduced motion. In reduced motion, show the ready content directly; never add a wait just to preserve timing.

**References:** [Screen transitions](../../screen-transitions/README.md), [mobile dashboard structure](../../../layout/mobile-dashboard/README.md), [shadcn/ui Skeleton](https://ui.shadcn.com/docs/components/base/skeleton) for real pending states, [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) as motion references only. No package is required for the effect.

For card stagger versus drawing data inside stable cards, see [layered dashboard reveal](layered-reveal/README.md).
