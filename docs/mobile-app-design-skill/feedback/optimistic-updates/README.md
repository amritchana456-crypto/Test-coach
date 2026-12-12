# Optimistic updates

Reflect the user's intent immediately for low-risk actions the app can reverse, such as liking an item. Reconcile with the server; if the request fails, roll back to the last confirmed state and show a useful recovery message. Handle repeated taps and out-of-order replies so an older response can't override the latest intent. Optimistic state is not a verified success announcement.

For payments, permanent deletes, and other consequential outcomes, show a pending state and wait for confirmation instead. Test slow success, failure, offline behavior and rapid reversals.