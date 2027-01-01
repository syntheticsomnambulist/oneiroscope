# Step 2: the first room

One window where a person can really work with one agent. When this is done, we move in and build the rest from here.

## What it does

- Opens one project folder, and remembers it.
- Shows one conversation with one Agent Sleeper, named Pip, running on Codex.
- Shows replies as they arrive, along with what Pip is doing.
- Asks before Pip does anything that needs approval. It says who is asking, what will happen, and what it affects. The answers are **Allow once** and **Deny**. Closing the question is not an answer.
- Stops Pip with a button, and by holding Escape. Both must work even while text is pouring in.
- Lists the files that changed, and shows removed and added lines.
- Keeps everything after a restart, including after a crash.

## How it looks

A fixed layout: conversation on one side, changed files and their changes on the other. Use the Night colors in `design/reference/tokens.json` and the fonts in `design/fonts/`. Plain rectangles are fine. Skip seams, tiles, stitching, and characters.

`design/pictures/` shows where this is heading. Don't try to match it yet.

## Not yet

Several Sleepers, Roles, memory, Blankets, Lucid Mode, Dreams, Makers, Bags, the Signature Stamp, the sandbox, and Android.

## It's done when

A person uses it, and nothing else, to have Pip make a small real change to Sleepover, read the change, and commit it. Then they close the app, open it again, and everything is still there.
