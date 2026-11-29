# Ask First

An unofficial concept for [Omi](https://www.omi.me) by Hardy Wang. Not made or endorsed by Omi.

Omi turns your conversations into to-dos. Right now, to-dos from phone and pendant conversations go straight to your list without anyone checking them. In Omi's own test data from August 2026, every phone, pendant and watch suggestion expired unseen for a week, because no phone screen showed them.

Ask First shows you the to-dos right after the conversation ends. You get one notification, then one card per to-do with the line it came from, and you add or dismiss each one.

**Try it:** https://h-ardy.github.io/Omi-demo/

Use the "Omi today" switch at the top to compare with how it works now.

## How to use it

1. Tap Finish to end the sample call.
2. Tap the notification on the lock screen.
3. Swipe each card right to add or left to dismiss, or use the buttons or arrow keys.

## Files

- `index.html`: the page and the phone screens
- `style.css`: layout, plus Omi's dark theme colors and type sizes from its public code (`app/lib/ui/omi_tokens.dart`)
- `app.js`: the flow from listening to review to the task list

No build step and no dependencies. Open `index.html` in a browser.

The sample conversation, Sam and Priya are made up. The numbers come from Omi's public repo: [task-capture-suggestion-only.md](https://github.com/BasedHardware/omi/blob/main/product/invariants/task-capture-suggestion-only.md).

Fonts: Hanken Grotesk and Newsreader, under the SIL Open Font License (see `fonts/`).
