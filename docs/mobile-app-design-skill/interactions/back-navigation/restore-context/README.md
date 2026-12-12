# Keep the user's place

On Back from a detail, restore the selected tab, filters and list position if they still apply. Use a stable item ID as an anchor when rows can change; if the item is gone, return to a sensible nearby position without a jump to unrelated content. On a routine background/resume, keep the current screen unless access or data validity changed. For reopening after termination, restore only supported, authorized, non-sensitive state. Tie state to the active account and clear it where appropriate; don't restore protected screens to a signed-out user. Check a list that changed while away and restore focus to the originating control when it is still present.

[Back to Back navigation](../README.md).
