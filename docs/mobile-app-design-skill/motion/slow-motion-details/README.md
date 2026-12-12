# Six details in slow motion

The Part 5 reel shows six interaction effects one by one. The curve drawings and callout values illustrate the edit, not verified production settings or a reason to block input. Use the plain functional state first, then compare it with one effect.

| Clip item | Mechanism | Guide |
| --- | --- | --- |
| 01 Copy button | Copy icon changes into a check and the button widens. | [Copy-to-check morph](../../feedback/clipboard-copy/button-morph/README.md) |
| 02 Text field | The label floats up and the focus line grows from the center. | [Floating field label](../../forms/floating-field-label/README.md) |
| 03 Checkout steps | The line fills after one step completes and the next marker activates. | [Step progress](../../forms/step-progress/README.md) |
| 04 Map pin | The pin drops, rebounds, and settles at the marked point. | [Map pin landing](../map-pin-landing/README.md) |
| 05 Delete | A visual copy flies to a bin as the list gap closes. | [Fly-to-bin](../../feedback/delete-to-bin/README.md) |
| 06 Photo viewer | The photo follows the drag and returns to a smaller gallery position in the shown sequence. | [Drag-to-dismiss photo](../../interactions/photo-viewer/drag-dismiss/README.md) |

Previously covered: [copy outcomes](../../feedback/clipboard-copy/README.md), [shared elements](../screen-transitions/shared-element/README.md), [interruptibility](../interruptible-animation/README.md), and [success confirmation](../../feedback/success-confirmation/README.md). The new notes cover the specific gestures or presentations without replacing those rules.

**Catalog check:** [shadcn/ui Field](https://ui.shadcn.com/docs/components/base/field) gives functional label/error structure. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) are visual references, not verified drop-in implementations of these six behaviors.

## What the narration adds

The checkout check draws before the next marker pulses; the pin compresses at impact and sends out ripples; the bin lid snaps shut; and the photo shrinks during a downward drag and returns to its thumbnail on release in the example. Those are optional visual details. For the input, the clip calls the moving text a placeholder, but implement it as a persistent associated label.

## Where else the patterns fit

Reuse the same interaction rule, not just the same animation.

| Pattern | Example beyond the clip | Keep it honest |
| --- | --- | --- |
| Copy-to-check | Copy a meeting link, invite code or reference number. | Only show Copied once the clipboard write succeeds. |
| Floating label | Address forms, profile editing, ticket filters. | Keep an associated label and check autofill. |
| Step connector | Booking, onboarding, submitting a claim. | Advance on a real valid step, not a timer. |
| Pin landing | Pickup point, saved place, selected store. | Animate the marker visual, not the coordinates. |
| Fly-to-bin | Remove an attachment, queue entry, or playlist item. | “Removed from list” isn't necessarily “deleted forever.” |
| Drag to dismiss | Photo gallery, receipt preview, attachment viewer. | Preserve Close/Back and the user's place on return. |

See the companion [animated icon guide](../animated-icons/README.md).
