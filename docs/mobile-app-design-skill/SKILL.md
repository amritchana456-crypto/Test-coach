---
name: mobile-app-design-skill
description: Design and refine mobile app presentation, motion, loading, feedback, typography, and responsive layout. Use for making an existing flow feel more polished, choosing an interaction pattern, or reviewing a visual prototype. Not for changing product logic or authentication.
---
# Mobile app design

**Scope:** A standalone knowledge base of reusable patterns, tips, tradeoffs, and fictional examples. No owner project is the default target. Do not inspect, link to, or recommend the owner's project repositories as part of maintaining this skill. Keep references tied to the pattern rather than to any actual app or client.

1. Name the user, moment, and goal. What did they just do? What do they expect? What would confuse them? Treat assumptions as hypotheses.
2. Check layout and hierarchy before motion. In any in-scope UI review, proactively flag concrete palette or hierarchy issues and recommend the smallest useful fix. See [palette review](foundations/ui-color-roles/palette-review/README.md); don't change the palette without agreement. What should the eye find first? Is the next action reachable and the copy legible? Preserve the existing flow unless the product owner asks to change it.
3. Use the map below to pick one pattern and compare it with a simpler version, including no animation when appropriate. For a meaningful visual or interaction decision, follow the process below.
4. Specify the trigger, idle/pending/success/error states as relevant, what changes, what stays in place, how it ends, and what happens with reduced motion. Give feedback as soon as the user acts; never show success before the action succeeds.
5. Test the same interaction on a phone-sized screen and at intermediate widths. Check keyboard focus, readable text, slow loading, repeated taps, and interrupting movement when relevant. Report what you actually tested.

## Show, recommend, then ask

Apply this across the skill: motion, loading, navigation, layout, feedback, forms, and other visible design choices.

1. **Start with the app type and the moment.** Use the actual `{App_Type}` and `{User_Action}` when known. Consider what the person needs right before and after the action. Ask one focused question only if missing context would change the options.
2. **Show 2–3 suitable options, not the whole catalog.** Say what the person will see, where it appears, what changes after their action, and what happens next. Use sample text or a small before/after description that makes the difference visible. Include a plain or no-effect option when it's a genuine contender.
3. **Recommend one and say why.** Give the reason that matters in this app and, if useful, what would make you choose the other option. Don't outsource the decision without a recommendation.
4. **Ask which one they prefer and wait before implementing a meaningful visual or interaction change.** If only one option fits, explain why and confirm rather than inventing alternatives. If the person already picked or explicitly delegated the choice, proceed and state the decision. Follow the existing design system for routine tweaks; don't ask for permission for each spacing adjustment or implementation detail. Don't present accessibility, honest status, and basic usability as optional choices.

**Example:** “In a shop app, when someone switches sizes, we can keep the product card visible and show a small spinner next to availability, or replace the availability row with a short skeleton. I’d keep the card and use the small spinner because the price and photo haven’t changed. Which would you like?”

## What should I use?

Start with what the user needs in that moment, not with an effect you want to add. Open just the matching pattern.

| What the user needs | Read this | When to skip it |
| --- | --- | --- |
| “Which button effect fits this moment?” | [Button interactions](motion/button-interactions/README.md) | Skip extra effects when plain pressed, pending, or done states are clearer. |
| “Should this surface look like glass?” | [Refractive glass](foundations/glass-surfaces/refractive-glass/README.md) | Inspect the real backdrop; keep solid or plain blur if bending doesn't help. |
| “Did my tap register?” | [Button press](motion/button-press/README.md) | Skip the movement if a color change or visible state already makes it clear. |
| “Should this respond when I point at it?” | [Hover reveals](motion/hover-reveals/README.md) | Skip hover-only content. Keep controls usable on touch and keyboard without the effect. |
| “How do I move through slides or long results?” | [Pagination](interactions/pagination/README.md) | Decide whether users need position, direct jumps, or more results. |
| “How do I find an item without crowding the header?” | [Expandable search](interactions/search/expandable-search/README.md) | Keep search visible when finding an item is the screen's main job. |
| “Does this task need to interrupt the current screen?” | [Dialogs and overlays](interactions/modals/README.md) | Skip a modal if inline content or a normal page is clearer. |
| “Where did this screen come from?” | [Screen transitions](motion/screen-transitions/README.md) | Skip a showy transition if it delays access or doesn't help people keep their place. |
| “How do I follow a short group as it opens?” | [List stagger](motion/list-stagger/README.md) | Skip it for long, frequently updated, or immediately interactive lists, or when reduced motion is on. |
| “The cards are loading. What's coming?” | [Skeletons](preloaders/skeletons/README.md) | Skip if content is already available or the shape is unknown. Never show them in place of an error or an empty state. |
| “Is this short action still working?” | [Spinners](preloaders/spinners/README.md) | Skip if the action is instant or you can show real progress instead. |
| “What happened to the thing I just tapped?” | [In-place state transitions](motion/in-place-state-transitions/README.md) | Skip the morph if a label or icon is enough. |
| “How far along is this download?” | [Measurable progress](preloaders/measurable-progress/README.md) | Don't show a percentage if the app can't measure progress. |
| “How should this app notify someone after an action?” | [Notification surfaces](feedback/notification-surfaces/README.md#present-the-options-before-implementing) | Show app-specific options, recommend one, and ask which to use before implementing. |
| “Did the action actually go through?” | [Success confirmation](feedback/success-confirmation/README.md) | Never show success before the action is confirmed. Use a pending or retry state instead. |
| “How do I move, group, add, or remove this?” | [Drag, drop, and swipe](interactions/drag-and-drop/README.md) | Skip the gesture when a simple control is clearer. Always keep a tap/click alternative. |
| “How do I reach a different part of the app?” | [Sidebars and navigation rails](interactions/sidebars/README.md) | Skip extra navigation levels when labeled primary links are enough. |
| “Can I read and use this at my screen size?” | [Responsive layouts](layout/responsive-layouts/README.md) | Don't add columns just because there's more space. |
| “How should this resize on smaller phones or with larger text?” | [CSS sizing units](layout/css-sizing-units/README.md) | Don't use viewport units for a card that should fit its container. |
| “Which things belong together?” | [Spacing and borders](layout/spacing-and-borders/README.md) | Try grouping with space before adding another border. |
| “Which keyboard should this field open?” | [Mobile keyboards](forms/mobile-keyboards/README.md) | Match the data, not the shape of the field. A keyboard hint isn't validation. |
| “How can someone pick an exact value without fighting the slider?” | [Precision slider](forms/precision-slider/README.md) | Show the value while it changes; provide a non-drag way to reach exact values. |
| “Which icon should I use for this?” | [Icon selection](foundations/icons/README.md) | Keep a consistent existing family; don't swap sets for decoration. |
| “What should I read first?” | [Typography](typography/README.md) | Start with size, weight, and contrast before adding a new font or effect. |

Before adding a pattern, check what the repo already has. Link an exact match; save a named variant for even a small observable difference in behavior or visual mechanics. Keep tabs separate from action buttons. See [Contributing](CONTRIBUTING.md#check-for-duplicates-and-variants-before-adding-anything).

For each pattern, keep the guidance in its `README.md`: when to use it, when to skip it, and how to test it. If a working example helps, keep `demo.html` beside it. Read the guidance before borrowing code from the demo.

For any component reference search, check shadcn/ui, Magic UI, and React Bits. Choose by behavior and accessibility first; label partial, visual-only, paid, and unverified matches. See [Contributing](CONTRIBUTING.md).

## Browse the reference library

- [SmoothUI showcase](references/component-showcases/smoothui/README.md): optional React examples, mapped to reusable patterns.- [Design laws](planning/design-laws/README.md): choose one or two review lenses for a real design problem and test the proposed fix.
- [Design polish checks](planning/design-polish/README.md): improve hierarchy and exact control before adding effects.
- [App psychology](planning/app-psychology/README.md): support the user's actual goal with informed choices, honest progress, and reminders they control.
- [Design glossary: 20 terms](foundations/design-glossary/README.md): find the relevant guide for a real UI issue; don't apply every technique.
- [Platform guides](references/platform-guides/README.md): read-only Apple Design and SwiftUI Expert references. When one clearly fits the task, tell the user what it would help with and ask before opening or applying the upstream guide. Continue with this skill alone if they decline or haven't answered.
- [Still-image reference batch 03](references/still-image-batch-03/README.md): nine screenshots on dark accents, component choice, status, feedback, and wireframes.
- [Still-image reference batch 02](references/still-image-batch-02/README.md): ten screenshots on dashboards, flow planning, tabs, color, and touch.
- [Screen inventory](planning/screen-inventory/README.md) and [user flow maps](planning/user-flow-map/README.md): separate what exists from how people move through it.
- [UI color roles](foundations/ui-color-roles/README.md) and [mobile touch checklist](foundations/mobile-touch-checklist/README.md): baseline checks before styling effects.
- [Still-image reference batch](references/still-image-batch/README.md): ten screenshots mapped to the relevant patterns.
- [Sign-in design patterns](forms/sign-in/README.md): choose the visual treatment separately from the supported sign-in method and step order.
- [Password form guidance](forms/password-guidance/README.md): show real requirements separately from optional strength feedback.
- [Interactions](interactions/README.md): drag, drop, and swipe patterns, chosen by what changes.
- [Motion](motion/README.md): press feedback, transitions, and the 19-pattern reference.
- [Preloaders](preloaders/README.md): skeleton layouts and motion, image previews, spinners, and when to skip them.
- [Feedback](feedback/README.md): confirmation, status badges, and notification surfaces.
- [UI states release checklist](feedback/ui-states/README.md): design loading, errors, empty results, recovery, and success before shipping.
- [Reusable component variants](foundations/component-variants/README.md): reuse the primitive; separate design choices from live interaction states.
- [Layout](layout/README.md): responsive layouts, spacing, and borders.
- [Typography](typography/README.md): roles, letter spacing, and long text.
- [Fictional worked example: Today’s Workout](examples/fitness-todays-workout/README.md): putting the patterns together.
- [Contributing and source checks](CONTRIBUTING.md).

Don't copy a brand's visual style or guess exact timing from a compressed clip. Record what you saw, what you recommend, and how to verify it separately.
