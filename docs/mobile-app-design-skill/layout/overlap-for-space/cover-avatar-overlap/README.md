# Avatar across the cover edge

**Difference:** One avatar straddles the cover/body boundary; it is not a stack of members and does not need hover or motion.

**Apply:** Reserve a cover aspect ratio, place the avatar over its lower edge, and reserve enough vertical space above the name. Use a stable background/outline so the avatar reads over an image. Fall back to an inset or normal flow header when the cover is hidden or the text wraps badly. Fitness example: the coach's profile header; don't copy the reference's center placement if the app's header reads better left aligned.

**Test:** missing/slow cover, missing avatar, two-line name, font enlargement, narrow widths, and no clipped focus. [shadcn/ui Avatar](https://ui.shadcn.com/docs/components/base/avatar) is the avatar base; the cover overlap is layout CSS. [Back to overlap](../README.md).
