# Card Stack

## In the clip
The former view looks recessed behind a new card, suggesting depth like layered sheets.

## Apply it
Keep one real foreground surface. De-emphasize the background visually; if the foreground is modal, apply actual dialog semantics. Do not copy iOS by eye or nest multiple trapped dialogs. [Stack](https://reactbits.dev/components/stack) is a visual layering reference, not navigation or modality.

## How the motion works
Render one foreground sheet. A slight scale and offset on the underlying visual makes it look recessed while the new sheet enters. Keep background controls inactive when modal, including during close, and restore them when the sheet has actually closed. A layered depth cue is not a swipe deck or a reason to create a second active dialog.

## Check
Check a direct close and focus restore, scroll/keyboard, no hidden hit targets, and a flat reduced-motion version. Compare against a simple sheet.

[Back to the screen-transition guide](../README.md).
