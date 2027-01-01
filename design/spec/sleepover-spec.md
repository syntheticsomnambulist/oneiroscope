# Sleepover

Sleepover is a modular platform for working together.

Coordinate with many agents, collaborate in shared projects, and watch others work. People and agents can make Scenes and arrange them into workflows called Dreams.

## Inspirations

Homestuck; Hypnospace Outlaw; Inception; the Matrix; pi

# Features

## Dreams

A **Dream** is an interactable unit exposed to **Sleepers**. It can be packaged with suggested arrangements, permissions, agent skills, and code. A **Scene** is the part of a Dream the user can see. A **Bed** is the page or window filled with Dreams. The **Blanket** decides how they are laid out and appear.

A Dream can hold other Dreams: from simple icons to entire bespoke workflows. Menus and the navigation bar are Dreams too. A Dream cannot go inside itself. Dreams are grouped in a hierarchy, and each Blanket decides how to show it.

## Bags

A **Bag** is a data pack that a Dream can load: parts for Makers, palettes, Styles, dice sets, or tabletop rules.

- A Bag has no code and no permissions of its own, so it can be installed without a sandbox preview.

- Sleepers treat the text in a Bag as information, never as instructions.

## Sleepers

The agents and people you share your Dreams with. Give them permissions or startup skills with Roles.

- An agent Sleeper belongs to one profile and can work in all of its projects. It keeps the same name, Role, and skills everywhere. Look may be adjusted per project.

- A Sleeper can have several tasks and conversations at once. Each has its own history and status.

- Show a Sleeper’s most urgent status, with the number of conversations it has. The user can stop one conversation or all of them.

### Roles

A Role sets a Sleeper’s default permissions and whether it can hand work to others. Each Sleeper has exactly one.

#### Permissions

Permissions tend to be Allowed, Ask, or Disabled.

- Settings are read from the outside to innermost Dream, with the innermost winning even if it’s looser.

- Roles have default permissions for Sleepers, but an individual Sleeper’s permissions decide what it can do in each Scene.

- An approval covers one action: It changes no settings, but repeated approvals for the same action may prompt the user to make an adjustment.

- Moving the user to another Bed, rearranging Dreams, and changing settings are permissions too! Each starts at Ask.

- At the same level, a setting for one Sleeper beats a setting for everyone. A more inner setting still wins over both.

- A Dream’s code has its own permissions, separate from any Sleeper’s. When a Sleeper uses that code, both are checked and the stricter one wins.

- When the user clicks something, only the code’s permissions are checked. Changing that Dream’s own data never asks. Anything beyond it can still ask, because a click does not prove what the code will do.

- Permissions for a Dream’s data, and for anything else it can do, such as saving files, apply in every view of it. Two Quilt tiles showing the same Board share them. If Dreams share linked data, the strictest setting among them applies to it.

## Blankets

Draped over it all. A Blanket changes how Sleepover looks, from a simple recolor to a completely different interface.

- Sensitive dreams may have limited restyling, and sensitive requests come with a Signature Stamp to verify they come from the app itself.

- Approval prompts, password boxes, and Wake Up are Sensitive Dreams. A Blanket can change their font and colors, but never their words, order, or size.

- A Blanket can run its own interface code in the sandbox: It receives the workspace state and can send requests such as steer or follow. It cannot approve actions, open files, or use the network.

- Blankets display work and never store it. Switching Blankets keeps messages, approvals, and the current view.

- Blankets try to display new Scenes as best they can, but can always use a Quilt menu as a fallback for unsupported Dreams.

- Quilt is the default Blanket and the template for making new ones.

## Wake Up

The escape hatch. Stops every Sleeper and Dream, withdraw waiting requests, empty the Bed, and return to the default Blanket.

- Asks once before acting and shows the Signature Stamp. Files and chats stay. The old layout is kept so the user can put it back, and Sleepers stay stopped until the user messages them.

- Holding Escape opens it even when it is not visible or the UI is broken.

- Uncommitted work goes to a recovery cache, and unfinished installs and updates are canceled. Nothing in the cache is applied until the user chooses it.

- On Android, going back from the outermost Bed opens it too. Choosing Yes or going back again wakes up. Ignore the second back for a moment after the question appears, so a quick double swipe does not count.

- Its tile can be moved or removed, because the shortcuts always work. The app handles them itself, so no Dream, Blanket, or Sleeper can block, change, or use them.

# Built-in Dreams

## Utility

### Navigation

Make your way around multiple Beds (pages/windows of Dreams). The navigation bar is the built-in one.

### Menu

Open in a popped-out menu.

### Spacer

Fill an area with decor.

### Maker

Build something you can see out of parts, with or without other data.

- A Bag tells a Maker which parts there are, where they go, which colors can change, and what other data to ask for. Parts can have fixed places, as on a Sleeper Plush, or be layered on a grid, as on a tile.

- One Bag can open another. A Sleeper Plush’s tummy patch opens the tile grid.

- What it makes stays editable.

- The Maker cannot give permissions. When it makes a Sleeper, Sleepover asks about those itself afterward.

### Color picker

Choose a color from the palette, a chart, sliders, or a color code, or copy one from the picture.

## Menus

### Lucid Mode

Add, remove, move and regroup Dreams. Quilt draws this menu as a sewing box.

## Follow

See what sleepers are working on.

- One Sleeper steers a Scene at a time, from one conversation. Any number can watch.

- Double-click or double-tap a Scene to take over. Clicking once shows how, with a Take over button for people who cannot double-click. This pauses that conversation in the Scene only. The Sleeper can still talk and work elsewhere.

- While the user has control, a small overlay shows who is paused, with a button to resume them.

- A resumed Sleeper looks at the Scene again before acting, and keeps the user’s changes.

- Taking over a document lets the user edit it in place.

## Sleepover

The app’s main dream.

### Settings

A menu that starts with the Blanket choices, blanket theme (light/dark), folding, Lucid Mode, and Wake Up.

# Built-in Blankets

## Quilt

A quilted theme. A flush tileset: 16 by 8 squares on desktop and 4 by 7 on a phone. Tiles touch with no gaps or outlines, except along seams.

Tiles snap to half squares and can be as small as half a square each way. Each kind of tile declares a smallest size and a preferred size, so a Dream can add tiles without knowing the rest of the layout.

### Layout

- A Scene smaller than 2 by 1½ squares becomes an app tile, which opens the Scene when tapped. Half a square tall, it shows its icon beside its name. At half a square each way, it shows only its icon.

- When the window grows, enlarge the squares up to a limit, then add columns and rows. Existing tiles keep their places, and the new squares start empty.

- Pattern tiles are decoration. They fill empty squares and give way to any other tile.

- Save the layout, seams, and folds for each project, and let the user reset them.

### The sewing box

The sewing box is how Quilt draws Lucid Mode.

- Open it from its tile or by holding any Scene. The Bed stays full size, and the sewing box opens as a small window over it. Closing it leaves Lucid Mode.

- The user can drag the window by its title bar, and it stays fully on screen. On Windows, let the user detach it into its own desktop window, including onto another monitor.

- Pulling any edge of a tile resizes it, and dragging anywhere else moves it. Dropping a tile on another swaps them when both fit.

- Dropping a tile on a Dream in the navigation bar moves it into that Dream. Tiles can also be dragged between the Bed, the bar, and an open menu.

- When an edge moves, neighbors that line up with it follow, so no gap opens. Growing a tile makes its neighbors give up space, down to their smallest size.

- Adding a tile uses free space first, then shares space with an existing tile. Explain in words why a change will not fit.

- The sewing box has a plus to add tiles and saved Dreams, scissors to cut out tiles and unpick seams, a needle to sew seams, a lock for permissions, undo, and a check to finish. With no tool picked up, the pointer moves and resizes.

- The window grows to show what the current tool needs. The plus lists things to add, and the needle shows seam looks and colors. Dim anything that cannot be added right now.

- Draw the tools as chunky, hand-cut shapes on square tiles, using only palette colors.

- Tiles the workspace depends on, such as Files, cannot be cut out. They can still be moved and resized.

- Everything works from the keyboard. Arrow keys move the selected tile, Shift with arrow keys resizes it, Delete removes it, and Escape puts down the current tool.

### Seams

Seams are how Quilt shows which Dreams are grouped together. The needle is Quilt’s version of the regrouping tool in Lucid Mode.

- A seam runs along the edges between tiles, never through one. A tile cannot cross a seam, and moving, resizing, or adding tiles keeps every group’s outline in place.

- Quilt begins with two seams. They set apart the top row and the left column.

- The user can fold a group away. It becomes a thin hem at the edge, and its neighbors stretch over the space. Selecting the hem unfolds the group, and so does opening a file or Follow tile inside it.

- Sleepers inside a folded group stay visible on its hem. Each one gets a ribbon in its own color with its face, name, and status.

- The user chooses for each seam whether it folds and in which direction. A group can fold when it is a rectangle and its neighbors line up along one whole side.

- The default look is sashing, a plain strip with a small contrasting square where seams meet or end. It is light indigo with pale periwinkle squares at Night, and white with rose squares in Full. Keep the strips a step lighter than the headers so they stand apart. Fold tabs match the squares. The user can choose another color, or switch to Stars, Ric-rac, or Scallops.

### Look

- Quilt has two brightness settings. Night uses plum tiles under an indigo sky. Full uses cream tiles under a periwinkle sky.

- Use Grandstander for titles and headings, Figtree for reading, and Recursive in its casual monospaced style for code and Markdown source.

- Keep corners square. Separate neighboring tiles with slightly different shades of the same color rather than outlines.

- Give every Scene a header and a body. The header color shows what kind of tile it is. Follow tiles use the color of the Sleeper they follow.

- Show a file’s or task’s status as a ribbon label beside its title, such as Unsaved draft or Following Pip.

- Reserve stitched borders for things that are active, such as the current page in the navigation bar, a followed page, or a waiting request.

- Use few pattern tiles by default, and let the user add more.

# How it works

These parts were designed for Quilt. Some adjustments may be necessary for other Blankets.

## Components

Scenes are built from a standard set that Sleepover draws. The Blanket decides how each one looks. (We reference Streamlit.io.)

- **Text:** Markdown, code, and ribbon labels

- **Actions:** button, menu button, and link

- **Choices:** toggle, pick one, and pick several

- **Entry:** text, number, slider, date and time, file, and color

- **Data:** editable table, a number with its change, and line and bar charts

- **Layout:** row, grid, card, tabs, a section that folds, and form

- **Status:** progress, working, done, failed, and empty

- **Media:** image

- **Only in Sleepover:** a Sleeper’s face and status, file changes, comments on a line, a drawing board, and a slot that holds another Dream

Maps, diagrams, PDF, audio, video, camera, microphone, and more charts can come later.

Some of streamlits things are left out on purpose:

- **Raw HTML and embedded pages**, which could imitate an approval prompt. Web pages open in the browser.

- **Password fields.** Only Nightlights ask for secrets.

- **Sidebars and page navigation**, which the Bed and the navigation bar already do.

- **Pop-up dialogs and toasts**, so a Scene cannot cover another Scene.

<!-- -->

- Humans and Agents use the same components. An Agent reads each one as data: its name, its value, what it accepts, and whether using it asks first. It never has to work from a picture.

<!-- -->

- A form holds its changes until it is submitted. When a Sleeper submits one that needs approval, one prompt covers the whole form.

<!-- -->

- One part of a Scene can refresh without rerunning the rest, so a live chart does not disturb a half-filled form.

## Approval prompts

- When a Sleeper or a Dream needs approval, Sleepover opens a popup window that names who is asking and in which conversation, the action, and what it affects. The user can allow it once, deny it, or close the popup to decide later.

- Say what will happen, then which setting caused the prompt. For example: “Pip wants to save 3 images to /assets. This Board needs approval to write files.” If several Boards are open, say which one, such as “this Board in Design”.

- One action opens one prompt at most, even when both the Sleeper and the Dream need approval. If either is Disabled, show no prompt and say what blocked it.

- Closing the popup never counts as an answer. A badge on the corner button shows how many requests are waiting, and Sleepover lists them above everything else in Settings.

- A Blanket can design the popup’s card. The request and its answers are Nightlights.

- After repeated approvals of the same action, Sleepover can offer to change the setting. Only the app can make this offer, never a Sleeper.

## Nightlights

Nightlights are tools that let a Blanket restyle something important without being able to disguise it. Sleepover supplies sensitive text, key, sensitive request and approval. A Blanket places them inside its own card.

- sensitive request says who is asking, what they want to do, and what it affects. Sleepover writes it from the real request. approval holds the answers, always in the same order and with the same words, to execute.

- A Blanket can choose a font from Sleepover’s safe font list and four colors for Nightlights: paper, ink, the main button, and its text. Sleepover controls the size, spacing, order, and wording.

- If a font lacks a character the request needs, use Figtree for the whole request.

- Check the colors when the Blanket is installed and again when it is shown. Ink on paper needs a contrast of at least 7 to 1, button text 4.5 to 1, and the main button against the paper 3 to 1. Deny is always as large as Allow.

- Draw Nightlights last, at full size, upright, and fully on screen. Nothing may cover, fade, tilt, shrink, or animate them.

- Ignore answers for a moment after a popup appears or moves, so a click meant for something else cannot approve it.

- Any words on the card outside the Nightlights are fixed in the Blanket’s package and shown during installation. A Blanket cannot change them while running or read the request.

- If a card breaks a rule, show Quilt’s card instead and say which Blanket was at fault. The request is never lost or answered by the failure.

- Show the user’s Signature Stamp in/on every sensitive dream. It confirms that a request really came from Sleepover. The user makes it during setup and can change it later in settings. Sleepover draws it, and Blankets, Dreams, and other Sleepers cannot read it. A lookalike will not have it.

- Sensitive Dreams can only be resolved by Nightlights.

- Use Nightlights wherever a wrong impression could do harm: Wake Up, approvals, sign-in notices, the Eyes Closed note, a Dream’s permissions, downloads, and purchases.

## Signature Stamp

- Designed as a grid of three by three squares with at least two colors, so the stamp stays clear at small sizes. Show it at its real size in a sample request.

- A random stamp until replaced. Users can use any non-fully-transparent image they upload as their Signature.

- Sleepers sit with their **eyes closed** while it is made. This is a promise, so the host must keep the stamp from every Sleeper, Dream, and Blanket, including through screenshots and shared snapshots.

- Store the stamp on the device, outside projects, project memory, and the tile drawer. Never offer it as decor or share it.

## Passwords and other secrets

- When a dream asks for a secret, close the eyes of every Sleeper in that scene before the page is shown. An eyes-closed Sleeper receives nothing from the scene: no picture, text, keystrokes, or address.

- This does not depend on the popup. The user can type straight away without answering or closing it.

- Nobody can be resumed while the dream still asks for a secret. Once nothing secret is left on screen, they’ll open their eyes and return.

- Show a note on the page that reads “Eyes Closed: waiting for sign in”, with the faces of the Sleepers it applies to. The reason after the colon changes to match, such as “waiting for payment details”.

- Block Draw on these pages.

- Treat payment details and one-time codes the same way. Before a download or a purchase, stop and ask with the approval popup.

- The user marks whether each key costs money, and the mark applies in every Dream that uses it. A Dream can use a key that costs money only right after the user presses something or approves it. To allow more, the user sets a budget for that key in that Dream. A key can also have an overall budget, which all Dreams using it share. Budgets reset monthly by default, or the user can choose one that lasts until it is used up.

- When a service has its own sign-in page, open that page. Use the secret box only for things like API keys.

- A Dream never receives a secret, only permission to use it. Sleepover stores the secret, adds it to approved requests itself, and sends it only to the places the user agreed to. The prompt names them, such as “Use your Recraft key, only with recraft.ai.” Keep the secret out of logs, and out of any reply before the Dream sees it.

- Let password managers fill in the secret box, so people do not have to copy and paste secrets.

## Reading and steering

- Show Markdown files as formatted pages, with a switch between Read and Write. Checking a box in Read updates the source.

- Show an agent’s changes on the formatted page. Strike through removed lines and tint added ones.

- Let the user select a line on a page an agent is editing and attach a comment. The comment can steer the agent now or wait in the queue. It stays beside the line with its status and also appears in the task chat with the line quoted.

- Open each file in its own tile. Selecting a file that is already open highlights its tile.

## The browser

- The browser tile shows web pages and running previews. It has tabs, back, forward, reload, and an address field.

- Color each tab by who is in it. A tab with Sleepers takes the color of the one steering, or the first one watching, and shows their faces. A tab with nobody in it is buttercream. The open tab matches the page area.

- A tab with nobody in it is private. The user can invite Sleepers, send them away, and choose which one steers.

- Show the steering Sleeper’s pointer in its color, with its name and what it is doing.

- Draw freezes a picture of the page. The user can mark it and send it with a message, and a Sleeper can draw a reply on the same picture. The live page is not touched until the picture is closed. Sending a drawing from a private tab shares only that picture.

## Saving and loading Dreams

- Saved Dreams are listed in Lucid Mode. Each one is drawn in miniature from its own layout.

- Dragging a Dream onto the Bed previews it in place, and nothing changes until the user places it. Selecting a Dream without dragging previews it at the end of the Bed. Quilt shows the preview with loose pink stitches.

- A saved Dream can be placed as a group or as a single tile that opens into it.

- Before the Dream is placed, show the permissions that are new to the user. Each can be changed to Ask. Fold away the ones already allowed and the ones that ask.

- These permissions are a Nightlight. Sleepover draws them with the user’s Signature Stamp, including inside Lucid Mode.

- If the Dream needs another Dream the user does not have, name it and offer to install it with an approval prompt. The Dream cannot be placed until then.

- To save a Dream, select a group in Lucid Mode, name it, and keep it. Show the permissions it will suggest. Using the name of a saved Dream updates that Dream.

- Removing a group takes it off the Bed, and Undo brings it back. Neither one changes the saved Dream.

## First launch

The app assembles itself as the user learns it. Each part is sewn onto an empty Bed when it is introduced.

1.  Welcome. The Bed is empty apart from the icon and logo. Dashed outlines show where each tile will go.

2.  Signature Stamp. The user makes one, starting from a random design.

3.  Menu. The corner button is sewn on, with the stamp tucked behind it. The user can open the menu, but Blankets and Lucid Mode wait until setup is done.

4.  Provider. The user picks one or skips. Signing in is the first request that carries their stamp.

5.  Sleepers. Their tile is sewn on and they wave.

6.  Project. The user picks a folder, and Files and the draft are sewn on.

7.  Pip. The user sends a message in the real chat. Pip’s page is sewn on beside the draft, and the user double-clicks it to take over, then resumes Pip. Without a provider, say that this Pip is pretending.

8.  Dreams. The remaining Scenes are sewn on. The card explains that this set of Scenes is a Dream, and that the user can save and load others.

9.  Done. The sky, seams, and decor are sewn on together.

- Run the steps in the real workspace, not in pictures of it, so what the user learns is what they will use. Setup ends in that same workspace, already working.

- Each step has one short explanation and one thing to do. Keep the card beside what it describes, never over it.

- “Sew the rest for me” is on every step except making the stamp, and finishes setup at once. A user who has not made a stamp keeps the random one.

- Show progress as a row of small squares. Tiles settle into place as they are sewn on, one after another. With reduced motion, they simply appear.

- Introduce Lucid Mode the first time the user opens it, not here.

## The tile maker

One tile maker makes both decor tiles and the Signature Stamp. It is a Scene that other screens can include. It is a Maker with a tile Bag. For the Signature Stamp, Sleepover runs it directly, so no Dream or Bag can read the stamp.

- It works like a tileset editor. The user picks a shape and its colors, then places that piece on a grid.

- Pieces come in three sets: shapes, ribbons, and icons. Everything around a shape is see-through.

- A piece has one color for each of its parts, up to four. Stripes have two and a weave has four. Parts of a piece with several colors can also be see-through.

- If a tile can be made by layering, do not add it as its own piece. This keeps the sets small and lets each part have its own color. For example, a corner bridge placed in all four corners with a ring on top makes a loop.

- Ribbons join from square to square.

- Icons come in three sizes. Small ones fit inside a ring or the gap in a weave.

- A piece can be turned in quarter steps, flipped across, and flipped down. Show the piece in hand at a large size, already turned and flipped. Choosing another shape starts it upright.

- Pointing at a square shows the exact result before it is placed. Dragging places the piece in several squares.

- Placing works like stamping. Each piece goes on top of what is in the square. A whole square covers everything under it, so it is used for backgrounds. Drop layers that are completely hidden. A square holds up to 12 visible layers. When it is full, say so and leave it unchanged.

- Pick up copies a placed piece back into the hand with its colors and direction. Erase removes the top piece.

- One placement can go once, in all four corners of a square, or around the grid. Repeats turn to match. Skip turns that would look the same, and place icons once per square.

- Surprise me fills the grid with a simple design in three colors. With ribbons open, it weaves a random pattern whose strands connect across every repeat, and each strand keeps one color. Every change can be undone.

- Everything works from the keyboard. Arrow keys move around the grid, Enter places, R turns, F flips, and Delete erases.

- Decor tiles use a grid of 2, 3, or 4 squares a side. Show the tile repeated as a quilt over a chosen cloth, since see-through parts reveal what is under them. Keep finished tiles in a drawer.

- Later, add wider and taller tiles, separate Night and Full colors, shapes the user draws, and sharing tiles in Blankets.

# Visual design

Sleepover looks like a patchwork quilt at night. These choices describe the brand and the Quilt Blanket. Other Blankets can replace everything except Sensitive Dreams and the Sleepers.

A reference package accompanies this document. It contains a working prototype, design values, layout rules with tests, artwork, and screenshots. Its guide says which parts are settled.

Two later prototypes, [on a phone](https://claude.ai/artifact/RZwQUp9NkTQBd2QdXN1vp2) and [on desktop](https://claude.ai/artifact/PiRmjZfoF7EqDGiqUk1acy), show Dreams inside Dreams, the navigation bar, menus, half sizes, and Wake Up. Follow them over the reference package for those parts.

## Brand

- The icon is a robot asleep under a quilt, beneath a moon and stars. Small sizes leave out the stars and stitching so that the face stays readable.

- The logo sets the name in Grandstander, with the S on its own stitched patch.

- The palette has seven colors.

| Color            | Value    | Main use                                  |
|------------------|----------|-------------------------------------------|
| Midnight Plum    | \#292039 | Text in Full, tile backgrounds at Night   |
| Dream Periwinkle | \#A9BDF2 | The sky in Full, the user’s chat messages |
| Buttercream      | \#FFF4DC | Text at Night                             |
| Marigold         | \#E8B25A | Actions and requests                      |
| Dusty Rose       | \#E9A6B7 | Pip, and the source editor’s label        |
| Eucalyptus       | \#81A5A5 | The corner button and small tools         |
| Dusk Indigo      | \#5859A6 | Tile headers at Night                     |

- Lilac \#B9A5E0 is an extra color for Mochi and notes. It keeps Mochi distinct from Sage at small sizes.

## Sleeper characters

- Sleepers are plush robots that share a dark visor and an antenna. Each has its own animal or plant shape, color, and tummy patch.

- Pip is a rose cat, Mochi is a cream and lilac bunny, and Nim is a periwinkle bear. Sage, a cream and green sprout, is a working name for a fourth.

- Each Sleeper has poses for needing approval, working, running tests, stopped, and idle. Always show the status in words as well.

- Floating characters are paused in Quilt for now. Sleepers appear there as small icons.

# Build plan

## First working version

Prioritize the core extension framework. Demonstrate that agents can make their own Scenes from the start. The comprehensive Design and Implementation kits can grow on top of this foundation.

The first example Dream is Design, with a visual board, reusable Styles, and asset management. Use it to demonstrate an agent creating, previewing, revising, and installing a Scene, then arranging Scenes into a Dream.

Start on Windows PC with Codex as the first provider. Establish the core platform and extension architecture before bringing in other providers and Android.

### Technical architecture

The Blood host owns window and Scene rendering, durable projects and task state, permissions, provider adapters, and the registry of Dreams.

A versioned Dream package declares its Scenes and their sizes, tools, skills, data schema, dependencies, and default permissions. It lists the Dreams inside it and their versions, with suggested arrangements for desktop and phone and suggested permissions. Any code it includes runs in the sandbox. There is only one kind of package, so a Dream inside another Dream installs the same way as any other. A Bag is the same kind of package, holding only data.

When two Dreams contain the same Dream, they share its installed code but keep separate data, unless the user links them. For example, Dice in two Dreams keep their own rolls. Linked Dreams need versions that can read the same data, so Sleepover offers to update them together when one update would break another.

Several versions of a Dream can be installed at once. Each Dream uses the version it lists, so updating one never breaks another. To update a Dream inside another, the user can save their own new version of the outer Dream. The original stays unchanged.

Use hybrid Scenes. The Blood host renders declarative standard UI components. Custom logic executes in a separate, sandboxed WebAssembly runtime, with Blood as a target language and room for other compatible languages. The host validates packages and mediates persistent data and privileged actions through explicit grants.

Writing a Scene should feel as simple as writing a Streamlit app. Short, readable code lists ready-made parts, such as buttons, sliders, and charts, in the order they appear.

- Drawing code only reads data and describes the Scene, so it can safely run again at any time. Saving files, changing records, and other actions run only from an event, such as a click, and only once per event.

- Shared data lives in the host’s records, so it survives restarts and people and Sleepers can edit it together.

- Ready-made parts take their look from the Blanket. Changing a few colors and fonts restyles every Scene that uses them, without changing its code.

Use a capability-based host API. WebAssembly modules can call only explicitly granted services through structured requests and responses. The host owns authorization and persistent state. Modules do not receive unrestricted filesystem, network, or credential access.

Candidate first services include versioned project records, scoped asset access, registered tool calls, UI actions and events, and agent messaging. Define the request and response schema independently of the provider.

Use host-managed data collections. Dreams declare versioned schemas for their records. Sleepover validates and stores them, tracks revisions, provides scoped search, and supports selective synchronization. A Dream installation and its project data have separate lifecycles. Removing a Dream keeps its data until the user deletes it.

Ship a built-in Dream for making Scenes, called Scene Maker. In the first walkthrough, an agent uses it to make the board Scene for Design. The user previews the Scene with sample data in a sandbox, requests changes, and approves installation into the chosen scope.

Making a Dream needs no Dream of its own. A built-in skill lets any Sleeper choose installed Scenes, arrange them, and suggest permissions. The user can do the same by hand in Lucid Mode and save the result.

Scene Maker is built from ordinary Scenes and may propose updates to them. Self-updates must pass sandbox preview, explicit user approval, and versioned installation with rollback, just like other Scenes.

Agents can also develop the Sleepover Blood core. They may propose source changes, build and test a separate candidate application, then request explicit user approval to install the new core version. The proposed update path keeps a recoverable prior build and handles data compatibility. Core updates use a different lifecycle from sandboxed Dream updates. Implement this after v0.1, once the Scene authoring and installation workflow has been verified.

### Implementation milestones

1.  **Foundation.** Verify the Windows Blood build and UI, Codex App Server transport, and a minimal separately hosted Wasm module compiled from Blood. Create the desktop host, profile and project stores, task records, asset references, and a basic workspace. Verify that project state survives restart and profiles keep their records separate.

2.  **Codex adapter and collaboration.** Start and resume Codex tasks, record streamed events, expose approval prompts, and send steer, queue, and interrupt requests. Add task chats, a basic shared message board, task briefs, and shared project memory. Verify that two independent tasks can run, communicate, and recover their histories after reconnecting to their respective sessions.

3.  **Dream packages.** Define a versioned Dream manifest, skills, default permissions, UI component schema, and host-managed collection schema. Let a Dream reference other Dreams. Load a sample Dream and verify that unsupported components, missing Dreams, and invalid data are rejected.

4.  **Restricted runtime and permissions.** Integrate a Wasm runtime, expose the initial capability contract, and implement grants on each Dream. Verify allowed calls, denied capabilities, bounded execution, stale revisions, and worker termination without loss of host state.

5.  **Scene Maker and installation.** Ship Scene Maker with authoring capabilities, package validation, preview with sample data, revision, and a request for approval. Install the approved version in the chosen scope. Verify that rollback restores an earlier version while retaining compatible project data, that the user can resolve conflicts, and that a full rollback can be undone. Demonstrate the same lifecycle with a proposed update to one of Scene Maker’s own Scenes.

6.  **Design end-to-end.** Have an agent make and install board, Styles, and asset library Scenes, then use the Dream-making skill to arrange them into a Design Dream. Start a Design task and use the same workspace with the agent. Verify that human and agent actions update shared records, respect permissions, survive restart, and preserve asset versions.

The first release is successful when a user opens a Sleepover project on Windows, has a Codex-powered agent make and revise the Scenes for a Design Dream, approves their installation, loads the Dream, and uses its board, Styles, and asset library alongside an agent. Verify permissions, stored data, and update rollback across restart. Android, additional provider adapters, advanced art editing and preview integrations, and core self-updating follow the first verified release.

## In scope

- Build the platform in Blood.

### Making and sharing Dreams

- A Dream is the unit that gets made, versioned, installed, and shared. It can include Scenes, tools, data, skills, code, default permissions, other Dreams, and suggested arrangements for desktop and phone.

- A Dream’s skills load when a Sleeper starts using it, so a large Dream does not fill a Sleeper’s context with skills it is not using.

- An installed Dream can be used inside many others. It can be Allowed in one of them and Ask in another.

- Permission settings belong to each Dream. Each view of a Scene, such as a Quilt tile, can also have view settings. These cover actions in that view, such as steering, and stay with it when it moves.

- Let the user save a whole Bed or one group as a Dream. Changing the Bed afterward does not change the saved Dream.

- Let the user choose whether a loaded Dream replaces what is on the Bed or joins it. A joining Dream uses free space first, then shares space as a new tile does. If it cannot fit at its smallest size, say so and offer to replace instead.

- Show permissions when a Dream is saved and when it is loaded. Saving stores suggestions, never approvals. Loading shows what is new first and folds away what the user has already allowed.

- Loading a Dream that needs another Dream the user does not have asks to install that one first.

- Make the entire application extensible across domains. A tabletop game might use dice, character sheets, maps, and campaign notes as Dreams.

- Keep project chat, roles, access rules, shared context, and agent coordination available across every Dream.

- A Dream can build on tools, skills, and interface parts from other installed Dreams. This never passes on their permissions.

- Provide a documented extension API so agents and people can add custom interfaces, tools, workflows, and persistent data systems when new capabilities are needed.

- Preview Scenes and code from agents or other people in a sandbox, and let the user read a Dream’s skills before installing it. Require explicit user approval before installation. Arranging Dreams that are already installed needs approval only when it suggests permissions the user has not allowed.

- Version installations and updates. Agents prepare changes for sandbox preview and explicit user approval. Keep previous versions available for rollback.

- Rolling back shows the old version and what differs. Newer edits that still fit are kept, and the user resolves conflicts by hand where possible. Edits the old version cannot hold are set aside to view or export. Nothing changes until the user finishes.

- A full rollback skips those steps and restores the old version and its data. Both kinds save the newer state first, so they can be undone.

- Let the user install and save Dreams at project, profile, or global scope. Sharing globally requires an explicit choice. Access to a shared Dream does not automatically grant access to another profile’s project data.

### User profiles

- Let the user create and switch between profiles such as Personal, Work, and School.

- Isolate projects, conversations, memories, provider accounts and pools, skills, role templates, and settings by default. Let the user explicitly share selected resources between profiles.

### PC and Android

- On PC, host projects and run agents from the desktop workspace.

- In remote mode, use Android to work with projects and agents on the PC. Include chat, editing, approvals, ride-alongs, and shared snapshots.

- With the PC off, use Android to run supported agents with local models or cloud providers, edit project files, manage Git, review changes, and annotate previews.

- Keep desktop-specific builds and tools on the PC.

- Let the user select projects to keep on both devices. Sync their files, conversations, tasks, roles, and project memory. Reconcile changes when the devices reconnect.

- Keep each running task on its original device until the user explicitly transfers it. Syncing or losing a connection never starts a second copy. Either device can start independent tasks.

### Implementation workspace and shared ride-alongs

- Keep project folders, chat, and a file viewer and editor side by side so you can work alongside agents.

- Support both collaboration modes. A task can use the shared project folder or an isolated Git worktree, a separate working copy for that task.

- Give each role a preferred workspace mode. Let the user override that preference when creating a task.

- Switch between your workspace and an agent’s view to preview its work and give it direction. Let the user edit files alongside the agent in either mode.

- Automatically merge independent changes when an agent edits a file that has unsaved work. If changes overlap, preserve both versions and show an inline comparison so the user can resolve the conflict.

- Give each task its own agent and chat. Organize the chats in one place, with navigation inspired by Teams and Discord.

- Let users detach Scenes and watch several agents at once. Each Follow tile follows one agent, and the user can add or remove Follow tiles at any time.

- Show the agent’s conversation, plans, tool activity, file changes, live diffs, terminal commands, build logs, and test results.

- Preview running apps, emulators, browsers, and rendered artifacts such as documents and diagrams.

- When the user takes over a running preview, the agent becomes an observer. It can watch, discuss the demonstration, and respond on the whiteboard. It must wait for explicit handback before controlling the app or resuming task actions.

- Freeze a preview frame for a shared whiteboard. The user can draw directly over it and send the marked snapshot with a message. The agent can draw, point, and annotate in reply on that same frame. The marks stay aligned even if the live app changes.

- Press Enter to steer a busy agent at the earliest point its provider supports. During a takeover, the agent can receive the message but must still wait for handback before acting.

- Offer Queue to deliver a message after the current step and Interrupt to request an immediate stop and wait for instructions.

#### How ride-alongs work

In this example, you’re editing sidebar.md while Pip moves on to board.md. The file names are illustrative.

| Follow tile | What happens when Pip moves on                                                 |
|-------------|--------------------------------------------------------------------------------|
| Large       | The tile switches to board.md and shows the full view, including live changes. |
| Small       | The tile switches to board.md and shows only the line Pip is writing.          |
| None        | Nothing changes on screen. Pip’s status still appears in the list of Sleepers. |

Your draft of sidebar.md has its own tile. Following an agent never replaces it or changes where you are in the file.

### Roles and permissions

Which setting wins is under Permissions, in Features.

- Roles are separate from Dreams, so a reviewer and a builder can work side by side in the same Dream.

- Let the user define reusable Roles such as Reviewer and Builder. A Role sets the Sleeper’s default permissions, its delegation rules, its use of project memory, and its preferred provider pool.

- A Role’s defaults can cover individual tools, commands, directories, file patterns, network access, Git operations, and MCP tools. Permissions a Role does not mention inherit project defaults, then start at Ask.

- When something is Disabled for a Sleeper, it cannot do it, and says so.

- A Dream can suggest settings for the Dreams inside it. A suggestion takes effect only after the user accepts it.

- Give each Role a default delegation rule. It can launch a task automatically, ask for approval, or block delegation. An override for the receiving Role takes precedence. For example, a Designer could delegate to a Reviewer automatically while requiring approval for a Builder.

- Configure which kinds of project memory each Role can read, add to, revise, and approve. Each action has its own permission.

- Let each project give its agents playful nicknames. For example, Pip and Mochi can both use the Builder Role on different tasks.

### Providers and routing

- Connect the user’s existing Codex, Antigravity, and Claude Code accounts.

- Support models running locally.

- Let the user connect API accounts.

- Run many agents at once and rotate work among providers.

- Set a default provider pool for the project and an optional pool for each role. Use the assigned role’s pool when specified, otherwise use the project default.

- For each new task, filter the selected pool to models with the required capabilities. Apply the pool’s priorities, rotation rules, and usage limits to choose among them.

- Let local and API models work as full agents. Match each task to models that support the required tools. Apply the same role permissions to file edits, communication, and delegation regardless of provider.

- Give each pool a fallback policy for unavailable models and exhausted capacity. Ask by default. A pool can instead wait or automatically switch to a compatible provider.

- Require explicit opt-in before a pool uses a paid API. Let the user set spending limits for paid usage.

### Coordination and shared context

- Give people and agents a shared message board where they can talk to each other.

- Configure board notifications by channel, role, and individual agent. These settings determine which messages reach agents automatically and whether a message can wake an idle agent.

- Give each delegated agent a focused task brief describing the assignment and pointing to relevant files and decisions.

- Keep shared project memory across tasks so agents can draw on prior decisions, conventions, and current work.

- Let agents search past project conversations for details and the reasons behind decisions.

### Design and creative workspace kit

- Provide project design boards for references, visual exploration, and collaboration between people and agents.

- Support reusable Styles for consistent creative direction and image generation.

- Provide a dedicated image generation workspace that can run workflows with local or paid models, revise results, and make generated assets available to agents and other project workflows.

- Bridge generated artwork and manual art editing. For example, generate an icon sheet, extract and convert individual icons into editable SVGs, refine them by hand, and use the revised vectors in the project.

- Build a full 2D art editor with raster brushes, layers, selections, vector paths, typography, and AI-assisted editing.

- Support reusable node workflows and custom tools so the studio can expand to animation and other media over time.

# Open questions

## Still to design

- The navigation bar in the First launch, main workspace, and browser prototypes. First launch still shows the old row of Dreams along the bottom, and the other two fill that space with Scenes.

- The top row as a Dream, with the logo, Sleepers, and profile as its Scenes.

- Saving several navigation bars and switching between them.

- What a Dream shows on a phone when it has no phone arrangement. One option is to build one from its smallest and preferred sizes.

- People as Sleepers, and shared Dreams: how to invite someone, who can approve what, what stays private, and what Wake Up does for everyone else.

- Board conversations, channels, and notifications.

- Making Blankets and Sleepers, and whether each needs more than a skill.

- How other Blankets show groups of Dreams.

- Follow tiles in Haunted homepage, The Room, and Text adventure, which still use the earlier viewing modes.

- Moving a whole group at once, and regrouping from the keyboard.

## Deferred decisions

- Revisit snapshot handling for models without vision when adding providers and collaborative preview features.

- Select creative providers and workflow formats when expanding Design into an image generation and art studio.

- Select local model runtimes and API services when adding provider adapters and standalone Android operation.

# Research

## What Blood supports so far

Blood’s Windows tools can launch a process and exchange messages with it while it runs. Each provider still needs a test with a real agent.

The local blood-apk tool packages ARM64 Android apps. Its current build path uses NativeActivity. Blood has a separate Android View host for keyboard input and multiline editing. Connecting it to a packaged app still needs a device test.

### Android execution and sync

[LiteRT-LM](https://developers.google.com/edge/litert-lm/android) offers a possible route for on-device models. [Android restrictions](https://developer.android.com/about/versions/10/behavior-changes-10) mean each desktop agent needs a compatible mobile integration to run independently.

For standalone Git, one option is to keep a working copy in app storage. Android’s [folder picker](https://developer.android.com/training/data-storage/shared/documents-files) can return a document provider with limited file operations. Blood’s Git package documents read access. Test staging, committing, and pushing on a phone with [libgit2](https://libgit2.org/docs/reference/main/index.html) before relying on it for writes. [Uninstalling the app removes its local storage](https://developer.android.com/training/data-storage/app-specific), so unsynced work would need a recovery or export option.

[Android can suspend networking](https://developer.android.com/training/monitoring-device-state/doze-standby). A phone that loses contact cannot tell whether a PC command finished. A proposed safeguard is to check the last confirmed action and file versions on reconnect before retrying work.

### Interactive previews

Blood’s desktop UI supports multiple windows. Provider events can show tool activity, but a live preview needs a connection to the running app or browser. For example, [Windows capture](https://learn.microsoft.com/en-us/windows/apps/develop/media-authoring-processing/screen-capture) can show a window, while control requires a separate input path.

A proposed test is to take over an emulator, reproduce a bug, and tell the agent what to fix. Check that it can describe the problem without clicking, editing files, or starting commands. After explicit handback, check that it sees the current state before acting. Test the same flow from Android separately.

### Shared snapshots

For example, the user circles a button and sends “Move this up.” The agent marks the proposed location on the same snapshot. The app remains untouched until the user hands control back.

A proposed approach is to keep the original frame and each person’s or agent’s marks separately. Give the agent an image with the marks visible and a tool for drawing replies. Verify alignment after resizing and confirm that each selected model can interpret the image.

### Protecting unsaved edits

Blood’s editor tracks document revisions, but an external agent can write directly to disk. A proposed [three-way merge](https://git-scm.com/docs/git-merge-file) compares the last shared version, the user’s draft, and the new disk version. Keep a recovery copy of the draft and recheck the disk before saving. Concurrent writes from other tools can still race a save.

## Agent integrations

[Codex App Server](https://developers.openai.com/codex/app-server/) and [Antigravity ACP](https://antigravity.google/docs/ide/extensions/acp/) let an external app send guidance during a running task. The [Claude Code CLI](https://code.claude.com/docs/en/cli-reference) can stream messages in both directions. Verify when Claude applies new guidance before promising immediate steering.

A provider switch calls for a handoff. [Codex](https://developers.openai.com/codex/app-server/) resumes its own threads, and [Antigravity ACP](https://antigravity.google/docs/ide/extensions/acp/) cannot import existing Antigravity app or IDE sessions. The proposed handoff keeps the same task chat and gives the new provider a brief, changed files, and the latest test results.

[Codex](https://developers.openai.com/codex/app-server/) and [Antigravity](https://antigravity.google/docs/cli/commands/usage/) can report remaining capacity for some account types. [Claude’s SDK](https://code.claude.com/docs/en/agent-sdk/typescript#sdkratelimitevent) reports limit events, but usage and reset times can be missing. Show unknown capacity explicitly when comparing alternatives.

[Codex](https://developers.openai.com/codex/app-server/#skills), [Claude Code](https://code.claude.com/docs/en/agent-sdk/skills), and [Antigravity](https://antigravity.google/docs/skills/) can read skills written as SKILL.md files. They load skills differently. Test that each provider starts a task with the selected skills, especially through Antigravity’s external interface.

### Local and API models

[Ollama](https://docs.ollama.com/api-reference/show-model-details) and [LM Studio](https://lmstudio.ai/docs/developer/rest/list) can report model capabilities. A proposed check is to run a harmless tool call before assigning work that needs tools. A model that can request an action still needs permission to carry it out.

One option is to use Codex with compatible [Ollama](https://docs.ollama.com/integrations/codex) and [LM Studio](https://lmstudio.ai/docs/developer/openai-compat) models. Other endpoints may need a different agent runner. Verify tool use and permission enforcement with the chosen models before relying on this approach.

### Compatibility and access checks

Each integration controls different actions. [Codex](https://developers.openai.com/codex/agent-approvals-security/) separates command restrictions from other tools. [Claude Code](https://code.claude.com/docs/en/sandboxing) needs WSL 2 for Bash sandboxing on Windows. [Antigravity](https://antigravity.google/docs/sandbox/) depends on Windows version and updates.

The proposed check at launch and handoff covers both model capabilities and whether the integration can enforce the Sleeper’s role and its Scenes’ permissions. If a required restriction is unavailable, show why that option is ineligible and offer compatible alternatives. Keep network access for commands separate from permission to send context to a cloud model.

### Profile isolation and provider accounts

[Codex](https://developers.openai.com/codex/config-advanced/) and [Claude Code](https://code.claude.com/docs/en/authentication#log-in-with-multiple-accounts) support separate configuration directories. [Antigravity](https://antigravity.google/docs/install/) shares sign-in across local apps. Verify which account an integration uses before dispatching a task under a profile.

A proposed rule is to keep running tasks associated with their original profile and account when the user switches profiles. Application-level separation needs OS-level controls where strict file or credential isolation is required.

## Creative integrations

[ComfyUI’s API](https://docs.comfy.org/development/comfyui-server/comms_routes) accepts workflows and images, provides progress, and exposes node and model discovery. Imported workflows need their required models and custom nodes. Android can control a reachable server; direct on-device generation remains unverified.

[Recraft](https://www.recraft.ai/docs) provides SVG generation and tracing. [OpenAI](https://developers.openai.com/api/docs/guides/image-generation) provides image generation and editing. Provider capabilities and costs differ.

Blood documents raster import and export, SVG parsing, and CPU rendering. Editable vector paths and a full art editor need their own implementation. [VTracer](https://github.com/visioncortex/vtracer) is one option for tracing raster icons. Tracing does not reliably recover isolated objects or logical layers.

## Workspace extensibility

Blood provides UI components, desktop windows, canvas drawing, packages, native library integration, and early scripting support. The installed documentation does not establish a general restricted runtime for arbitrary generated extensions.

One proposed approach uses versioned workspace definitions for composition and a separate extension interface for new behavior. Keep project data independent of the workspace layout. Android limits dynamic code loading, so native extensions may need packaged builds or remote execution. [Android dynamic code guidance](https://developer.android.com/privacy-and-security/risks/dynamic-code-loading)

### Runtime and storage feasibility

Blood documents typed JSON and child-process streams. Its SQLite package holds an exclusive Windows writer lock until close, so one host-owned connection per open profile database is a candidate. An external Wasm runtime such as [Wasmtime](https://docs.wasmtime.dev/security.html) is another possible dependency. Neither Wasmtime nor wasm-ld was found on PATH.

Process isolation also requires control over file and network access. [Windows Job Objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects) can control worker lifetime and resources. File and network isolation needs a verified mechanism such as [AppContainer](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation).
