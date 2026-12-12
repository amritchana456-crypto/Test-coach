# Button inline padding

**Observed:** A Submit comparison adds more horizontal space around the same text (14px to 32px on each side in the mockup). This changes the button's breathing room, not its press animation, and neither number is a general recommendation.

**Agent:** Size padding by hierarchy, label length and available room. Use existing small/default/large button variants. Give a deliberate primary control extra breathing room where it fits; a full-width button can be clearer on phones. Small secondary actions still need usable hit areas; horizontal padding alone doesn't fix a short target. Separate the visual inset from target size and read [WCAG Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) for the applicable web rules and exceptions.

**Test:** use longer translations, larger font settings, a narrow viewport and adjacent actions; measure the entire clickable area and verify labels do not clip or push others offscreen. [shadcn/ui Button](https://ui.shadcn.com/docs/components/base/button) is the base. [Back to spacing](../README.md).
