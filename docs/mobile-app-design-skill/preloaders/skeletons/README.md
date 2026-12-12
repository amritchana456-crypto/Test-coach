# Skeletons
**Use when:** content is not ready and its shape is known. Reserve the real layout's space and expose one readable loading status.
**Skip when:** content is ready or a simple action is saving. Don't make placeholders interactive; avoid a fast, distracting shimmer.
**Check:** compare placeholder and loaded layout on a narrow phone. Test error and reduced-motion states. The delay in the [demo](demo.html) is simulation, not production behavior.
**References:** [shadcn/ui Skeleton](https://ui.shadcn.com/docs/components/base/skeleton), [Carbon loading](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines).

## Choose shape separately from motion

- Choose a layout: [profile](layouts/profile/README.md), [feed](layouts/feed/README.md), [table rows](layouts/table-rows/README.md), [dashboard](layouts/dashboard/README.md), [product grid/card strip](layouts/product-grid/README.md), or [chat](layouts/chat/README.md). Match the real loaded geometry at the current width, not the shape from the reel.
- Only a slow image? Keep the ready text and controls visible. Consider a lightweight [image blur-up](../image-loading/blur-up/README.md), not a whole-page skeleton.
- Already showing valid content? Keep it visible during refresh unless doing so would show the wrong scope or data. Don't use skeletons for a truly empty or failed state.
- Keep placeholder shapes out of the accessibility tree and tab order. For an updating section, use [aria-busy](https://www.w3.org/TR/wai-aria-1.2/#aria-busy) where appropriate and announce one useful status; put a live loading message outside a busy region if it needs to be announced before that region is ready.

## Motion and fallback

Static is the default and the reduced-motion fallback. **Pulse** means the opacity softly varies without a travelling light; see the [existing workout demo](demo.html). The clip's pulse blocks apply the same motion to thumbnail-and-text rows. If motion genuinely helps, choose pulse, [shimmer](motion/shimmer/README.md), or [wave sweep](motion/wave-sweep/README.md), not all three. Stop on success or error; never manufacture a wait, loop after an error, or use motion as the only status cue.

## Clip and component references

[All ten examples from the North Tech Group clip](reference-index/README.md) are mapped to their actual layout, motion, or image-loading pattern.

[shadcn/ui Skeleton](https://ui.shadcn.com/docs/components/base/skeleton) is the practical base. [Magic UI Shimmer Button](https://magicui.design/docs/components/shimmer-button) is a light-sweep reference, not a skeleton. [React Bits Animated Content](https://reactbits.dev/animations/animated-content) is an entrance effect for rendered content, not a placeholder; no verified free React Bits skeleton match was found in the catalog check.
