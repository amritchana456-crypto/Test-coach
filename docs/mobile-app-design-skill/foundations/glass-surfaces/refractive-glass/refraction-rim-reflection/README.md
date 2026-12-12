# Refraction, rim and reflection

The uploaded “god level UI ux” reference (1000085533.mp4, UGOKI end card) shows one glass treatment with **three layers**, not three UI components. Narration and captions agree. Approximate scene starts:

1. **0:13 — Refraction.** The headphone detail viewed through the lens looks enlarged at the center and bends near the edge. An earlier white translucent rectangle and blur are the comparison, not the final treatment.
2. **0:21 — Rim.** A thin light edge makes the glass boundary visible. It is not a heavy outline or a focus indicator.
3. **0:25 — Reflection.** A local bright glint shifts across the surface. The rim still defines the outline when the glint moves.
4. **0:37 — Combined device view.** The artwork sits behind a device/battery pill, a Noise Cancelling/Transparency switcher and a volume slider. Those are ordinary controls; the glass changes their surface, not their job.

Around 0:36–0:37 the clip briefly shows pieces of shader math for offset, rim, and reflection, not the full program, its variables or source/license. Do not treat the fragments as runnable source or evidence of Apple's implementation. The clip gives no reliable production timing or device-performance figures.

## Test the layers

Open [demo.html](demo.html) locally. Click Blur, then 1 Refraction, 2 Rim and 3 Reflection. Look at the headphone seams and lettering: blur softens them; actual displacement changes where they appear. With Reflection active, use **Move the glint**. Controls shows a simulated device status, mode selector and volume slider. The artwork is an original drawing, and the HTML uses canvas pixel sampling of this known image, not the creator's shader or arbitrary live backdrop capture. The slider drives the highlight for comparison rather than recreating the edited clip's automatic motion. No device or audio changes.

Checked in Chromium at 320 and 390 CSS pixels: actual canvas output changes between layers and when the glint moves, the mode buttons respond to touch, the glint slider responds to keyboard, and forced-colors keeps the controls without the lens. This is not a Safari/native-device, contrast-conformance, or motion-performance audit.

## Apply it selectively

Compare solid, plain frosted and refractive options over the actual artwork before making a meaningful app change. Start with one small floating media control on detailed artwork; over flat backgrounds, on dense content, or for important notices, prefer a quiet tinted surface. Keep controls, text and focus outside the optical layer. Avoid perpetual glints; if movement is used, make the static version sufficient. Verify bright, dark and busy backgrounds and scroll performance on target phones; ship the simpler surface if the effect doesn't hold up.

[shadcn/ui Slider](https://ui.shadcn.com/docs/components/slider) is a control reference, [Magic UI Border Beam](https://magicui.design/docs/components/border-beam) is an edge accent rather than a lens, and [React Bits Glass Surface](https://reactbits.dev/components/glass-surface) is a related surface to evaluate with [the compatibility cautions in the base guide](../README.md). No external component is included.
