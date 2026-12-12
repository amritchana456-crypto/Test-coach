# Mobile Drawer

## In the clip
A temporary navigation panel slides in over the current screen on a small layout.

## Instructions for the agent
Use a visible labeled menu button. Keep common client destinations directly visible in bottom navigation when possible. A modal overlay needs a visible close, background inertness and focus handling; link activation should close it and lead focus sensibly into the destination. On dismissal without navigation, return to the opener. It is not the [detail side drawer](../../../modals/placement/side-drawer/README.md).

## Checks
Open/close with touch and keyboard, navigate and use Back, resize with menu open, and ensure the final state has no overlay or scroll lock left behind.

**References:** [shadcn/ui Sheet](https://ui.shadcn.com/docs/components/base/sheet) and its [Sidebar](https://ui.shadcn.com/docs/components/base/sidebar) mobile behavior are implementation references.

[Back to the sidebar chooser](../../README.md).
