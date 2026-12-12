# Asanshay component showcase

The clip shows six ideas from [Asanshay's catalog](https://ds.asanshay.com/). It's a third-party registry that can be used with shadcn tooling, not part of the core shadcn/ui component set.

| Clip idea | Where it belongs and when to use it |
| --- | --- |
| [Long Press Button](https://ds.asanshay.com/long-press-button) | [Hold to confirm](../../../interactions/hold-to-confirm/README.md). Deliberate secondary gesture, never the only route. |
| [Tool Call](https://ds.asanshay.com/chat-tool) and a reasoning display | [Assistant tool activity](../../../feedback/tool-activity/README.md). Show real public action status, not private reasoning. |
| [Morphing Text](https://ds.asanshay.com/morphing-text) | [In-place state transitions](../../../motion/in-place-state-transitions/README.md). An optional visual for short changing words, never the only way to read a label or result. [Magic UI Morphing Text](https://magicui.design/docs/components/morphing-text) is a close visual reference. |
| Textured loaders | [Spinners](../../../preloaders/spinners/README.md). A visual variation for an unknown wait, not a new loader behavior. Keep the pending label and show actual progress if measurable. |
| [Draggable Window](https://ds.asanshay.com/window) | [Drag and drop](../../../interactions/drag-and-drop/README.md). Desktop workspace reference, distinct from list reordering. Keep windows in bounds and provide controls to reposition, resize or reset without dragging. Prefer a normal page or sheet on phones. |
| [ASCII Wave](https://ds.asanshay.com/ascii-wave) | Decorative background only. Keep the plain surface as the fallback; skip on reduced motion and keep text contrast intact. [React Bits Pro ASCII Waves](https://pro.reactbits.dev/docs/components/ascii-waves) is an adjacent paid effect, not a required component. |

Treat each as a reference. If a pattern genuinely fits, tell the user why and ask before adding an external registry item. Inspect the specific source, license, dependencies and registry file changes before approving adoption. [shadcn/ui registry namespaces](https://ui.shadcn.com/docs/registry/namespace) explains the distribution mechanism. No registry command was run, no code was copied, and no security approval is implied.
