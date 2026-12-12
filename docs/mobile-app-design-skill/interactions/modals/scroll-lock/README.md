# Modal scroll lock: keep the page where the user left it

**Mistake shown in the clip:** Locking the page scroll removes a space-taking scrollbar, so the content shifts sideways. On a phone, swiping past the end of a scrollable sheet can also move the page behind it. These are different bugs; the clip's 15px shift and scroll positions are examples, not constants.

## What to do instead

1. **Lock the actual background scroller for a true modal.** Use the project's dialog or drawer primitive first and verify what it does. Keep overflowing dialog content scrollable, including on small screens. Inert background and trapped focus aren't proof that scrolling is locked. Don't lock a nonmodal overlay that is meant to let people use the page.
2. **Preserve the scroll gutter.** On sites with classic scrollbars, try `scrollbar-gutter: stable` on the relevant scroll container (usually the root for viewport scrolling), applied before opening. It does not reserve space for overlay scrollbars. If needed, use the primitive's compensation or measure the space before applying the lock and compensate once. Don't hard-code 15px or stack manual compensation on top of a library's. Check fixed headers and sticky actions, not just the page body.
3. **Contain scrolling inside the modal.** Put `overscroll-behavior-y: contain` on the dialog's real scrolling area when appropriate. This prevents scroll chaining where supported; it isn't a replacement for locking the background. Test real iPhone Safari, including short content and swiping outside the scrolling area. If the background still moves and the project has no working primitive, consider a fixed-body fallback only for a body-scrolling page: save the position and existing styles, pin the body at that offset, then restore styles and the same position on close. For an app shell, target the real scrolling region instead. Keep the lock until the last blocking overlay closes, and clean it up on dismissal or unmount. If closing goes to a new route, let that route own its scroll position.

## Before shipping

1. Midway down a long page, open the dialog. Check that the header and the item behind it stay in place horizontally and vertically. Try classic and overlay scrollbars and a page too short to scroll.
2. Swipe at both ends of a long sheet and over a short sheet on a real phone. Make sure the background stays still, the sheet still scrolls when needed, and the keyboard doesn't cover the last action.
3. Close by button and Escape where applicable. Open again and repeat. Verify the same scroll position, focus return, and normal scrolling afterward. If restoring focus nudges the page, use non-scrolling focus restoration where appropriate.

**References:** [MDN scrollbar-gutter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter), [MDN overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior), and [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/base/dialog) as a behavior starting point. [Magic UI Hero Video Dialog](https://magicui.design/docs/components/hero-video-dialog) is a presentation reference, not a general scroll-lock solution. No equivalent scroll-lock primitive was verified in the free [React Bits catalog](https://reactbits.dev/get-started/index).

[Back to modals](../README.md).
