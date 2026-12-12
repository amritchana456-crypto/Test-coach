# Focused step stack

**Difference from [Featured Card](../README.md):** the graphic enlarges and brightens one current step in an overlapping sequence rather than featuring one independent card. The still does not establish that it scrolls, moves automatically, or functions as a control.

**Agent:** Treat this as a visual hierarchy example. For a real flow, put the active step, readable label, and explicit position (e.g. Step 2 of 4) in plain text. If showing other steps, use a logical list with statuses and preserve room for labels. Do not reduce contrast on required steps, overlap interactive targets, hide validation errors, or make the stack the only way to navigate. If it's decorative, use a noninteractive view or provide one textual equivalent rather than several false focus targets.

**Fitness example:** optional decoration on an onboarding welcome screen. In the actual check-in, use plain Step 2 of 4, Back and Continue. Test narrow widths, focus order, completed and blocked steps, visible status without color and reduced motion. [React Bits Stepper](https://reactbits.dev/components/stepper) is a related progress-layout reference, not an exact stack or a source of onboarding rules.
