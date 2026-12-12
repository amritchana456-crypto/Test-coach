# Design laws: 20 review lenses

The clip “20 Design Laws to Give Claude” contains these twenty labels. The guidance is agent-agnostic. These are review lenses, not rules to apply on every screen or blanket claims about how people behave.

| Term from the clip | Guide |
| --- | --- |
| 1. Aesthetic-usability effect | [Visual clarity and grouping](visual-clarity/README.md) |
| 2. Law of proximity | [Visual clarity and grouping](visual-clarity/README.md) |
| 3. Von Restorff effect | [Visual clarity and grouping](visual-clarity/README.md) |
| 4. Zeigarnik effect | [Progress, resuming, and endings](progress-and-completion/README.md) |
| 5. Tesler’s law | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 6. Law of Prägnanz | [Visual clarity and grouping](visual-clarity/README.md) |
| 7. Serial position effect | [Visual clarity and grouping](visual-clarity/README.md) |
| 8. Progressive disclosure | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 9. Law of common region | [Visual clarity and grouping](visual-clarity/README.md) |
| 10. Goal-gradient effect | [Progress, resuming, and endings](progress-and-completion/README.md) |
| 11. Law of similarity | [Visual clarity and grouping](visual-clarity/README.md) |
| 12. Recognition over recall | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 13. Pareto principle | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 14. Occam’s razor | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 15. Parkinson’s law | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 16. Uniform connectedness | [Visual clarity and grouping](visual-clarity/README.md) |
| 17. Paradox of the active user | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 18. Cognitive load | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 19. Default effect | [Reduce effort and clarify decisions](simplifying-decisions/README.md) |
| 20. Peak-end rule | [Progress, resuming, and endings](progress-and-completion/README.md) |

**Agent workflow:** Inspect the user-authorized screen and identify one observable issue first. Pick the one or two lenses that explain it. Say what the person would see before and after the change, recommend the smallest useful option, then follow [show, recommend, then ask](../../SKILL.md#show-recommend-then-ask) before making a meaningful choice. Test the same task again. Track whether people can find, finish, or recover from it; don't say a named law proves the change worked.

**Example:** If a checkout screen makes delivery and billing fields look like one long list, compare more spacing between the groups with two labeled surfaces. Start with spacing. Only use surfaces if the groups still look mixed. Ask before changing the visual structure.

**Component references:** [shadcn/ui Collapsible](https://ui.shadcn.com/docs/components/collapsible) can implement an optional section. [Magic UI Animated List](https://magicui.design/docs/components/animated-list) and [React Bits Animated List](https://reactbits.dev/components/animated-list) show list motion, not proof of improved grouping or comprehension.

## Five rules in practice

Source: supplied @bendoescareer clip, 1000085498.mp4; narration checked against examples. The advertised external skill was not opened or installed.

| Clip idea | Use the skill like this |
| --- | --- |
| Chunking | [Group long identifiers](../../forms/number-chunking/README.md) without changing the underlying value. |
| Inline validation | [Guide while typing where useful](../../feedback/ui-states/form-validation/README.md); don't mark unfinished input wrong. |
| Progressive disclosure | [Keep common export settings visible](../../interactions/progressive-disclosure/README.md); move rarely used choices into Advanced. |
| Recognition over recall | Keep valuable shortcuts beside their visible commands; [shadcn/ui Kbd](https://ui.shadcn.com/docs/components/base/kbd) is a display reference. On touch, keep a labeled action available. See [recognition over recall](simplifying-decisions/README.md#recognition-over-recall). |
| Change blindness | [Make the result visible near the action](../../feedback/noticing-state-changes/README.md); motion is optional. |

Magic UI [Number Ticker](https://magicui.design/docs/components/number-ticker) and React Bits [Counter catalog reference](https://reactbits.dev/get-started/index) illustrate number animation, not automatic grouping, validation or accessible state reporting.
