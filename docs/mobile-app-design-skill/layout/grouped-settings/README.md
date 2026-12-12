# Grouped settings

**Observed:** The before/after profile image turns one long settings list into labeled groups and separates the profile identity from the settings. It is not evidence that the pictured routes work or that its group names fit every app.

**Agent:** Put identity first, then group real destinations by what people want to change. For coaching: Account (profile and sign-in), Preferences (units and notifications), and Support (help). Put things people often come for where they can find them; don't create a one-item group simply to fit the mockup. Use a labeled link for navigation and a switch only for a setting that changes in place. Show a current value only if useful. Keep full row tap targets, readable group headings and a stable Profile destination. Do not copy the screenshot's identity, avatar, or email.

**Test:** ask someone to find units, notifications, and help; try long labels, large text, keyboard/focus, Back, and a narrow phone. Check that grouping reduces search rather than just adding cards.

**References:** [shadcn/ui Item](https://ui.shadcn.com/docs/components/base/item) is a row primitive. [React Bits Profile Card](https://reactbits.dev/components/profile-card) is profile-header visual inspiration, not settings navigation. Magic UI's card catalog is optional styling, not a settings implementation.

## Ten examples from the North Tech Group clip

These are task-specific examples, not ten mandatory pages. The reel shows the screens, not permission enforcement, saved settings, or working account actions.

| Clip label | When to use it |
| --- | --- |
| 01 Toggle Groups | Grouped on/off preferences. Give the switch a stable name, such as “Weekly summary”; use a link instead if it opens a new screen. |
| 02 Side Menu | For many categories, use [responsive navigation](../../interactions/sidebars/README.md): a category list that opens one screen at a time on phones, and a side-by-side layout when space allows. |
| 03 Theme Picker | [Appearance choices](theme-picker/README.md) with previews. |
| 04 Danger Zone | [Separate risky actions](danger-zone/README.md) from everyday controls. |
| 05 Alert Matrix | [Choose event types and channels](notification-preferences/README.md), not where a toast appears. |
| 06 API Keys | [Credential-management UI](account-security/api-keys/README.md) only for apps that actually provide integrations. |
| 07 Photo Upload | [Edit a profile photo](profile-photo/README.md) only if it serves the account task. |
| 08 Two Factor | [Account security state](account-security/two-factor/README.md), not a toggle that pretends to protect an account. |
| 09 Settings Search | [Find a setting by task or label](settings-search/README.md) when categories are no longer enough. |
| 10 Usage Limits | [Explain the actual quota and reset](usage-limits/README.md) before offering upgrades. |

Start with a short category list. Add search only when users struggle to locate settings; add extra screens when a preference needs explanation, preview, or confirmation. For each change, say whether it saves immediately or needs Save, retain the previous confirmed state if a save fails, and make the result visible close to the control.

**Catalog check:** [shadcn/ui Switch](https://ui.shadcn.com/docs/components/base/switch) and [Alert Dialog](https://ui.shadcn.com/docs/components/base/alert-dialog) can supply functional controls. [Magic UI Animated Theme Toggler](https://magicui.design/docs/components/animated-theme-toggler) is optional motion, not the appearance preference itself. [React Bits Pro Theming](https://pro.reactbits.dev/docs/app-ui/theming) is a Pro reference for applying themes, not a free settings screen. No external package needed to use these guidelines.

See [rocker switch styling](../../interactions/switches/rocker-toggle/README.md) only as an optional presentation of a standard binary setting.
