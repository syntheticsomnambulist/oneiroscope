> **Older reference.** This package predates the current spec and uses older names: panels are now Scenes, Starter is now Quilt, and quilting mode is now Lucid Mode. Its own copy of the spec was removed. Follow `../../spec/sleepover-spec.md`.

# Sleepover UI reference

This package shows how the Starter workspace in Sleepover should look and behave. It is a reference for building the real interface in Blood. It is not code to port line by line.

Sleepover is a Windows app for working with AI agents. Its workspace is a patchwork quilt of tiles. Agents are called Sleepers, workspaces are Dreams, and themes are Blankets. Starter is the default Blanket.

## What is here

| File | Use it for |
| - | - |
| `../../spec/sleepover-spec.md` | The product spec: what to build and why |
| `prototype.html` | How things look, move, and respond. Open it in a browser at 1440 by 900 |
| `signature-stamp.html` | Making the Signature Stamp, the second step of first launch |
| `tile-maker.html` | The same tile maker, used for decor |
| `tokens.json` | Colors for Night and Full, type, and measurements |
| `layout/engine.mjs` | Exact rules for moving, resizing, adding, cutting, sewing, and folding |
| `layout/engine.test.mjs` | Tests for those rules. Run `node --test` in the `layout` folder |
| `layout/default-layout.json` | Where every tile and seam starts |
| `assets/` | The icon, Sleepers in every pose, tools, and patterns as SVG |
| `screenshots/` | Twenty-four states to compare against |

When these disagree, follow `../../spec/sleepover-spec.md` for product behavior, `layout/engine.mjs` for layout, and the prototype for appearance. Report the conflict rather than guessing.

`prototype.html` loads its fonts from Google Fonts, so it needs a connection to look right. Everything else works offline.

## Build in this order

1. The grid, default layout, and tile frame (header and body), in Night and Full.
2. Seams, groups, and folding.
3. The corner button, settings menu, and approval popup, drawn by the host above the Blanket.
4. Quilting mode and the sewing box.
5. The Markdown viewer and editor, then line comments.
6. Follow tiles and file tiles connected to live data.
7. The browser tile.
8. The tile maker, then first launch.

Port `layout/engine.mjs` and its tests before building quilting mode. They are the part most easily built almost right.

## Screen structure

The window is a 16 by 10 grid with no gaps. At 1440 by 900, each square is 90 pixels. These ids appear in `default-layout.json`, in the layout rules, and as `data-tile` in the prototype.

| Id | Tile | Smallest | Can be cut out |
| - | - | - | - |
| `icon`, `word`, `sky` | Icon, logo, night sky | 1×1, 3×1, 1×1 | No |
| `profile` | Current profile | 2×1 | No |
| `sleepers` | Sleepers and their status | 2×3 | No |
| `files` | Project files | 2×2 | No |
| `logo` | The project’s logo | 1×1 | No |
| `draft` | The user’s open document | 4×3 | No |
| `chat` | Chat with the selected Sleeper | 4×6 | No |
| `live`, `mochiF`, `nimF` | Follow tiles for Pip, Mochi, and Nim | 2×2 | Yes |
| `f_…` | An opened file | 3×2 | Yes |
| `board`, `log` | Board channels, Activity | 2×2, 3×2 | No |
| `web` | Browser | 5×4 | Yes |
| `note`, `dice` | Note, Dice tray | 2×2 | Yes |
| `tool` | Add a tile | 2×2 | No |
| `implement`, `design`, `builder` | Dreams | 2×1, 2×1, 3×1 | No |
| `newdream`, `codex` | New Dream, provider capacity | 1×1, 2×1 | No |
| `p1`, `p3`, `x…` | Patterns | 1×1 | Yes |

The prototype names one Follow tile per sample Sleeper. Build these as one tile type that takes a Sleeper.

The top-right square is reserved for the corner button.

## Visual rules

- Corners are square. Tiles touch, with no outlines or gaps.
- Neighboring tiles use two close shades of the same color. The prototype assigns shades by tile. The real app should choose them so that neighbors differ.
- Every pane has a 46 pixel header and a body. The header color says what the tile is. See `headers` in `tokens.json`.
- Status appears as a ribbon label beside the title. Show status in words, never by color alone.
- Stitched borders mean active. Use them for the current Dream, a followed page, a waiting request, and the selected tool, and nowhere else.
- Fit a whole number of stitches to each side so that corners stay clean.
- Marigold means act, or that something needs the user.
- Seams are 14 pixel strips. Tiles beside a seam pull back 7 pixels. A small square marks each place where seams meet or end.
- Popups, menus, and windows use a soft shadow and no outline.

## States

Add these to the address of `prototype.html`. Add `light=full` for the day version, as in `?open=quilt&light=full`.

| State | Address | Screenshot |
| - | - | - |
| Default | `?open=default` | 01, 02 |
| A request is waiting | `?open=request` | 03 |
| Settings | `?open=menu` | 04 |
| Writing Markdown | `?open=write` | 05 |
| Commenting on a line | `?open=comment` | 06 |
| Following everyone | Use Add a tile | 07 |
| Files open as tiles | Click files in the list | 08 |
| Groups folded | Click a fold tab, or use Settings | 09, 10 |
| Quilting | `?open=quilt` | 11, 15 |
| Adding, cutting, sewing | `?open=quilt-add`, `quilt-cut`, `quilt-sew` | 12, 13, 14 |
| Browser | `?open=browser` | 16, 17, 18 |
| A page asks for a password | `?open=browser-sign-in` | 19 |
| The user has taken over `board.md` | Double-click its tile | 20 |
| The same request in every Blanket, and a card that is rejected | | 21 |
| Making a Signature Stamp, and a finished one | Open `signature-stamp.html` | 22, 23 |
| Making a decor tile | Open `tile-maker.html` | 24 |

The browser console exposes the running prototype as `prototype`. Read `prototype.state` to see what a state contains.

## Behavior to match

### Quilting

- Within 13 pixels of a tile’s edge, the pointer becomes a resize arrow, the edge lights up, and dragging pulls that edge. Corners pull two edges. Dragging anywhere else moves the tile.
- Changes snap to whole squares and preview live. Each drag starts from the layout as it was when the drag began, so dragging back restores it.
- When a change does not fit, keep the last valid layout and say why in the sewing box.
- Releasing the pointer saves one undo step.
- Scissors cut a tile, or unpick a seam when the pointer is within 15 pixels of one. Highlight what will be cut.
- With the needle, a click sews or unpicks a whole line. A drag follows the edges between tiles.
- Each seam that can fold shows a square button while sewing. It cycles through the possible directions and “does not fold”.
- Arrow keys move a focused tile, Shift with arrows resizes it, Delete cuts it, and Escape puts down the tool.

### Folding

- Folding changes what is shown, not the saved layout. Unfolding restores the layout exactly.
- The largest group has no fold tab by default.
- A folded group becomes a 36 pixel hem. Sleepers inside it appear as ribbons with a face, name, and status.
- Opening something inside a folded group unfolds that group.

### Approvals and safe parts

- The host draws `safe-text` and `safe-options`. The Blanket draws the card around them. The prototype marks them with `data-safe`.
- A Blanket supplies four colors and the name of a library font. Reject the card if the colors fail the contrast limits in the spec or the font is not in the library, and fall back to Starter’s card.
- Load library fonts from Sleepover’s own files. Do not let a Blanket register a font under the same name.
- The prototype’s library is Figtree, Comic Neue, Work Sans, and Courier Prime, with the sizes shown there.
- Only answers from real safe parts reach the permission system. Treat everything a Blanket draws as decoration.
- Later and closing mean the same thing. They never count as allow or deny.
- Each user’s Signature Stamp appears at 44 pixels in every safe part. Never expose it to a Blanket, Dream, or Sleeper. Leave it out of every picture a Sleeper or Blanket can receive.
- The prototypes keep the stamp in browser storage. Use protected storage in the real app.
- A tile is a list of pieces and a list of stickers on a square of 120 by 120. A piece has corner points, a color, and a print. A sticker has a shape, a center, a size, a turn, and a color. Later entries are drawn on top.
- The prototype does not show the short delay before answers are accepted. Build it.

### Documents

- Read shows formatted Markdown. Write shows the source. Checking a box in Read edits the source.
- Selecting a line on a page an agent is editing opens a comment box under it. Enter steers now. Queue waits for the current step.
- A comment stays under its line with its status, and appears in the chat with the line quoted.
- Selecting a file that is already open flashes its tile.

### Taking over a pane

- Detect a double-click as two presses in the same pane within 450 milliseconds and 14 pixels. A single press shows a hint with a Take over button.
- Taking over stops the steering Sleeper in that pane at once. Watchers keep watching. An overlay near the bottom of the pane says who is paused and offers Resume.
- After Resume, the Sleeper looks at the pane before continuing, and it keeps the user’s changes.
- It works the same in the browser and in Follow tiles. In `board.md`, the lines become editable.

### Browser

- Tabs take the color of the Sleeper steering, or of the first one watching. Tabs with nobody in them are buttercream. The open tab matches the page area.
- The faces beside the address field open a list for inviting, sending away, and choosing who steers.
- Draw freezes the visible part of the page. Closing the picture returns to the live page.
- Private tabs must be unreadable to Sleepers, not only hidden from view. Enforce this in the host.

### Passwords

Build this as a guarantee in the host, not as a screen.

- Stop sending the page to every Sleeper in the tab before a page with a password field is shown.
- Do not tie the block to the popup. Opening, closing, or ignoring the popup changes nothing.
- Refuse Resume while a secret field is on the page. When it is gone, wait for the user to let the Sleepers back in.
- Clear the field’s contents when the page closes, and keep them out of history, logs, drawings, and project memory.

### Access

- Every control works from the keyboard and has a name for screen readers, including icon buttons.
- When the system asks for reduced motion, stop the Sleeper animations.
- Sewing has no keyboard method yet. See the open questions.

## What is pretend

Replace these with real data and behavior:

- All file contents, messages, the plan, test results, and activity.
- Pip’s replies to Make it shorter, Put it back, and Why this?
- Approvals. Allow once and Deny only change the text on screen.
- Steer, Queue, and Interrupt. They add labels but reach no agent.
- Board channels, Dreams other than Implement, New Dream, and the profile. They do nothing yet.
- Web pages. The prototype shows a few invented pages and cannot open real sites or sign in to anything. Pip’s steps and drawn replies are scripted.
- Nothing is saved. Reloading resets everything.

## Do not copy

- The page’s code structure. One component holds everything because it is a sketch.
- Absolute positions measured from a 1440 by 900 window.
- The workspaces in Haunted homepage, The Room, and Text adventure. They are early studies and still use viewing modes that Starter has replaced. Their approval cards are current.
- The names `live`, `mochiF`, and `nimF`.

## Open questions

Ask the designer before settling these:

- The largest square before the grid adds columns and rows. The designer has decided that squares grow first and then the grid does.
- How the grid adapts to windows smaller than 1440 by 900, and to Android.
- How to recognize a secret field on a page that does not mark it as one.
- What Board conversations, notifications, and the Dream Builder look like.
- How to sew seams from the keyboard.
- Whether the sewing box can detach in the first release. The spec allows it, and the prototype keeps it inside the window.
- What happens when a saved layout contains a tile whose Dream was removed.

## Ready to show when

- The default layout matches screenshots 01 and 02 in both brightness settings.
- Every test in `layout/engine.test.mjs` passes against the ported rules.
- Dragging an edge out and back leaves the layout unchanged.
- Switching Blankets or folding a group never changes saved work or the saved layout.
- Safe parts stay readable and answerable under every Blanket, including one built to hide them. A test covers low contrast, a font from outside the library, overlap, tilt, tiny buttons, and off-screen placement.
- A test confirms that a Sleeper receives nothing from a page that asks for a password, with the popup open, closed, or ignored.
- Every control can be reached and used from the keyboard, except sewing.
