# New member joins the avatar stack

**Source:** The Glide Studio, *Frame by Frame / 30*. The clip first shows five separate circles, then overlaps them while keeping their edges and initials readable. A highlighted sixth avatar enters from below, lands at the end of the row, and settles into the shared-document header. The numbers above the circles explain the count in the video; they aren't a UI requirement. The clip does not show real join or presence logic.

## Use it when
A small group summary is already visible and a confirmed addition matters now, such as a person being added to a shared workspace or joining a group call. Match the label to the data: access, invite pending, and active right now are different states. If nothing just changed, show the normal static group.

## Build it
1. Keep the existing avatars in a stable order. Use modest overlap and a contrasting edge so initials and silhouettes stay readable. The group should fit its header without shifting the title or actions when its count changes.
2. On confirmed addition, update the count immediately. If there's a visible slot, bring just the new avatar into the row with a short, small slide or fade. A brief outline is optional. No need to reenact the clip's zoom or intro.
3. At the display limit, update the true `+N` count rather than squeezing the circles. E.g., with four visible out of six, show `+2`. Batch reconnects or bursts into one update instead of replaying every join. For reduced motion, show the new state immediately.
4. Provide a clear text summary and a separate “View members” control if names matter. Don't announce each remote change by default or expose faces or names beyond the authorized audience.

**Check:** 0/1/many people, the display-limit boundary, long translated labels, initials without photos, narrow and zoomed screens, no title shift, and reduced motion. For a live group, also check reconnect and duplicate events. The final count must be correct with animation turned off.

**References:** [shadcn/ui Avatar Group and Count](https://ui.shadcn.com/docs/components/base/avatar) for the base component; [Magic UI Avatar Circles](https://magicui.design/docs/components/avatar-circles) for the overlapping look. Neither is the exact join effect. No matching free [React Bits](https://www.reactbits.dev/get-started/introduction) avatar-stack component was verified. [Back to overlapping avatar group](../README.md).
