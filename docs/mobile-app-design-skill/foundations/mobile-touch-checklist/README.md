# Mobile touch checklist

**Observed:** The mobile cheat sheet illustrates six checks. Treat its device numbers and layout choices as practical design starting points, not universal requirements.

1. **Tap targets:** use comfortably sized and spaced hit areas. The 44×44 CSS pixel example is a useful enhanced web target, not the general WCAG AA minimum. Check [Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) for the applicable requirement and exceptions.
2. **Main action:** make frequent actions easy to reach. Use a bottom action when it fits the flow; allow room for safe areas and the keyboard, and don't cover content or stack it on top of bottom navigation.
3. **Input text:** try legible, typically at least 16 CSS px as an iPhone web starting point; test actual Safari and PWA behavior rather than promising it prevents all focus zoom. Don't disable user zoom.
4. **Keyboard:** choose appropriate HTML field type and [inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode) for what people enter; it is a keyboard hint, not validation. Keep numeric-looking codes or numbers with leading zeros as text when appropriate. Test paste, autofill, and that error labels remain visible with the keyboard open.
5. **No required hover:** use a visible labeled action or discoverable More control; see [Hover reveals](../../motion/hover-reveals/README.md).
6. **Dialogs:** a [Drawer](https://ui.shadcn.com/docs/components/base/drawer) can serve as a bottom sheet for a short choice on a phone. Use a different surface when the task needs more room or is consequential; don't default to a sheet everywhere. Modal surfaces need a clear title, reachable close, managed focus and a logical place to return per [WAI-ARIA Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Dragging is not the only dismissal.

**Test:** try real iPhone and Android layouts if available, one-handed reach, large text, keyboard open, rotation, Back and modal close. [shadcn/ui Field](https://ui.shadcn.com/docs/components/base/field) and Drawer are functional starting points; no motion catalog replaces these checks.

See the [dialog and overlay chooser](../../interactions/modals/README.md) before picking a bottom sheet, dialog, panel, or route.

[Match the keyboard to the field](../../forms/mobile-keyboards/README.md) for phone, email and one-time code examples.
