# Aspect ratio

**Use when:** a media slot should keep predictable proportions as its width changes, including while the actual asset loads.

```css
.media-slot {
  aspect-ratio: 16 / 9;
  inline-size: 100%;
}
.media-slot img {
  display: block;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
}
```

Set the ratio on a media-sized wrapper, not on a general text card. `object-fit: cover` fills by cropping; `contain` is safer if losing edges would hide useful information. Use known intrinsic dimensions where available. A consistent media ratio is a layout decision; a [blur-up preview](../../../preloaders/image-loading/blur-up/README.md) is a separate loading treatment.

**Check:** slow and failed loads, tall and wide media, crop focal points and whether captions can wrap outside the frame. [MDN aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio) and [shadcn/ui Aspect Ratio](https://ui.shadcn.com/docs/components/base/aspect-ratio).
