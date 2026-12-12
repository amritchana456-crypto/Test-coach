# Animate UI showcase

The clip presents animated React components built for a shadcn-style workflow. The examples are optional. “Same API” or “same styles” in the reel is not evidence that every installed component and custom variant can be replaced unchanged.

| Clip idea | Skill placement |
| --- | --- |
| [Liquid Button](https://animate-ui.com/docs/components/buttons/liquid) | Reuse [Liquid fill hover](../../../motion/hover-reveals/surface/invert-reveal/liquid-fill/README.md). Decorative; unrelated to upload or download progress. Use the existing [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) for the action itself if it fits. |
| [Sliding Number](https://animate-ui.com/docs/primitives/texts/sliding-number) | [Sliding number](../../../motion/in-place-state-transitions/sliding-number/README.md). Real value first, optional motion second. |
| [Morphing Text](https://animate-ui.com/docs/primitives/texts/morphing) | Reuse [in-place state transitions](../../../motion/in-place-state-transitions/README.md) and the [previous showcase note](../asanshay/README.md). Compare [Magic UI Morphing Text](https://magicui.design/docs/components/morphing-text). Keep important labels legible; test emoji, local scripts and reduced motion. |

**Adoption:** Reuse existing primitives if they work. Don't run the bulk CLI command from the clip by default. If a single component would help, tell the user why and ask before adding it. Check the [official CLI docs](https://animate-ui.com/docs/cli), the exact component source, license, dependencies and compatibility with the project's primitive and theme. Review what would change before applying it, then test the one interaction. No code was copied or installed.
