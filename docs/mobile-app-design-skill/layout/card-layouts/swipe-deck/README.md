# Swipe card deck

The clip shows one front card with other cards layered behind. This is sequential browsing, unlike the [peek carousel](../peek-carousel/README.md), where people can see a neighboring item beside the current one. It is not the [card-stack screen transition](../../../motion/screen-transitions/card-stack/README.md).

Use for short sequences where one record deserves attention at a time. Show position and explicit Back/Next controls; expose actions on the current card and keep covered cards out of keyboard focus. Plain swipe should navigate, not silently approve or delete. For longer collections, provide an efficient way to see or jump to items instead of forcing swipes.

**Check:** first and last cards, canceled swipes, vertical scrolling, keyboard controls, and a reduced-motion version with no layered movement. [React Bits Stack](https://reactbits.dev/components/stack) is a visual reference only.

[Back to the card-layout chooser](../README.md).
