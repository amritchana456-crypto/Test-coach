# Ask before losing unsaved work

Only interrupt Back when leaving would discard meaningful changes that aren't safely saved. Say what would be lost and offer clear actions such as “Keep editing” and “Discard changes.” Offer “Save draft” if supported. If safe draft saving works, prefer it to a repeated prompt. After a successful save, Back should be normal again. Don't promise to catch app termination or every mobile browser exit; [beforeunload](https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event) is not reliable for saving. Check failed saves and leaving immediately after edits.

[Back to Back navigation](../README.md).
