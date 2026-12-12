# SVG logos and icons

**Use real vector artwork for simple logos and UI icons. Use inline SVG when a one-color mark needs to follow the app's theme.** This is an asset-format choice, not a reason to change an existing icon family.

## What the clip shows

The clip compares a PNG with an SVG of the same mark, zooms in on the edges, and uses a path to show how the vector shape is drawn. It then uses `fill="currentColor"` to switch the mark between light and dark cards. Its 104-byte SVG and 3.2 KB PNG are one example, not a size guarantee. SVG **is** an image format; it can describe shapes with coordinates instead of storing a grid of pixels. Putting a PNG inside an SVG file does not turn it into a vector.

## Choose by job

| Job | Good starting point |
| --- | --- |
| Simple logo with approved fixed brand colors | Serve a real SVG as an image. Set dimensions to keep space stable. Use approved light/dark files if the mark needs different artwork on each background. |
| One-color UI glyph or logo that follows a theme | Use trusted inline SVG or an existing icon component. Use `fill="currentColor"` for solid paths or `stroke="currentColor"` for outlined paths. Set `color` on the component or its parent. A page's `color` does not flow into the contents of a separate SVG loaded through `<img>`. |
| Photo or textured artwork | Keep an appropriate raster format such as WebP, AVIF or JPEG for photos, or PNG where needed. Choose resolution and quality for the actual display. |
| Installed app icon, favicon, or store artwork | Keep a vector master when appropriate, then use the formats and assets required by the target platform. An in-app SVG is not a substitute for checking [platform-specific assets](../platforms/README.md). |

## Agent instructions

1. Inspect the existing asset and theme tokens. Reuse an approved vector source where possible. If only a raster logo exists, ask for the master or approval to redraw; don't auto-trace and silently change the brand.
2. Keep the SVG's `viewBox` and aspect ratio. Give the rendered mark a predictable size. Apply `currentColor` only to parts meant to inherit it; don't flatten a multicolor brand mark.
3. Use trusted or reviewed local vectors. Do not inject arbitrary SVG markup from uploads or third-party URLs. Use original artwork or verify reuse rights before copying.
4. If nearby text names the mark, hide the decorative SVG from assistive technology. If a standalone logo is a link to Home, name the link, e.g. “Acme home,” not “logo.” For a standalone informative image, provide meaningful alt text or an accessible name.
5. Check at real small and large sizes, on light and dark backgrounds, and at zoom. Confirm the mark stays readable without shifting layout. If file weight matters, measure the assets you would actually ship, including repeated inline markup.

**Original HTML example** (the parent sets `color` with its existing theme token):
```html
<a href="/" class="brand">
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2 22 12 12 22 2 12Z" fill="currentColor" />
  </svg>
  <span>Acme</span>
</a>
```

**Reference check:** [W3C SVG paint](https://www.w3.org/TR/SVG2/painting.html#ColorProperty) explains inherited paint and [W3C SVG coordinates](https://www.w3.org/TR/SVG2/coords.html#ViewBoxAttribute) explains the viewBox. [shadcn/ui theming](https://ui.shadcn.com/docs/theming) is useful for color tokens. [Magic UI Icon Cloud](https://magicui.design/docs/components/icon-cloud) and [React Bits Logo Loop](https://reactbits.dev/animations/logo-loop) are showcase effects, not needed to render or theme a static mark.
