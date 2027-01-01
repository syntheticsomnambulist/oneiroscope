# Suggestions waiting in the spec

The spec files here leave these out, because nobody has accepted them yet. They were open when this box was packed on January 1, 2027.

## Features

- **Sleepers:** They are Human Sleepers and Agent Sleepers.
- **Turns** (new section): A Turn is a kind of task: one where it matters when it starts and who goes next. Approvals, reviews, and steering a Scene are Turns. Any other task can still say what happens next.
  - A Turn says whose it is, when it begins, what they are handed, what ends it, and who is next.
  - Show “Your turn” whenever something is waiting for the user.
  - Holding a Turn gives no new permissions. Others can still watch and talk.
  - Turns are optional. Open chat and editing together do not use them.
- **Round Robin:** a loop of Turns, passed around in order. It always has a limit on rounds, and then it is the user’s turn. Anyone can pass, and a Turn is skipped when its holder is away or out of usage.
- **Later:** turn order for games, and hiding things from some players, can use the same system.
- **Wake Up:** Tasks that are waiting to start stay in the list, but do not start until the user starts them again.
- **Follow:** Being followed is a permission, set for each Dream and each Sleeper. Following others can also be disabled for a Sleeper. ("Tag Along" is a possible new name.)

## Giving out tasks (new section)

One sentence is enough to start a task. Everything else is filled in and can be changed.

- A task says what needs doing, how to tell when it is done, what to start from, who does it, where, and when it starts.
- Show exactly what the Sleeper will receive before the task starts: the brief, the memory it will use, what it may do, and what it runs on.
- Call a worktree “its own copy”, and the shared folder “the project folder”. Warn the user when someone else is already editing a file the task starts from.
- Give a task to one Sleeper or to whoever fits. Fitting can depend on Role and on what it runs on. Prefer whoever is free or whoever has the most usage left. Usage belongs to the provider account, and accounts that do not report usage come last. Choose when the task starts, and wait if nobody fits.
- A task starts right away unless it has conditions: after another task, at a set time, when someone is free, when usage resets, or when the user says so. It starts once all of them are true.
- When a Sleeper hands work to another, the one that receives it keeps its own permissions.
- A task also says what happens next: it comes back to the user, goes to someone else first, or becomes a Round Robin.

## Reviewing changes (new section)

- Show each point of “Done when” with its evidence. Make it obvious whether something tested the point or the Sleeper only says it is done.
- Let the user keep or leave out each change, and comment on it.
- Put changes outside the task, and lines the user also changed, first. Nothing can be kept until the user decides those. Never remove anything automatically.
- For a line both changed, show both versions side by side. The user can take either or both.
- Keeping changes puts them in the project folder. Committing them with Git is a separate choice, off at first.
- A review ends by keeping the changes, sending them back with comments, or throwing them away. Each can be undone.

## Other

- **Roles:** Give each Role Task Defaults: where it works, whether it shows a plan first, and what always counts as done. By default, a Sleeper shows a plan before working in the project folder and just starts in its own copy.
- **Scenes:** A Scene that fails one of Scene Maker’s checks can still be installed, with a warning. It cannot be shared with other people until it passes.
- **Wording:** call the Design and Implementation “kits” Dreams.

## Talked about, not written in the spec

- **Shared Dreams:** share the Dream and its live data, not the screen. The host’s rules apply. Each person approves what touches their own computer, files, or money, and only the host approves changes to the shared Dream. Wake Up wakes only the person who pressed it.
