# Sliding number

**Observed:** The Animate UI reel shows digits sliding into place. Unlike a count-up from zero, a sliding number rolls digits to the next value. The effect isn't evidence that any data changed.

**Use when:** A discrete change in a noncritical total is useful to notice. Example: the displayed saved-item count rolls from 12 to 13 after the save succeeds. For prices at checkout, critical readings, required countdowns, or rapidly changing values, prefer steady text. Reserve layout space for sign, separators, units and an extra digit; use tabular digits where the font supports them.

**Build:** Update the underlying value and readable text immediately once the new value is known. Render only the rolling visual as decoration; don't expose intermediate digits to screen readers or announce every tick. Format the number for the locale before display. On first render show the real value, not an invented starting zero. If another value comes in during motion, replace or skip the old animation rather than queueing stale values. With reduced motion, show the value immediately with no roll.

**Test:** 9→10, 100→99, negatives, decimals, separators, fast consecutive updates and reduced motion. Check that nearby labels don't jump or overlap and that there is one complete, readable value independent of the animation.

**References:** [Animate UI Sliding Number](https://animate-ui.com/docs/primitives/texts/sliding-number) and [React Bits Counter](https://reactbits.dev/get-started/index) illustrate rolling digits. [Magic UI Number Ticker](https://magicui.design/docs/components/number-ticker) is related but counts toward a value rather than demonstrating the same digit roll. Keep plain text as the baseline. [Animate UI showcase notes](../../../references/component-showcases/animate-ui/README.md).
