# Adding a lesson

This is a universal skill, not a review or plan for an owner project. Do not check, link, name, or recommend the owner's projects to maintain it. Use fictional examples from varied domains and public component documentation. Record the transferable rule, when to use or skip it, and how to verify it. Use the existing topic folder and link exact matches; keep genuinely distinct variants separate.

Put new lessons in a topic folder and a named pattern subfolder. If the idea already exists, extend that pattern instead of adding a duplicate. Link the pattern from its topic index. Add a plain HTML demo beside the lesson if the effect is easier to try than read. Leave production repositories alone unless separately asked.

For each lesson record: user moment, source and timestamp when available, what was observed, what to borrow, when to skip it, and how to test it. If you measured timing, say how; distinguish an edited demo from production behavior. For native references, record app, platform and version if known. Try the normal path and an interruption; learn behavior from a clip, and use stills for layout and type.

For third-party components, prefer the official docs and check the exact component and license before copying any code. Keep attribution and notices when required. Demos here are original, with no external packages or assets. Do not commit raw third-party clips, credentials, or client data.

When researching components, always check the official catalogs for [shadcn/ui](https://ui.shadcn.com/docs/components), [Magic UI](https://magicui.design/docs/components), and [React Bits](https://reactbits.dev/get-started/index). Record the closest verified example from each, or explicitly say no suitable match was found. Label each as a functional match, a UI building block, or visual inspiration. Do not present a third-party registry item as a core component, or a Pro component as free. For behavior and access, prefer standards or the actual library documentation.

## Check for duplicates and variants before adding anything

1. Search the repo by the control's job, pattern name, and synonyms before creating a page. Read the closest page and any existing variants. Classify by behavior before appearance: a button runs an action, tabs select a peer panel, and a navigation link takes you to a destination. Don't turn tabs into button patterns just because they look like pills.
2. Compare the trigger, purpose, visible behavior or geometry, real states and result, and touch/keyboard/reduced-motion fallback. **Same** across those dimensions: keep the existing page and link to it from the clip index; add the source or a useful test only if it adds information. Cosmetic reskins alone don't require repeating the instructions.
3. **Small but observable difference**: save it as a clearly named variant beside or inside the closest pattern. State what changed, when to pick it, and what to test. Link both ways. Keep the existing guide; edit it only for corrections, shared rules or cross-links. **Different job or interaction model**: use a separate pattern in the appropriate family.
4. Check shadcn/ui, Magic UI and React Bits for the exact behavior or closest example. Record visual-only matches as such. Keep the index, pattern folders and links in sync; don't imply an app implementation was changed.
