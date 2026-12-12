# Morphing live pill

Reuse one anchored in-app pill for a compact ongoing status and its expanded controls. For example, show “Timer · 1:00” across screens, then expand the same pill to show Pause and End when tapped. The clip showcases timer, notification and media states, not a recommendation to cycle or let routine alerts replace an active timer.

Render truthful state immediately; interpolate the pill's shape without animating away its meaning. If multiple activities really compete, keep the current high-priority activity stable and offer an explicit choice; avoid unexpected switching. A one-time message belongs in a notification surface of its own if it needs to be found later. Do not copy notch behavior or imply iOS Live Activities or Android OS capabilities. Keep a plain status route, skip the morph with reduced motion, avoid announcing every timer tick, and check focus when expanding/collapsing, long translated labels, and interruptions.

[Back to Live pill](../README.md) · [SmoothUI Dynamic Island](https://smoothui.dev/docs/components/dynamic-island)
