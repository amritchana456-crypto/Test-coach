# User flow map

**Observed:** The User Flow image uses boxes, decision diamonds and arrows to map alternative paths. Actual app behavior and security rules cannot be inferred from its arrows.

**Agent:** Map one goal at a time: entry → action → decision → success or recovery → where the person goes next. Name each branch and distinguish things the person chooses from system outcomes. Include Back, cancel, expiry, retry and safe re-entry when relevant; record assumptions without inventing features. Map only role-appropriate routes and keep the [screen inventory](../screen-inventory/README.md) aligned.

**Fitness example:** Open Today → Start Workout → if a session is already in progress, offer Resume → log set → pending → Saved or Retry. On a failed save, preserve the entry. This is a review/planning artifact, not permission to change product logic. Check that happy path, failure, and returning later all finish somewhere useful.
