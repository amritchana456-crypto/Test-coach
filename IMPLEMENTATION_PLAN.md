# IMPLEMENTATION_PLAN.md — Bhullar / Coach

**Project:** Bhullar / Coach  
**Type:** Installable web app (PWA) — phone-first Client App + desktop-first (also mobile-ready) Trainer Dashboard in one codebase.  
**Stage:** Front-end only with realistic mock data. Back-end (Supabase, payments, real-time chat, emails, automations) will connect later through a clean data layer ("the door").

---

## 0. Rules for Every Build Session

1. **Read before coding:** Read this file, [BRAND_GUIDE.md](BRAND_GUIDE.md), and [AGENTS.md](AGENTS.md) before writing code.
2. **Follow the Design Skill:** Use [docs/mobile-app-design-skill/SKILL.md](docs/mobile-app-design-skill/SKILL.md) for layout, motion, loading states, forms, feedback, and the *"Show, recommend, then ask"* rule on any major visual or interaction choice.
3. **Match the references:** Visual references live in `design/references/` (`01` through `10`). Love's photos live in `design/love-photos/`. Match their quality and restraint; never copy third-party brand names or logos.
4. **Build in order:** Follow the phases in Section 10. Do not jump ahead.
5. **Front-end only for now:** No live back end, no live payments, no real emails. Use realistic New Zealand and international mock data (zero lorem ipsum).
6. **Keep secrets safe:** `.env` and `.env.local` stay in `.gitignore`. Never commit real keys or personal data.
7. **Update workflow memory:** After every milestone, run `graphify update .` and `mempalace mine .`, save screenshots, update `DECISIONS.md`, and ask before committing/pushing.

---

## 1. Product Vision (Why We Are Building This)

Love Bhullar is a personal fitness trainer in New Zealand managing 17+ local and international clients. Right now, he loses hours searching old chats for client start dates, chasing 4-week body photos, and manually editing Canva PDFs.

**Bhullar / Coach** gives Love his time and sleep back while giving clients an effortless, luxury daily training experience:
- **Clients (phone-first):** Open the app, see Love, tap **Start Workout**, log sets with one thumb, swap foods with auto-calculated grams, track PRs/streaks, chat with Love, and upload 4-week check-in photos.
- **Love (laptop-first, phone-ready):** See what needs attention today (due/late check-ins, today's calls, missed workouts, unread chats), copy last month's plan in 1 click, drag-and-drop workouts/meals, use built-in calculators, and manage bookings and library items.

---

## 2. Locked-In Product Decisions

| Topic | Final Decision |
|---|---|
| **App Name** | **Bhullar / Coach** |
| **Visual Style** | **Pastel Gradients — Light Mode first** (matching `design/references/01..10`). Dark Mode will be added later as a theme switch. |
| **Chat** | **In-app Chat** (no external WhatsApp links). Includes **Quiet Hours** notice (NZ time) and **1-tap Quick Replies** for Love. Official 4-week body photos stay in a separate **Check-Ins** folder, never buried in chat. |
| **New Client Flow** | **Option B — \$75 Booking Deposit:** Sign up → Quick Questions → Pay \$75 deposit (mock) → Book 30-min call → Love approves & \$75 counts toward their plan. Existing 17 clients enter via invite link and skip payment. |
| **Pricing (Placeholders)** | **\$110** (4-Week Kickstart) / **\$250** (3-Month Transformation — Most Popular) / **\$450** (3-Month VIP Coaching). |
| **Sign-up Fields** | **City, Country, Phone (+country code)** — no home address. Include 9–10 clean profile avatar icons if client does not upload a photo. |
| **Food & Health Onboarding** | 4 fast taps: Diet type (Veg / Non-Veg / Eggetarian / Vegan), Allergies/dislikes chips, Injuries chips, + 1 optional short box (*"What did you eat yesterday?"*). |
| **Smart Food Swaps** | Love picks 2–3 approved swap options per meal (e.g., Chicken → Cottage Cheese / Beef). App **auto-calculates exact grams** to match Love's target macros. |
| **Calculators** | **Top 3** (Durnin-Womersley Body Fat, Daily Calories/Macros, 1-Rep Max) right inside the client's Plan Builder with a *"Use these numbers in plan"* button. **Other 5** (Hydration, Sleep Needs, FFMI, BMR, etc.) in a separate **Extra Tools** tab. |
| **Units** | **Both kg and lbs** (metric default, easy toggle in Settings). |
| **Bookings & Cancellations** | Slots on `:00` and `:30`, max **2 weeks ahead**, showing both *"Your time"* and *"Love's time"* (`Pacific/Auckland`). Cancel pop-up shows **"Pick a new time"** (primary) and **"Cancel anyway"** (secondary). |
| **Workout Logger** | **"Load the Bar"** — sleek minimal barbell at top of workout card. Swipe up OR tap mint-green **Done** button to slide a plate onto the bar; rest timer starts automatically; calm per-set feedback, big celebration on workout finish. |
| **Plan Updates** | **1-click "Copy Last Month & Edit"** keeps previous month's plan archived for comparison. |

---

## 3. Users, Roles & Privacy

| Role | Who | Access |
|---|---|---|
| **Client** | Love's paying or invited clients | Sees only their own plans, logs, check-in photos, PRs, bookings, payments, and chat with Love. |
| **Trainer (Admin)** | Love Bhullar only (created by us, no public trainer sign-up) | Manages all clients, plans, library (foods/exercises/templates), calendar, chats, reports, and settings. |

**Privacy rule:** Body photos and health/injury notes are private data. Show clear privacy reassurance on photo upload, and design storage for private buckets with no public URLs.

---

## 4. Tech Stack & Architecture

| Area | Choice |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS + CSS variables (design tokens from `BRAND_GUIDE.md`) |
| Primitives | Radix UI (custom styled — never default shadcn look) |
| Motion & Gestures | Framer Motion (`motion`) |
| Drag & Drop | `@dnd-kit` |
| Forms & Validation | React Hook Form + Zod |
| Mock Data Layer | Repository interfaces in `data/` + MSW / localStorage mock implementations |
| Data Fetching | TanStack Query |
| Charts | Recharts (custom styled to match `02-line-chart.jpg` and `10-dashboard-area-chart.jpg`) |
| Dates & Time Zones | `date-fns` + `@date-fns/tz` (all timestamps stored in UTC ISO) |
| PWA | Serwist (manifest, service worker, iOS/Android install guide) |
| Icons | Lucide (single consistent line-icon family; no emoji as UI icons) |
| Font | Inter (variable) |
| Visual & Layout Testing | Playwright across `375x667`, `390x844`, `768x1024`, `1440x900` |

### Folder Structure
```text
app/
  (auth)/         welcome, login, signup, forgot-password
  (onboarding)/   questions, deposit, book-call, waiting, plans
  (client)/       today, plan, chat, progress, me, checkin
  (trainer)/      home, clients, chat, calendar, library, reports, settings
  design/         Phase 0 Style Test Page (components + states)
features/         workouts, meals, swaps, checkins, chat, bookings, progress, calculators, clients, library, payments
data/             "the door": repository interfaces + mock implementations (swapped to Supabase later)
design/           tokens, theme, motion rules, references/, love-photos/
components/ui/    shared primitives (Card, GlowCard, Button, Sheet, Modal, Tabs, Chip, Chart, Barbell)
supabase/         prepared SQL migrations, RLS policies, seed.sql, .env.example, README.md (not connected yet)
```

---

## 5. Navigation & Screen Map

### Phone Bottom Bar vs. Desktop Sidebar
- **Client (Phone):** `Today | Plan | Chat | Progress` + top-right avatar button for `Me / Profile / Settings / Bookings / Payments` (matches `10-dashboard-area-chart.jpg`).
- **Client (Desktop):** Left sidebar with `Today, Plan, Chat, Progress, Me`.
- **Trainer (Phone):** `Home | Clients | Chat | Calendar` + center **`+`** quick-action sheet (`Invite Client`, `Add Slot`, `New Plan`) + top-right avatar for `Library / Reports / Settings` (matches `03-setup-and-bottom-nav.jpg`).
- **Trainer (Desktop):** Collapsible left sidebar with `Home, Clients, Chat, Calendar, Library, Reports, Settings`.
- **Tablet (`768x1024`):** Compact icon rail on the left + two-column detail layouts.

### Opening & Auth Flow
```text
Preloader (< 1.5s, once per session)
  ├ Logged in as Client -> Today (Love's cover card + "Welcome back, [Name]")
  ├ Logged in as Trainer -> Home ("17 clients counting on you today, Love")
  └ Logged out -> Welcome (Love's photo + Log in / Sign up)
```

### New Client Onboarding Flow (Option B)
```text
Sign up (Name, Email, Password, City, Country, Phone, Avatar Icon/Photo)
  -> Step 1: Goal (Muscle Building / Fat Loss / Body Recomposition)
  -> Step 2: Body (Age, Sex, Height, Weight — kg/lbs)
  -> Step 3: Lifestyle (Job type, Free days/week, Sleep hours)
  -> Step 4: Food & Health (4 fast taps: Diet, Allergies, Injuries, optional "Ate yesterday")
  -> Step 5: Photos (Front, Back, Left, Right + privacy note)
  -> Step 6: \$75 Booking Deposit (mock payment — credits toward full plan)
  -> Step 7: Book 30-Min Call (shows Your time + Love's NZ time)
  -> Step 8: Waiting Screen ("Love is reviewing your profile") -> Client App
```
*(Existing 17 clients use an Invite Link: skip Step 6 & 7 and land straight in the app.)*

### Client Screens
- **Today:** Love's rounded cover card (shrinks smoothly on scroll), **Start Workout** card visible without scrolling, Next Meal card with 1-tap **Swap Food**, Streak badge, and Check-In banner when due.
- **Plan:** Segmented tabs (`Workout` with week picker, `Meals` with day picker). Tapping any exercise opens its YouTube demo link.
- **Chat:** Direct conversation with Love, gallery image upload, stickers/emojis, Quiet Hours banner when Love is asleep in NZ.
- **Progress:** Tabs for `Photos` (side-by-side Week 1 vs Week 4 vs Week 8 comparison), `Weight` (line chart + add entry), `Best Lifts` (weekly PR logger + strength graph), and `Awards` (badges, stars, 4-week automated report).
- **Me (top-right avatar):** Edit Profile (9–10 preset icons or upload), Settings (kg/lbs, time zone, notifications, theme placeholder), Bookings (view/book/reschedule/cancel, Join Meet link), Payments & Plans (\$110 / \$250 / \$450 cards + receipts), Log out.

### Trainer Screens
- **Home (Priority "Do Today" Dashboard):**
  1. **Check-ins Due / Late** (with 1-click button to open photos & update plan).
  2. **Today's Calls** (with time & Join link).
  3. **Active Clients** count + **"Needs Attention"** list (missed 3+ workouts).
  4. **Unread Messages & New Deposits.**
- **Clients:** Searchable list with filters (Goal, Plan, Check-in due) + Invite Client modal.
  - **Client Workspace:** Tabs for `Info` (goal, injuries, allergies, diet always pinned), `Workout` (3-column drag-and-drop builder + Copy Last Month), `Meals` (drag-and-drop foods + approved swap options + auto-macro totals), `Check-Ins` (clean Week 1 / 4 / 8 photo sets), `Strength` (PR graphs, streak, 4-week report), `Calculators` (Top 3 right here + "Use in plan" button, plus Extra Tools tab for the other 5).
- **Chat:** Inbox of all clients with unread badges, 1-tap **Quick Replies**, and Quiet Hours toggle.
- **Calendar:** Love sets available dates/slots (`:00` / `:30`, up to 2 weeks ahead), session types (Video Call / In-Person Gym), paste Google Meet link.
- **Library (Full Admin CRUD):** Tabs for `Foods` (with real food photos & macro per 100g), `Exercises` (with YouTube links & muscle groups), `Templates` (reusable workout & meal templates).
- **Reports:** Client growth, active plans, check-in completion rate, revenue overview (mock).
- **Settings:** Love's profile, Pricing plans, Session types, Quiet Hours, Editable greeting & 4-week report messages.

---

## 6. Key Lazy-User UX Rules

1. **One-Thumb Rule:** Main mobile actions live in the bottom half of the screen. Minimum touch target `44x44px`.
2. **Pre-Fill Everything:** Weights and reps pre-fill from last week. Clients tap `+` / `-` and swipe up (or tap **Done**) — zero typing during a workout.
3. **Every Gesture Has a Button:** Swipes are shortcuts, never the only way.
4. **Undo Over Nagging:** Deleting items shows an Undo toast; big deletes ask *"Are you sure?"*.
5. **No Modal on Modal:** Complex work (like editing a full plan) gets a dedicated page or side panel.
6. **Design the Boring States:** Every screen includes loading skeletons, empty states, error states, and offline cached-plan banners (per `docs/mobile-app-design-skill/feedback/ui-states/README.md`).

---

## 7. Smart Reminders (Mock Notifications in Front End)

1. **4-Week Check-In:** 1 day before due date + morning of due date (*"Your 4-week check-in is tomorrow. Take your 4 progress photos in the morning."*).
2. **Training-Day Nudge:** Morning of scheduled workout days only.
3. **Missed 3 Days Check-In:** Gentle nudge to client + flags client in Love's "Needs Attention" card.
4. **1 Hour Before Booked Call:** Sent to both client and Love with Join link.
5. **New PR & 4-Week Report:** Celebrates strength gains or gives direct coaching push if flat.

---

## 8. PWA & Offline Behavior

- Web manifest named **Bhullar / Coach** with light theme color `#F3F3F5` and standalone display.
- Dedicated **"Install on Phone"** guide sheet with simple 3-step visual instructions for **iPhone (Safari → Share → Add to Home Screen)** and **Android (Chrome → Install App)**.
- Offline mode caches the client's current workout & meal plan and displays a calm offline banner.

---

## 9. Back-End Preparation (Phase 6 — Not Connected Yet)

Create `supabase/` with:
- `migrations/0001_init.sql`: `profiles`, `clients`, `plans`, `plan_days`, `exercises`, `foods`, `meal_swaps`, `workout_logs`, `pr_records`, `check_ins`, `bookings`, `payments`, `messages`, `awards`, `templates`.
- Row-Level Security (RLS) policies: clients read/write only their own rows; trainer reads/writes assigned clients.
- Private storage bucket rules for check-in body photos and chat media.
- `seed.sql` matching the front-end mock dataset, `.env.example`, and `supabase/README.md`.

---

## 10. Phased Build Roadmap

- **Phase 0 — Setup & Style Test Page (`/design`):** Next.js + TypeScript + Tailwind + tokens + mock data "door" + Playwright setup + `/design` showcase page with all core components (Cards, Glow Hero, Love Cover Card, Buttons, Tabs, Day Picker, Floating Nav, Charts, Barbell "Load the Bar", Skeletons/Empty states) for your visual sign-off.
- **Phase 1 — App Shell, Auth & Navigation:** Preloader, Welcome, Login, Sign-up, Forgot Password, responsive phone/tablet/desktop shells for Client & Trainer, and route placeholders.
- **Phase 2 — Core Coaching Loop:** Trainer Clients list, Client Workspace, Drag-and-Drop Plan Builder (Workout + Meals + Copy Last Month + Smart Food Swaps + Top 3 Calculators), Library CRUD, Client Today, Plan, "Load the Bar" logger, and 4-Week Check-In upload.
- **Phase 3 — Chat, Progress & Motivation:** In-App Chat (with Quiet Hours & Quick Replies), Progress Photos compare, Weight chart, Weekly PR tracker, Streak calendar, Awards & 4-Week Report, Trainer "Needs Attention" feed, and Extra Tools calculators.
- **Phase 4 — Onboarding, Deposit & Calendar:** Full Option B onboarding flow (\$75 deposit mock), 3-tier pricing screen (\$110/\$250/\$450), Time-zone Booking Calendar (2-week limit, reschedule-first cancel flow, Meet link).
- **Phase 5 — Polish, Motion, Dark Mode Prep & PWA:** Smooth transitions, gesture audit, accessibility & contrast check, PWA install flow, offline banner, and Playwright checks across all 4 screen sizes (`375`, `390`, `768`, `1440` with 0px horizontal overflow).
- **Phase 6 — Supabase Back-End Prep:** SQL schema, RLS policies, seed data, `.env.example`, and connection guide.
