# Refractive glass

**What the clip shows:** Ordinary frosted glass blurs the backdrop. This variation also shifts the pixels behind the surface so lines appear to bend, then adds a subtle inner highlight to make the edge look thicker. The clip uses SVG noise (`feTurbulence`) to drive a displacement map (`feDisplacementMap`), then combines the filter with blur/saturation on the backdrop. This is a stylized imitation, not a requirement for good frosted glass or a native Apple material.

## Inspect the target first

Only apply this to the app or screen the user asked the agent to work on. Inspect its actual background, existing card or toolbar, component styles, target browsers/devices and what has to stay readable. Compare against the app's existing solid surface before adding anything. A background with visible lines or image details can show bending; on a nearly flat color, the extra effect may achieve little. Don't add a noisy background just to justify it.

- **Use it selectively:** a small media control, floating toolbar, or decorative preview over imagery can make the effect visible.
- **Prefer the simple version:** a solid/tinted surface for dense content, critical instructions, errors, and settings; plain frosted blur if separation is useful but bending adds no value. Do not blanket a screen with filter layers. Do not use blur or refraction to conceal private data.

## Show the choice before changing the screen

For a meaningful change, compare the **current solid surface**, **plain frosted glass**, and **refractive glass** only if each is viable. Describe where the surface sits, what appears behind it as the user uses the screen, and what stays sharp. Recommend one for the actual app and wait for approval unless the decision is already delegated. If a static description doesn't make the difference clear, show one small, isolated side-by-side preview using sample data, not a project-wide redesign.

**Example:** For a media player over moving artwork, try one small blurred toolbar. Refractive glass is an optional third preview if bending the artwork helps the look and the target devices can render it smoothly. Keep timestamps, controls and focus indicators sharp in every version.

## Build and verify

- Layer an opaque or sufficiently tinted baseline, add ordinary blur only where supported and appropriate, and treat SVG backdrop displacement as optional. Apply distortion to the backdrop, not the content or entire control. Use a subtle inset highlight with design tokens instead of copying the clip's exact values.
- Test actual rendering on the target browsers, including iPhone Safari when it matters. [WebKit](https://bugs.webkit.org/show_bug.cgi?id=245510) and [Mozilla](https://bugzilla.mozilla.org/show_bug.cgi?id=1808785) track limitations of SVG displacement on backdrops. A browser accepting the CSS does not prove that it paints the effect. Do not make usability depend on it.
- Read text over bright, dark and busy content; check focus, forced colors, an opaque fallback, and small-phone scrolling. If an effect animates, provide a static alternative for reduced motion. If content becomes hard to read or scrolling noticeably slows, ship the simpler surface.
- [W3C Filter Effects](https://www.w3.org/TR/filter-effects-1/) defines the SVG primitives. [React Bits Glass Surface](https://reactbits.dev/components/glass-surface) is the closest component reference; verify its fallbacks. [shadcn/ui Card](https://ui.shadcn.com/docs/components/card) provides structure; [Magic UI Magic Card](https://magicui.design/docs/components/magic-card) is a lighting reference, not the same refraction.

## Layered lens variant

See [refraction, rim and reflection](refraction-rim-reflection/README.md) for a clip-inspired lens that keeps edge lighting and a moving glint separate from the actual backdrop displacement. Includes an original standalone HTML test.
