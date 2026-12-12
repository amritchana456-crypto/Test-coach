# BRAND_GUIDE.md — Bhullar / Coach

This guide keeps every screen, card, word, and animation of **Bhullar / Coach** looking like one unified, high-end product. Never drift into generic AI templates.

---

## 1. Visual Direction

**Aesthetic:** Bright, airy, luxury Apple-style cleanliness with **soft pastel radial glows**, crisp rounded white cards, bold matte-black primary actions, and subtle frosted glass on floating controls.

- **Visual References:** Always cross-check `design/references/01-profile-card.jpg` through `10-dashboard-area-chart.jpg`.
- **Theme Priority:** **Light Mode first** (100% polished). Dark Mode will be added later using the same token structure.

---

## 2. Color System (Light Mode)

### Base Neutrals
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#F3F3F5` | Main page canvas |
| `--surface` | `#FFFFFF` | Standard cards, inputs, sheets |
| `--surface-2` | `#F7F7F8` | Subtle inset containers, inactive pills |
| `--border` | `rgba(12, 12, 12, 0.06)` | Hairline 1px card edges |
| `--text` | `#0C0C0C` | Headings, primary numbers, active labels |
| `--text-muted` | `#5F656B` | Secondary text, subtitles, dates (4.5:1+ contrast on white) |
| `--icon-muted` | `#7C8288` | Inactive icons and disabled states only (never small body text) |

### Signature Pastel Glow Palette
| Token | Hex | Meaning in App |
|---|---|---|
| `--g-peach` | `#FFAE87` | Energy: Today's workout, streaks, active plans |
| `--g-yellow` | `#FFD768` | Warm highlight paired with peach/pink glows |
| `--g-pink` | `#FF6FAE` | Coaching: Meals, check-ins, messages from Love, Most Popular plan |
| `--g-blue` | `#5CB6FF` | Calm & Data: Progress charts, strength graphs, bookings |
| `--g-sky` | `#BDE8F5` | Soft surface tint (like `01-profile-card.jpg`) |

### Status Colors (Separate from Brand Glows)
| Token | Hex | Use |
|---|---|---|
| `--success` | `#2FBF8A` | Mint "Done" chips (`05-done-chip-and-floating-bar.jpg`), completed sets, positive PR trend |
| `--warning` | `#F5A524` | Upcoming check-in reminders, "Needs Attention" badges |
| `--danger` | `#E5484D` | Errors, late check-ins, destructive delete buttons |

### Strict Gradient Rules
1. **One hero glow per screen:** Only ONE focal card per screen gets the rich pastel corner/edge glow (like `06-pricing-cards-ab.jpg` Card B or `10-dashboard-area-chart.jpg`). All other cards stay clean white so the hero stands out.
2. **Dark text on pastels:** Text placed over pastel glows is always `#0C0C0C` (never white), verified for contrast.
3. **Subtle page mesh:** Background uses 3 soft, static CSS radial blobs at low opacity (`25–35%`) over `#F3F3F5`. Never animate heavy blur filters during scrolling.

---

## 3. Blending Love's Dark Gym Photos Into Light Mode

Love's photos (`design/love-photos/`) are dark, moody, and lit with warm amber light:
- `love-mobile-portrait.jpg` — Client phone Welcome, Preloader, and Today cover card.
- `love-desktop-wide.jpg` — Desktop Welcome and Login split-panel hero.
- `love-square-flex.jpg` — Trainer profile avatar and About Coach card.

**How to style them cleanly:**
- Frame Love's photo inside a **rounded cover card (`28px–32px` radius)** with a subtle dark scrim gradient at the bottom (`transparent → rgba(12,12,12,0.78)`) so white greeting text (*"Welcome back, Sam."*) is razor-sharp.
- On the **Client Today screen**, the cover card starts tall and smoothly shrinks into a compact header pill as the client scrolls down.
- On **Love's Trainer Dashboard**, keep work tables and plan builders on clean white surfaces—use only a small circular avatar of Love at the top right so his eyes never tire while working.

---

## 4. Shapes, Surfaces & Glass

- **Border Radius:** Cards `28px`, bottom sheets `32px` top corners, buttons & chips `9999px` (full pill).
- **Spacing Grid:** Strict `4px` / `8px` spacing scale. Prefer generous whitespace over extra divider lines.
- **Frosted Glass (`backdrop-filter: blur(18px)`):** Use ONLY on:
  - Floating bottom navigation bar (`05-done-chip-and-floating-bar.jpg`)
  - Bottom sheets & modals
  - Sticky headers
  - Always include a solid translucent fallback for older browsers.
- **Standard Cards:** Soft solid `#FFFFFF`, 1px light inner highlight border, soft diffused shadow (`0 8px 30px rgba(12,12,12,0.04)`).

---

## 5. Typography

- **Font Family:** `Inter` (variable) — weights `400 Regular`, `500 Medium`, `600 Semibold`, `700 Bold`.
- **Hierarchy:** Clean, spacious, light-feeling.
  - Screen titles: `24px–28px`, Semibold, tight tracking (`-0.02em`).
  - Big stat numbers: `28px–36px`, Semibold, tabular numerals, dimmed decimals (e.g., `84` in `#0C0C0C` + `.5 kg` in `#7C8288`, matching `07-stat-card-glow.jpg`).
  - Body text: `15px–16px`, Regular, comfortable line height (`1.5`).
  - Labels & chips: `12px–13px`, Medium.
- **No AI Slop:** No tiny ALL-CAPS eyebrow labels above every card, no decorative gradient dots, no emoji used as UI icons.

---

## 6. Motion & Interaction Feel

- **Speed:** Fast `150ms` (presses/toggles), Base `250ms` (cards/tabs), Slow `380ms` (sheets/celebrations).
- **Button Press:** Scale subtly to `0.97` on tap so controls feel solid on touchscreens.
- **Sheets:** Slide up with a soft spring and support rubber-band pull-down to dismiss.
- **"Load the Bar" (Workout Sets):** Minimal matte-dark barbell at top of the active exercise card. Each completed set (swipe up OR tap mint **Done**) smoothly glides a clean plate onto the bar with an optional soft click. Calm feedback per set; save the big celebration for finishing the full workout.
- **Reduced Motion:** Respect `prefers-reduced-motion` by swapping movement for clean fades.

---

## 7. Voice & Copy Guide (Love's Tone)

**Rule:** Strong, short, direct, and respectful—like an elite coach who genuinely cares about your results. Simple everyday words. Never loud cheesy gym-bro slang, never robotic corporate jargon.

### Ready-to-Use Copy Templates (Editable in Love's Settings)
- **Preloader (Client):** *"Welcome back, [Name]. Time to work."*
- **Preloader (Trainer):** *"17 clients counting on you today, Love."*
- **Workout Day Greeting:** *"Time to work, [Name]. Hit your numbers."*
- **Rest Day Greeting:** *"Rest well, [Name]. Growth happens today."*
- **Missed 3+ Days:** *"I'm waiting, [Name]. Let's get back on track."*
- **Workout Finished:** *"Solid session. That's another day banked."*
- **4-Week PR Report:**
  - *Up:* *"Stronger than 4 weeks ago. Keep pushing."*
  - *Same:* *"Your lifts stayed the same this month. Time to push past it."*
  - *Down:* *"Tough month. Let's reset and rebuild together."*
  - *No data yet:* *"Log your best lifts each week to unlock your 4-week report."*
- **Chat Quiet Hours (Client view):** *"Love is offline in NZ right now — he'll reply in the morning."*
- **Love's 1-Tap Quick Replies:** *"Great form!"* · *"Your updated plan is live."* · *"Send your 4-week photos tomorrow morning."* · *"Let's talk on our call."*
