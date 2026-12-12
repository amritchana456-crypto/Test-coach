# DECISIONS.md — Bhullar / Coach

Short log of product and design choices made in each phase.

## Phase 0 — Setup & Style Test Page
- **Date:** 2026-12-12
- **Started with Phase 0 first:** There was no base app yet, so we built Phase 0 before Phase 1 to follow the plan order.
- **Visual direction:** Light Mode first on `#F3F3F5` with soft static pastel radial background glows, crisp white `28px` rounded cards, matte-black pill buttons, mint-green `Done` chip, and one focal pastel glow hero card (`3-Month Transformation` — `$250`).
- **Coach photo framing:** Framed Love's portrait photo in a rounded `28px` card with a smooth bottom dark fade so white greeting text stays sharp.
- **Sample data "door":** Added `data/` with realistic New Zealand and international sample data (Sam Patel, Priya Nair, Arjun Gill) so we can connect Supabase later in Phase 6 without rewriting screens.
- **Screen size checks:** Added Playwright test across `375x667`, `390x844`, `768x1024`, and `1440x900` to catch sideways scroll and save screenshots in `tests/screenshots/`.
