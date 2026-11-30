# Concept for Omi

A concept for [Omi](https://www.omi.me) by Hardy Wang. Not made or endorsed by Omi.

Omi turns your conversations into to-dos. Right now, to-dos from phone and pendant conversations go straight to your list without anyone checking them. Omi's own engineering notes say that for a week in August 2026, every phone, pendant and watch suggestion expired unseen, because no phone screen showed them.

This concept shows you the to-dos right after the conversation ends. You get one notification, then one card per to-do with the line it came from, and you add or dismiss each one.

Try it: https://h-ardy.github.io/Omi-demo/

Use the "New flow" and "Omi today" switch at the top to compare with how it works now.

## How to use it

1. Watch the sample call play out on the left, or tap Wrap up now on the phone.
2. Tap the notification that drops in from the top.
3. Swipe each card right to add or left to dismiss, or use the buttons or arrow keys.

To see it with the phone in your pocket, press Power (above How it works) before the conversation ends. When Omi is done, the lock screen lights up with the notification, and tapping it opens the review. In Omi today, the phone stays dark and the to-dos go straight to Tasks.

Everything else on the phone works too: Home and Tasks, checking off and editing tasks, the + button, search, Ask anything, the conversation pages and the settings. The phone copies the layout of Omi's current mobile app (November 2026).

## Files

- `index.html`: the page and the phone screens
- `style.css`: layout, plus Omi's dark theme colors and type sizes from its public code (`app/lib/ui/omi_tokens.dart`)
- `app.js`: the conversation, the phone screens and everything you can tap

No build step and no dependencies. Open `index.html` in a browser.

The sample conversation, Sam and Priya are made up. The numbers come from Omi's public repo: [task-capture-suggestion-only.md](https://github.com/BasedHardware/omi/blob/main/product/invariants/task-capture-suggestion-only.md).

Fonts: Hanken Grotesk and Newsreader, under the SIL Open Font License (see `fonts/`).
