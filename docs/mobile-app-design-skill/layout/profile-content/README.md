# Profile with content panels

**Observed:** The before/after profile gives the primary action stronger emphasis, adds labeled bottom destinations, clarifies the active tab and separates content rows using space rather than heavy boxes. The second profile image shows Status/Friends/Notices and an example friends row with exposed actions.

**Difference from [Grouped settings](../grouped-settings/README.md):** this is a profile with browsable content; settings should still have its own clear destination.

**Agent:** Give the profile header one main action appropriate to the app (e.g. Message coach if available). Use [tabs](../../interactions/tabs/README.md) for peer panels, normal links for separate destinations, and readable rows with an optional thumbnail. Avoid nested click targets: keep global navigation, profile-level actions and content-level actions distinct. If a row has swipe shortcuts, keep a visible menu as an alternative and follow [Swipe to Delete](../../interactions/drag-and-drop/actions/swipe-to-delete/README.md) for destructive behavior. Do not copy friend rankings, demographic fields or social features just because they are pictured.

**Test:** long names, labels at large text, correct selected panel, empty panel, focus, scroll and return, labeled global nav, readable actions without swipe. [shadcn/ui Tabs](https://ui.shadcn.com/docs/components/base/tabs) supplies the panel primitive; no Magic UI or React Bits visual effect is needed for the default profile.
