# Step 4: Scenes from files

Describe parts of the interface in files that the app reloads while it runs. Ask Pip to change a Scene, and it changes in front of you. This is where the app starts to grow itself.

## What it does

- Reads a Scene from a file that lists ready-made parts in the order they appear. Writing one should feel as simple as writing a Streamlit app.
- Starts with few parts: text, button, text box, pick one, row, card, table, and progress. See `design/designs/components/`.
- Redraws the Scene within a second of the file changing. If the file has a mistake, it keeps showing the last good version and says what's wrong, and where.
- Lets the person and Pip use the same Scene. Pip reads it as data: each part's name, value, and what it accepts.
- Turns one real piece of the app into a Scene file. The list of changed files is a good first one.

## Code comes later

These Scenes only list parts and say which built-in action a button runs. They contain no code of their own, so they don't need a sandbox yet. Actions that need approval still ask.

Beside this work, make one small test of the sandbox: run a tiny WebAssembly program from Blood, limit its time and memory, and stop it. Write down whether that works. Don't build on it yet.

## It's done when

The person asks Pip for a new Scene, watches it appear, asks for a change, and sees it update, all without restarting.

## After this

Roughly in this order, each built from inside the app:

1. New Task and the full Review Changes
2. Moving and resizing tiles, and saving the layout
3. Roles, and permissions for each Sleeper
4. Saving and installing Dreams, with versions and going back
5. Code in Scenes, inside the sandbox, together with Nightlights and the Signature Stamp
6. Scene Maker, then the Design Dream: Board, Styles, and Assets

Nightlights and the stamp must be working before the app runs any code or Dream made by someone else.
