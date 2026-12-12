# Chat Skeleton

## In the clip
Placeholder bubbles occupy left and right sides of a thread while history is pending.

## Instructions for the agent
Use for first history load only; never show fake text, sender names, or unread counts. Keep previous messages when refreshing. Reserve the real composer area; enable it only if the real thread state permits sending. Use a quiet New messages or Loading older messages status for subsequent history rather than blanking the thread.

## Checks
Test empty conversations, loading older history, preserving scroll anchor, send availability, errors, keyboard inset, and reduced motion.

## Source and components
North Tech Group reel example 10. shadcn/ui Skeleton for bubble shapes; available message UI primitives do not create the async loading behavior.

[Back to the skeleton chooser](../../README.md).
