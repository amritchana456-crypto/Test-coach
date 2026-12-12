# Screen transitions
**Use when:** the next view comes from an object the user just tapped. Keep a familiar anchor, such as the workout title, visible through the change. Let movement settle without making the action wait.
**Skip when:** the screens are unrelated, the effect can't be interrupted cleanly, or a cut is clearer. Offer a calm static alternative for reduced motion.
**Check:** go back mid-move and tap twice. Make sure the screen, focus, and navigation end in the right state. Compare with a simple switch.
**References:** [Apple: Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/), [Google: Material motion](https://m3.material.io/styles/motion), [Motion layout animation](https://motion.dev/docs/react-layout-animations).

Use the [eight-style chooser](clip-index.md) to compare slide, fade, zoom, shared element, modal sheet, flip, circle reveal, and card stack. Choose by navigation relationship before motion.

See [shader reveal](shader-reveal/README.md) for optional rendering polish after choosing the navigation relationship.
