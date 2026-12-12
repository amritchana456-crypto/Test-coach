# Sidebars and navigation rails

Source: North Tech Group sidebar reel supplied by Amrit. The opening calls out a missing current state, no icons or motion, and a flat surface. A clear current page is useful; icons, animation and depth are optional, not quality requirements. The ten examples mix navigation models, optional modules, layout states and visual themes.

| Clip label | Family | What is visible |
| --- | --- | --- |
| [Floating Dock](navigation/floating-dock/README.md) | Navigation | A detached vertical pill holds a compact set of icon destinations. |
| [Icon Rail](navigation/icon-rail/README.md) | Navigation | An attached narrow sidebar holds icons with no labels displayed in the clip. |
| [Workspace Switch](navigation/workspace-switcher/README.md) | Navigation | The sidebar header can select a different workspace, separate from the page links. |
| [Folder Tree](navigation/folder-tree/README.md) | Navigation | Nested projects and folders use indentation and disclosure arrows. |
| [Gradient](styles/gradient/README.md) | Styling | A solid navigation layout gets a saturated gradient background. |
| [Collapsible](navigation/collapsible/README.md) | Navigation | The sidebar collapses to a rail and exposes a wider labeled layout in its expanded state. |
| [Glass](styles/glass/README.md) | Styling | A translucent sidebar is layered over a colorful backdrop. |
| [Two-Level](navigation/two-level/README.md) | Navigation | A narrow outer rail selects a major section while an adjacent panel lists that section's destinations. |
| [Dark Pro](styles/dark-pro/README.md) | Styling | A dark, neutral labeled sidebar groups links with search and an account area in the reference. |
| [Mobile Drawer](navigation/mobile-drawer/README.md) | Navigation | A temporary navigation panel slides in over the current screen on a small layout. |

## Rules for the agent

- Start from the user's destinations. Use a labeled navigation landmark, real links and `aria-current="page"` for the current page. Don't use `tablist` for routes or menu-widget semantics for ordinary links. Disclosures are separate buttons where appropriate. Current page does not mean keyboard focus; make both distinguishable without color alone.
- Keep a few stable, named primary destinations. Group secondary items only when useful. Preserve order and route state when collapsing, opening an off-canvas drawer, or resizing. Don't hide important actions behind hover.
- Keep the main content usable at each width. Check keyboard navigation, zoom, touch, long labels, deep links, Back, reduced motion and focus/scroll behavior. A drawer, collapsible rail and color theme can all vary independently.
- On a wide application dashboard, start with a labeled sidebar; make it collapsible only when content needs the space. On phones, keep the most frequent destinations directly visible when practical. Skip the workspace switcher in a single-workspace product.

## Catalog checks

[shadcn/ui Sidebar](https://ui.shadcn.com/docs/components/base/sidebar) and [Sidebar Blocks](https://ui.shadcn.com/blocks/sidebar) are implementation references for the shell. [Magic UI Dock](https://magicui.design/docs/components/dock), [File Tree](https://magicui.design/docs/components/file-tree), and [React Bits Dock](https://reactbits.dev/components/dock) are visual/structure references to evaluate separately; they do not supply your route, focus, authorization or mobile behavior. No components were installed.

See [Icon selection](../../foundations/icons/README.md) before choosing a glyph family or changing the weight of a selected item.
