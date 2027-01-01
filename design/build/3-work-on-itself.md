# Step 3: safe to work on itself

Now Pip changes the app that Pip is running in. Make sure that can never leave us without a working app.

## What it does

- Gives each piece of work **its own copy** of the project, using a Git worktree. The project folder changes only when the person accepts the work.
- Adds a **Build** button that builds that copy into its own folder, shows the output as it runs, and lists errors so they can be sent to Pip with one press.
- Opens the new version **beside** the running one, with its own separate data, so trying it can't damage real conversations.
- Keeps the last version that worked, with an easy way to start it if the new one won't open.
- Shows a review at the end: keep the changes, send them back with a comment, or throw them away. See `design/designs/review-changes/`. A simple version is enough: keep or leave out whole files.
- Runs more than one conversation at once.

## It's done when

- Pip adds a small feature, the person tries it in the new version, keeps it, and switches over.
- Someone deliberately breaks the app in a copy, and gets back to a working version in under a minute.
