# Project Agent Rules — Bhullar / Coach

Follow these workflow rules on every session and task:

## 1. Code Map (`graphify-out/`)
- Query `graphify-out/` before reading or searching raw files.
- After modifying code or docs, run `graphify update .` to keep the code map fresh.

## 2. Memory (`MemPalace`)
- Search MemPalace before re-reading files or asking about past decisions.
- After making changes or recording new decisions, run `mempalace mine .` to map the updates into MemPalace.

## 3. Git & GitHub Protocol
- At the start of a task, always check `git status` and recent commits to understand where we left off.
- After modifying code or docs, run `graphify update .` and `mempalace mine .` to keep both the code map and MemPalace memory fresh.
- When a task or milestone is completed, remind the user:
  > "We finished this milestone. Should I commit and push these changes to GitHub, or create a GitHub issue/tracker for what's next?"
