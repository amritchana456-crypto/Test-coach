# Mobile pagination and position indicators

The “Mobile Pagination” clip (Design Notes | UI) shows eight patterns. Dots, the active pill, and a counter explain position; thumbnails and page numbers let people jump; Load more and infinite scrolling fetch another batch; story segments show playback time. Some controls do more than one job. Do not copy all eight into one screen.

| Pattern | Where it fits |
| --- | --- |
| [Dots](dots/README.md) | Short onboarding or small carousels |
| [Active pill](active-pill/README.md) | The same short carousel, with a clearer current marker |
| [Counter with arrows](counter/README.md) | Photo viewers or attachment previews |
| [Timed story segments](stories/README.md) | Optional story reels or short media tours |
| [Load more](load-more/README.md) | Search results, catalogs, or activity histories |
| [Infinite scroll](infinite-scroll/README.md) | Discovery feeds where people expect to keep browsing |
| [Page numbers](page-numbers/README.md) | Long directories or search results with stable page links |
| [Thumbnails](thumbnails/README.md) | Galleries, product images, or document previews |

**Pick by intent:** If users want a direct jump, show page numbers or recognizable previews. If they only need position within a few slides, start with dots or a compact counter. If they want more results without leaving the list, default to Load more. Reserve infinite scroll for browsing and timed segments for optional stories.

**References:** [shadcn/ui Pagination](https://ui.shadcn.com/docs/components/pagination) is a starting point for numbered navigation; [shadcn/ui Carousel](https://ui.shadcn.com/docs/components/carousel) and [React Bits Carousel](https://reactbits.dev/components/carousel) are carousel references, not a complete solution for all eight patterns. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) is an animation reference only, not a paginator or fetch controller. See the [W3C carousel pattern](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) and [feed pattern](https://www.w3.org/WAI/ARIA/apg/patterns/feed/) for keyboard and assistive-technology guidance. The clip shows designs; it does not verify how requests, focus, or screen readers behave.
