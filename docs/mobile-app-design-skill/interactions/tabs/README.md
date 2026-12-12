# Tabs and segmented choices

**Use when:** peers are different panels of the same view. The profile stills show Articles/Activity/About and Status/Friends/Notices with a visible selected label. These are visual references; inspect real semantics before calling an implementation tabs.

**Agent:** Use an existing tabs primitive for a tablist and its associated panels, one selected tab, a visible focus ring separate from selection, and clear keyboard behavior. Follow the [WAI-ARIA Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/): arrow keys navigate tabs; choose automatic activation only if associated content is available without noticeable latency, otherwise activate with Enter/Space. Test horizontal scrolling so focus never disappears off the strip. Use normal links and current page semantics for bottom destinations; use a labeled filter/radio choice for a range such as D/W/M when it changes the same dataset rather than exposing separate panels. A workflow Stepper and an action Button aren't tabs.

**Motion variant:** the earlier Liquid Tabs clip shows a moving highlight, not delayed selection. Keep the actual tab label and hit area still; change the real selected state first and turn movement off with reduced motion.

**Test:** pointer and keyboard switching, selected/visible panel agreement, long labels, narrow width, reduced motion, load or error states, and route Back if navigation rather than tabs was the correct choice. [shadcn/ui Tabs](https://ui.shadcn.com/docs/components/base/tabs) is the behaviors-first match. Magic UI and React Bits decorative indicators are optional; don't place a visual Stepper in charge of tab semantics.

See [remembered bottom destinations](remembered-bottom-destinations/README.md) for per-destination scroll, the active-tab shortcut, and a moving route marker.

See [Machined hardware UI](../../references/component-showcases/machined-hardware/README.md) for pressed segments and eight other hardware-inspired examples.
