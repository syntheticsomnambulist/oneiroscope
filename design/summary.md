# Sleepover: project summary

A short orientation, written January 1, 2027. The spec is the source of truth. Open it before answering detailed questions, and follow it wherever this summary differs.

## What it is

Sleepover is a modular platform for working together. Coordinate many agents, collaborate in shared projects, and watch others work. The default look is a patchwork quilt at night.

## Vocabulary

- **Dream:** an interactable unit. It can hold Scenes, tools, data, skills, code, permissions, arrangements, and other Dreams. It cannot go inside itself.
- **Scene:** the part of a Dream the user can see. Formerly "panel".
- **Bed:** the page or window filled with Dreams.
- **Sleeper:** an agent or person you share Dreams with: **Agent Sleepers** and **Human Sleepers**. Pip, Mochi, Nim, and Fern are agents in the designs.
- **Plush:** how a Sleeper looks.
- **Role:** sets a Sleeper's default permissions, Task Defaults, and whether it can hand work to others.
- **Task:** work given to a Sleeper, with a way to tell when it's done.
- **Turn:** a kind of task where it matters when it starts and who goes next.
- **Round Robin:** a loop of Turns with a limit on rounds.
- **Blanket:** how the whole app looks. **Quilt** is the default.
- **Lucid Mode:** the menu for adding, removing, moving, and regrouping Dreams. Quilt draws it as a sewing box.
- **Seams:** how Quilt shows which Dreams are grouped.
- **Bag:** a data pack a Dream can load. It has no code and no permissions. Formerly "kit".
- **Maker:** a tool for building something you can see out of parts from a Bag.
- **Scene Maker:** the Dream for making Scenes with an agent.
- **Wake Up:** the escape hatch.
- **Nightlight:** a part a Blanket can restyle but never disguise, used for approvals, secrets, and Wake Up. Formerly "safe part".
- **Signature Stamp:** a private design that shows a request really came from the app.
- **Eyes Closed:** the state of a Sleeper that receives nothing from a Scene while it asks for a secret.

## Rules to keep in mind

- **Permissions** are Allowed, Ask, or Disabled, read from the outermost Dream to the innermost. The innermost wins. At the same level, a setting for one Sleeper beats a setting for everyone.
- A Dream's code has its own permissions. When a Sleeper uses that code, both are checked and the stricter one wins.
- An approval covers one action. Closing a prompt is never an answer.
- **Wake Up** stops every Sleeper and Dream, withdraws requests, empties the Bed, and returns to the default Blanket. Holding Escape opens it, and nothing can block that.
- One Sleeper steers a Scene at a time, from one conversation. Taking over pauses only that conversation.
- A Sleeper lives in one profile, works in all its projects, and can have several conversations at once.
- **Memory:** the conversation comes first, then the project, then the Sleeper's own. A new note stays in its conversation until the user reviews it.
- A Dream never receives a secret, only permission to use it. Keys that cost money need a press, an approval, or a budget.
- Scenes are built from standard components. People and agents use the same ones, and agents read them as data.
- Code from agents or other people is previewed in a sandbox and approved before it's installed. Versions are kept, and going back can be undone.
- Blankets display work and never store it. They cannot approve actions, open files, or use the network.

## First version

Built in Blood, on Windows, with Codex as the first provider. Success means a Codex-powered agent makes and revises the Scenes for a Design Dream, and the user installs and uses them alongside it.

The order of work is in `build/`. It gets the app working well enough to build itself first, and moves Scenes from files ahead of the code sandbox.

## Still to design

- The Design Dream: Board, Styles, and Assets
- Installed Dreams: versions, where each is used, and removing them
- Reviewing work done directly in the project folder
- Looks that change per project
- The message board, channels, and notifications
- Projects, profiles, and project memory
- What you see after Wake Up or a restart
- Shared Dreams with other people
- The navigation bar in First launch, the main workspace, and the browser
