# Motion timing: response, usable reveal, finish

The Glide Studio clip compares a menu opening at roughly 2.4 s, 0.1 s, and 0.7 s, then labels three scales: Press 0.16 s, Reveal 0.7 s, Scene 1.2 s. Those are the demo's displayed values and choices, not measured standards. A 0.1 s open isn't inherently too fast, and 0.7 s can feel slow for a familiar menu. An instant switch can be the best answer.

| Moment | What to measure or decide |
| --- | --- |
| First response | From input to the first visible acknowledgment, such as a press state or the menu opening. Start promptly. Do not wait for the full press effect before responding. |
| Usable reveal | When the interface is readable and the next action can be taken. For a common menu, make options available as soon as possible. If motion moves hit targets or hides keyboard focus, shorten it, animate only decoration, or remove it. |
| Visual finish | When optional movement settles. An occasional scene can settle after the UI is usable. Do not chain press, reveal and scene as compulsory waits, or queue old effects after a second action. |

**Try on a phone:** compare instant, a small quick fade, and a longer decorative finish for the same action. Log or record first feedback, usable controls, and final settling separately. Use the calmer option that still explains what happened. Test repeated taps, Back or Close mid-motion, slow devices and reduced motion. Show real loading separately; don't simulate data work with a decorative wait.

See [interruptible animation](../interruptible-animation/README.md), [list stagger](../list-stagger/README.md), and [screen transitions](../screen-transitions/README.md). [Google's INP guide](https://web.dev/articles/inp) measures interaction responsiveness on the web, not how long a decorative effect takes to finish. [shadcn/ui Drawer](https://ui.shadcn.com/docs/components/base/drawer) supplies a surface, not a timing rule. [Magic UI Blur Fade](https://magicui.design/docs/components/blur-fade) and [React Bits Animated Content](https://reactbits.dev/animations/animated-content) are visual examples, not standards or a reason to block the next tap.
