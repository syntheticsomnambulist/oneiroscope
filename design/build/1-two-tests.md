# Step 1: two small tests

Answer two questions before building anything: can Blood show a comfortable window, and can it talk to Codex? Make each one its own tiny program. They can be ugly, and they will be thrown away.

## Test A: a window you could live in

Open one window with a long text on the left and a typing box on the right.

It passes when a person can:

- scroll 2,000 lines smoothly, and resize the window without it breaking
- type several lines, select, copy, paste, and undo
- type accented letters and use an input method such as Japanese, or we know clearly that this doesn't work yet
- see text in Figtree and in a monospaced font, sharp at 100% and 150% display scaling
- see new lines added to the bottom every 50 milliseconds while still typing comfortably

## Test B: a conversation with Codex

From a Blood program with no window, start the Codex App Server and talk to it.

It passes when the program can:

- send a message and print the reply as it arrives
- receive an approval request, print what it asks for, and answer yes or no
- send a second message while Codex is still working
- stop Codex in the middle of something, and confirm it really stopped
- close, start again, and continue the same conversation
- report clearly when Codex is missing, signed out, or crashes

Try it in a throwaway folder, not in this repository.

## When you're done

Write `NOTES.md`: what passed, what didn't, the versions you used, and anything surprising. If something failed, suggest the smallest change of plan. Then stop, so we can decide together.
