# Sleepover design box, version 2.0

Packed January 1, 2027. This number is for the box only, not for the app.

## Starting to build

1. Make a new, empty repository.
2. Put this whole box in it as `design/`.
3. Copy `build/AGENTS.md` to the top of the repository. Codex reads that file by itself.
4. Give Codex `build/1-two-tests.md`, and nothing else yet.
5. When both tests pass, give it `build/2-first-room.md`, and so on in order.

Keep the old attempt somewhere safe and only for reference. Bring over what you learned, not its code.

## What's inside

- **`build/`** is the plan for a fresh start, one step per file.
- **`spec/`** is the full spec, in Word and Markdown, plus suggestions that are still waiting for an answer.
- **`summary.md`** is a short orientation with the current vocabulary.
- **`designs/`** has the seven newest designs. Open any `.html` file in a browser.
- **`prototypes/`** has the desktop and phone prototypes: layout, navigation, menus, chat, and Wake Up.
- **`pictures/`** has a picture of each new design, for a quick look or for an agent that can't open a browser.
- **`reference/`** has the artwork, color values, and layout rules with tests.
- **`fonts/`** has the three typefaces (Latin letters only) and their licenses.
- **`older-designs/`** has 42 earlier explorations. They use old names.

## When things disagree

The spec wins, then the newest designs, then the prototypes, then everything else. The one exception is the order of work: follow `build/`.

## Good to know

- Everything in the designs is pretend. Sleepers' replies are scripted, and nothing is really saved.
- The designs work offline. Without a connection, they use your system's fonts unless these three are installed.
- The designs are HTML so they're easy to open. They show how things should look and behave. They aren't code to copy into a Blood app.
- `reference/` still uses older names, and its layout rules use whole squares. The prototypes hold a newer copy that uses half squares.

## Live versions

These open only for people they've been shared with.

| Design | Folder | Link |
|---|---|---|
| Spec | `spec/` | https://claude.ai/artifact/S8nY5znDtXmTo6FvRKjsp3 |
| Make a Sleeper | `make-a-sleeper` | https://claude.ai/artifact/PVjxcWofDDQMpzBCHKWepV |
| Maker and color picker | `maker-and-color-picker` | https://claude.ai/artifact/Hd3TD9DA9wuseQwtebm85C |
| Components | `components` | https://claude.ai/artifact/P5SRm4Q6maoF28QcYq1yoU |
| Secret box and saved secrets | `secrets` | https://claude.ai/artifact/VEjLpjXDFVWXmpYuEmLmDH |
| New Task | `new-task` | https://claude.ai/artifact/TSF6rbSuULAzP9gd2P76qT |
| Review Changes | `review-changes` | https://claude.ai/artifact/RTeRZVor218XwKgPQ3MoVD |
| Scene Maker | `scene-maker` | https://claude.ai/artifact/CVwS9rZtmd8CUte2NjjExK |
| Desktop prototype | `prototypes/` | https://claude.ai/artifact/PiRmjZfoF7EqDGiqUk1acy |
| Phone prototype | `prototypes/` | https://claude.ai/artifact/RZwQUp9NkTQBd2QdXN1vp2 |
| Earlier explorations | `older-designs/` | https://claude.ai/artifact/AVwNWMx38pt2d81aqs1N9r |
