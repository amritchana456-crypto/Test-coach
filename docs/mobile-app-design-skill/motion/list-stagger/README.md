# List stagger

Stagger means rows start entering one after another instead of moving as a single block.

## What the reference shows

The Cielo-branded task-list clip shared by Amrit opens a panel with the first row leading and the others following downward (~14–24s). It suggests trying 40ms between row starts, capping the whole entrance at about 300ms (~25–38s), and closing all rows together (~39–43s). These are suggestions from the clip's captions, not measured values or universal targets. No footage or third-party code is included.

## Use it when

- A short group opens on purpose and the order helps the user follow what appeared.
- Fitness example: on Today’s Workout, expand a short exercise preview. The first exercise leads, then the next few follow. Start Workout responds immediately; collapsing the preview does not replay the stagger.
- Compare a short stagger with instant reveal. Keep the stagger only if it makes the group easier to follow without feeling slower.

## Skip it when

- The user is scrolling an already-open list, seeing search/filter updates, or repeating a task like logging sets.
- The list is long. If a cue really helps, animate only the first few visible rows; never stage every row. Do not replay an entrance for updates or ordinary scrolling.
- Reduced motion is on: reveal and dismiss without stagger or row movement. Do not hide available content to simulate loading.

## How to apply and test it

1. Start the first row immediately. Think of total entrance time as **last start delay + row duration**, not just the gap between rows. As a starting probe, five rows with 40ms gaps and 140ms of movement finish in 300ms. Tune or skip based on the actual device and interaction.
2. Keep the container and next action responsive while the effect plays. Avoid moving the hit targets under a finger: keep row slots fixed and animate decorative inner content, or use instant reveal for immediately interactive rows. If keyboard focus reaches a row, reveal it without waiting.
3. On close, cancel unfinished entrances and dismiss the group in one go. Test opening and then immediately closing or reopening; there should be no delayed rows or stale state.
4. Compare a short and a long list on a phone-sized screen. Check the first row starts immediately, the tail is short, buttons remain usable, scrolling does not trigger a replay, and reduced motion removes the sequence.

For an initial signed-in view, see [dashboard entrance](dashboard-entrance/README.md): keep the screen frame steady and give only a few ready cards a short rise.
