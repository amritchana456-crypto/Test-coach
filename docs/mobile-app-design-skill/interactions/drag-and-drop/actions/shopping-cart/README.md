# Shopping Cart

## In the clip
A product is dropped onto the bag and the badge increases. The result is adding to a cart, not moving the product out of the catalog or buying it.

## When to use it
Use only as an optional shortcut when a cart exists. A fitness-app analogy is Add exercise to workout draft; don't introduce a cart for coaching just to show a gesture.

## Instructions for the agent
Keep Add to cart as the primary accessible action and route it and a valid drop through the same operation. Resolve the product variant and quantity before adding. On success leave the product in place, update the cart from confirmed state, and announce the addition once. On error preserve the prior count and show retry or the actionable reason. Never turn a drop into checkout or payment.

## Acceptance checks
Test repeated adds, intentional quantity changes, unavailable variants, off-target drop, slow requests, and a rejected add. Confirm the tap route works on small screens where the bag is out of reach.

## Component references
[shadcn/ui Sonner](https://ui.shadcn.com/docs/components/aria/sonner) for optional feedback plus a Button/Badge for the primary action and count. Magic UI and React Bits docks are target styling references only, not a cart.

[Back to drag, drop, and swipe](../../README.md) for shared accessibility, touch, and state checks.
