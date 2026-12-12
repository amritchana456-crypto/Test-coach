# Modals, dialogs, and related overlays

Source: North Tech Group “10 Claude modals” CRM reel shared by Amrit. The designs demonstrate appearance and placement, not verified keyboard, focus, network, or routing behavior.

A modal **temporarily blocks interaction with the background**. Center, bottom, side and full-screen describe placement. Confirmation, multi-step, lightbox and command palette describe the job. Glass Blur and Spring Pop only change presentation. A sheet, drawer, lightbox, or palette can have a nonmodal alternative, so its appearance is not proof of modality.

| Clip example | Class | What is visible |
| --- | --- | --- |
| [Centered Dialog](placement/centered/README.md) | Placement | A small New deal form appears in the center while the CRM stays visible behind it. |
| [Bottom Sheet](placement/bottom-sheet/README.md) | Placement | A Quick add panel rises from the bottom and leaves some of the prior screen visible. |
| [Side Drawer](placement/side-drawer/README.md) | Placement | A record detail panel enters from the side with part of the list behind it. |
| [Full Screen](placement/full-screen/README.md) | Placement | A Pipeline report expands to cover the screen. |
| [Confirm Delete](recipes/confirm-delete/README.md) | Task pattern | A short prompt asks the person to confirm removing a specific deal. |
| [Multi Step](recipes/multi-step/README.md) | Task pattern | The same panel shows consecutive questions and step dots. |
| [Glass Blur](variants/glass-blur/README.md) | Visual variant | A centered form stays sharp while the page behind it is blurred. |
| [Lightbox](recipes/lightbox/README.md) | Task pattern | The open surface shows artwork and previous/next controls against a dark background. |
| [Spring Pop](variants/spring-pop/README.md) | Visual variant | The same centered form has a spring-like opening motion. |
| [Command Palette](recipes/command-palette/README.md) | Task pattern | A compact centered search box filters command choices. |

## Shared behavior and acceptance checks

- Prefer an inline change, popover for a small contextual choice, dedicated page, or persistent side panel if the background must stay useful. Don't turn routine notices into modals.
- For a real modal, use a tested primitive with an accessible name and deliberate initial focus. Keep background content inert and keyboard focus within the dialog, preserve visible focus, and make a Close or Cancel action visible. Support Escape following the [WAI-ARIA Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Return focus to the opener or a logical next location if it no longer exists. Don't apply modal ARIA to something that behaves nonmodally.
- Pick a dismissal policy before implementation. Outside click and swipe can be convenient for low-risk transient choices; don't silently lose a draft or make them the only ways to close. Keep controls usable with zoom/large text, keyboard open, touch, and reduced motion. Avoid showing one dialog on top of another if an inline status or one changed surface works.
- Test opening and closing by touch and keyboard, hitting Back, data failure, cancel with edits, repeated submission, narrow screens and closing during an animation. Ensure no lingering scroll lock, overlay or focus trap after dismissal.

For a page that jumps or moves behind an overlay, use [Modal scroll lock](scroll-lock/README.md). Check this separately from keyboard focus and the visual transition.

## Component check

- [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/base/dialog), [Drawer](https://ui.shadcn.com/docs/components/base/drawer), [Sheet](https://ui.shadcn.com/docs/components/base/sheet), [Alert Dialog](https://ui.shadcn.com/docs/components/base/alert-dialog) and [Command](https://ui.shadcn.com/docs/components/base/command) are behavior starting points. Check the project's primitive version and actual accessibility behavior.
- [Magic UI](https://magicui.design/docs/components) includes adjacent effects such as [Blur Fade](https://v3.magicui.design/docs/components/blur-fade). That effect is not a blurred backdrop implementation or a modal system.
- [React Bits Stepper](https://reactbits.dev/components/stepper) is a related multi-step reference. The Stepper alone does not provide modal focus, dismissal or validation. No verified free drop-in match for the complete set in those visual catalogs. No third-party code or footage was copied.
