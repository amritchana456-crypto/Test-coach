# Icon selection and consistency

The designmotionhq reel compares **five icon libraries** on the same sample sidebar, then gives a sixth item about consistency. That last item is guidance, not a sixth library. It is an edited visual comparison, not a source for asset counts, timing, or install requirements.

| Library | Why open it |
| --- | --- |
| [Lucide](libraries/lucide/README.md) | Consistent everyday outline icons for product UI. |
| [Phosphor](libraries/phosphor/README.md) | Matched weight/fill/duotone options in one family. |
| [Heroicons](libraries/heroicons/README.md) | Outline and solid icons designed for specific sizes. |
| [Tabler Icons](libraries/tabler/README.md) | Broader search when the domain needs specialized symbols. |
| [Iconoir](libraries/iconoir/README.md) | Restrained line identity and larger empty-state symbols. |

## Where to use them

- **Primary navigation:** icon plus short visible label, consistent size/stroke/spacing. Use route links, show the current page in more than color, and don't introduce a different family for one selected icon. See [Sidebar guidance](../../interactions/sidebars/README.md).
- **Actions:** prefer familiar icons. A close or more button needs a useful accessible name such as “Close workout details” or “More options.” When text already names the action, mark the SVG decorative; don't announce it twice. See [W3C Functional Images](https://www.w3.org/WAI/tutorials/images/functional/).
- **Feedback:** use a status icon with text (“Check-in sent,” not an unlabeled green tick); see [Status badges](../../feedback/status-badges/README.md). Never use a symbol, fill or color as the only indication.
- **Empty states and illustration:** a larger matching glyph can support a short explanation, not replace it. A bespoke brand mark is a deliberate exception and belongs outside the navigation set.
- **Platform:** pick the [platform-specific starting point](platforms/README.md). The icon inside the app, the logo, favicon and installed home-screen icon are different jobs.

## Asset format

See [SVG logos and icons](svg-assets/README.md) to choose between inline vectors, fixed-color image files, and raster assets.

## Instructions for the agent

1. Inspect the existing dependencies and icon usage before making changes. Keep an existing consistent family unless there is a specific missing requirement. Use a short role-to-icon map so an action's symbol doesn't drift between pages.
2. Start with a consistent box and optical stroke for each size/context. Treat the reel's stroke values as examples. Test at actual on-screen size rather than changing thickness across a whole product to match a reel. The **button hit area** is larger than its icon; use the [touch checklist](../mobile-touch-checklist/README.md).
3. For React, import only the icons used; do not bring in an entire catalog for a small UI. With a visible label, an example is `<Button><Dumbbell aria-hidden="true" />Start Workout</Button>`. For an icon-only menu, name the button `aria-label="More workout options"`, hide the decorative icon from assistive tech, and keep the standard focus ring.
4. Check keyboard focus, touch, dark/light, RTL direction where relevant, legibility next to the real labels, and whether actions make sense with color off. Verify the applicable license and keep notices. For a missing glyph, use a well-matched custom/fallback icon only after checking labeled alternatives; log the exception.

**Example:** if a new React app doesn't have a settled family, use one coherent set such as Lucide for Home, Search, Messages and Profile. Match each symbol with a label or accessible name and show the current destination with a stable highlight. Use custom artwork separately for an installed app icon.

**Catalog check:** [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) is a control base with icon layouts; [Magic UI Dock](https://magicui.design/docs/components/dock) and [React Bits Dock](https://reactbits.dev/components/dock) show icon presentation, not general-purpose icon families. None was installed and no third-party icon files were copied here.
