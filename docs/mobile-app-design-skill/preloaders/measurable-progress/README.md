# Measurable progress

**Use when:** the app can measure real progress and people benefit from knowing how far it has gone. Example: while downloading an offline workout, use the number of bytes received and the known total to show a percent, then show **Available offline** after the file is confirmed saved. Keep status by the original action and make cancel or retry easy when supported.

**Skip when:** the total is unknown or the operation is instant. Show a [spinner and readable pending text](../spinners/README.md) for unknown waits; don't invent a percentage. At 100% transferred, show **Saving…** if local saving is still underway. Don't claim success or make the ring run artificially slowly.

**Check:** simulate slow and fast progress, interrupted transfer, storage failure after 100%, retry, and reduced motion. Provide a textual or accessible progress value and don't announce every tick. Use a static percent or bar if a moving ring isn't useful. The user must be able to tell working, failed, and finished apart without color or animation.

**Source:** Live Download in the “Smoked Optical Glass II” reel shared by Amrit shows a percent ring replacing a download control, then a saved badge (~22–27s). The accuracy and completion rules above are recommendations for real apps, not claims about the concept.

**Variant:** [Button Progress Morph](button-progress-morph/README.md) shows a bar in the same slot instead of a separate or circular indicator.

**Variant:** [Liquid-fill download](liquid-fill-download/README.md) fills a circular control and shows separate success and retryable failure outcomes.

**Variant:** [Staged upload progress](staged-upload/README.md) handles brief waits, measurable transfers, and a final stage without a reliable percentage.
