# Elastic

## In the clip
The Like control changes shape briefly and springs back.

## Instructions for the agent
Use a tiny spring or squash/stretch on the icon or inner surface. Keep the tap area fixed. If it is a toggle, update selected state truthfully and expose it programmatically. Do not equate moving with selected; retain icon/text state and reconcile a failed save.

## Checks
Test rapid on/off, canceled press, failure and reduced motion. The icon should settle in the actual final state without a queue of bounces.

## Component reference
[Motion spring transitions](https://motion.dev/docs/react-transitions) can handle the rebound. A plain CSS color change is the fallback.

[See the complete button interaction reference](../../button-interactions/README.md).
