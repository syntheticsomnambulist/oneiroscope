# Working on Sleepover

Sleepover is a Windows app, written in Blood, for working alongside AI agents. Codex is its first provider. The design lives in `design/`.

## Right now

We are working through `design/build/` in order. Do only the step you were given. Later steps are context, not work to start early.

## Rules

- **Smallest thing that works.** No plugin systems, settings, or abstractions for features a later step might need.
- **Test the risky part first.** If Blood can't do something, stop and say exactly what you tried and what happened. Don't build a large workaround without asking.
- **Don't guess about Blood or the Codex App Server.** Read the installed documentation, or write a tiny program to find out. Record what you learn in `NOTES.md`, with the command that proves it.
- **Show that it works.** End each piece of work with how to run it and what you saw. Say plainly what you did not test.
- **Never touch the running app.** Work in a separate copy and build to a separate folder. Keep the last version that worked.
- **Never approve your own request.** Approvals come only from the person using the app.
- **Keep secrets out** of the repository, logs, and messages.
- **Commit small,** with a message that says why.

## Names

Use the names in `design/summary.md` in the interface and in code. A few that matter early: a **Dream** holds **Scenes**, a **Bed** is the window they're in, and a **Sleeper** is an agent or a person.
