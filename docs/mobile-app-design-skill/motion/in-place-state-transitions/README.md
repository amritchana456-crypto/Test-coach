# In-place state transitions

Keep the result near the control that started the action. The button or panel can change its shape, label, or color so the user sees the same object in a new state, not an unexplained new element somewhere else.

## What the reference shows

The “Smoked Optical Glass II” reel shared by Amrit shows nine concept interactions. OTP Fusion, Liquid Rating, Split Confirm, Magnetic Save, and Live Download visually turn the original control into a result; Liquid Tabs keeps the labels in place while the selection highlight moves. Reaction Dock reveals choices near their trigger; Face ID Unlock and Dynamic Call illustrate visible state changes. These are visual concepts, not verified production behavior. No code, footage, or timings were copied from the reel.

This extends [screen transitions](../screen-transitions/README.md) to one control, and pairs with [success confirmation](../../feedback/success-confirmation/README.md). The dark glass, gradients, and particles are styling choices, not requirements. On dark screens, make labels and states readable without relying on glow or color alone.

## Use it when

- A person presses a control and needs to see what happened without looking elsewhere.
- Fitness example: in the same slot, show **Send check-in → Sending… → Check-in sent**. On failure, keep the draft and show **Couldn’t send** with a nearby Retry button. Keep sizing and position stable; compare a small shape change with a plain label-and-icon update.
- For tabs, update the visible and programmatic selection and content immediately. The highlight may move after that; don't make it responsible for navigation.

## Skip it when

- A simple icon or label is already clear, especially for repeated actions like logging every set.
- Replacing the result would hide a necessary edit, undo, or retry action. Don't shift tap targets while a person is reaching for them.
- For authentication, never infer success from entering a code or seeing an animation. Real verification must finish first. For biometrics, let the operating system handle the verification prompt; only reflect the returned result. For consequential actions, use explicit labels and a clearly available cancel path instead of relying on a liquid split effect.

## How to test

Check idle, pending, success, failure and retry. Tap twice and leave the screen mid-action. Check that the control does not trigger a duplicate action, the result stays accurate, and keyboard focus does not disappear. Make status text available to assistive technology. With reduced motion on, swap labels or icons without a morph. Do not hide pending/failure or delay a state change to finish the animation.

**Variant:** [Decorative button morph](decorative-button-morph/README.md) changes the shape around one control without changing the action or its result.

**Variant:** [Sliding number](sliding-number/README.md) shows a confirmed value change in place without moving the surrounding layout.
