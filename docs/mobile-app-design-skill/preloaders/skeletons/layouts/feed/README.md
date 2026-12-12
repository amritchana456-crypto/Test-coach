# Feed Skeleton

## In the clip
A vertical stack of content posts reserves author lines and larger media areas.

## Instructions for the agent
For initially loading a known feed, match the real post heights/aspect ratios roughly. For fetching more, keep existing posts and add a small placeholder or labeled loading footer at the end. Use a short viewport-appropriate sample, not a fake count or infinite placeholder feed.

## Checks
Test empty and retry, scrolling during fetch, pagination failure, and slow images after text is ready. Don't reset feed scroll or briefly replace existing content when refreshing.

## Source and components
North Tech Group reel example 04; shadcn/ui Skeleton is the base. Magic UI/React Bits card animation examples are not feed loading state.

[Back to the skeleton chooser](../../README.md).
