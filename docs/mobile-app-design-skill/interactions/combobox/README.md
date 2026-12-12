# Combobox

Use an editable combobox when typing should narrow or suggest values for a field, for example choosing a city from a long list. A basic search page or short native select may be simpler. Decide whether free text is allowed, and don't silently select the first suggestion. Support typing, arrow keys, Enter, Escape, and an empty-results state. Preserve the field's label, focus and selected value. For remote suggestions, handle stale replies and failed requests.

Use the [W3C combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) for behavior. [shadcn/ui Combobox](https://ui.shadcn.com/docs/components/combobox) is a component starting point. Magic UI and React Bits animated lists are presentation references, not keyboard or accessibility implementations.