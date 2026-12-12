# Overlapping avatar group

**Difference:** Small overlapping avatars summarize a group instead of showing everyone at full width.

**Apply:** Show a small subset and a truthful +N count for remaining people. Keep an accessible text summary and a separate View members button/link if identities matter; overlapping tiny faces are not independent controls. Avoid exposing client photos to people who aren't meant to see them. Skip if no member summary is useful.

**Test:** zero, one and many people; initials fallback; count accuracy; and zoom/layout when a larger label no longer fits. [Magic UI Avatar Circles](https://magicui.design/docs/components/avatar-circles) is a close visual reference; [shadcn/ui Avatar](https://ui.shadcn.com/docs/components/base/avatar) is the simpler base. [Back to overlap](../README.md).

**Variant:** [New member joins the avatar stack](new-member-animation/README.md). Use for a confirmed addition, not as a routine entrance effect.
