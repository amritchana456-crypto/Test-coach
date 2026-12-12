# Image blur-up

**Observed:** Clip example 06 starts with a soft low-detail version of the image. Blur-up is progressive image loading, not a geometric skeleton or a promise of measured progress.

**Agent:** Reserve the final aspect ratio and use a genuinely lightweight preview plus an appropriate responsive source. Replace only after the actual image is ready. Avoid downloading an extra preview that costs almost as much as the main image, a conspicuous animation, or keeping a blur forever after failure. Deliver a plain image/color placeholder if it is simpler. Private content previews must have the same access protections as the image: blur is not privacy. For example, use it for a public catalog thumbnail, not as a way to conceal restricted media.

**Test:** cached and slow cases; inspect placeholder size and layout shift; network error; real 1×/2× screen sizes; screen-reader alt only for the meaningful image; no-motion swap. [Next.js Image](https://nextjs.org/docs/app/api-reference/components/image) supports a blur placeholder where appropriate. No need for a Magic UI or React Bits animation widget.

Source: North Tech Group “10 skeleton loaders” clip.
