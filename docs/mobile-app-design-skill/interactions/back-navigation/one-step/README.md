# Back goes one step

At a nested screen, use the app router or native navigation stack to return to the preceding screen. Don't replace normal list-to-detail navigation with an exit or a jump home. Dismiss an active temporary surface first where expected. If a link opens a detail directly, distinguish chronological Back from an in-app parent link such as “All trips”; do not invent browser history. Let the platform handle Back at the root and don't trap people in the app. Use a visible Back control alongside supported gestures. Check that a canceled gesture leaves both screen and state unchanged.

[Android back stack](https://developer.android.com/guide/navigation/backstack) and [predictive Back](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture).

[Back to Back navigation](../README.md).
