# Icons by platform

| Where | Recommended starting point | What not to confuse it with |
| --- | --- | --- |
| React web or PWA (including installation on iPhone/Android) | One app-wide icon family via named SVG component imports, e.g. [Lucide](https://lucide.dev/guide/react). Use the same icon names across app layouts. | A PWA installed on an iPhone does not become a native iOS app or automatically switch icon libraries. |
| Native Apple app | [SF Symbols](https://developer.apple.com/sf-symbols/) for native system-style controls. Check availability, allowed usage and OS fallback per symbol; follow Apple's terms and don't export these into other platforms or reuse restricted symbols as a logo. | UI symbols are separate from the branded app icon. |
| Android or Material-styled app | [Google Material Symbols](https://developers.google.com/fonts/docs/material_symbols) is an option if the app follows Material styling. Keep fill/weight/optical size consistent across related controls. | Native adaptive launcher artwork is separate from icons inside the app. |
| Home-screen install icon/favicon | Use original branded artwork, sized and exported for each surface. Configure appropriate [web app manifest icons](https://web.dev/learn/pwa/web-app-manifest/) and [maskable icons](https://web.dev/articles/maskable-icon) where supported, and preview actual cropping. | A 24px navigation glyph enlarged to home-screen size isn't an app mark by default. Don't reuse third-party brand symbols as your own. |

**Check:** test the same destinations on a phone and desktop, and the installed icon in the actual launcher where possible. Record platform, library and version plus the license for custom or mixed assets. Keep advanced native behavior separate from web styling.
