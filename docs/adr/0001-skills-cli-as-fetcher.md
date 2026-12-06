# Manage Skill bindings in the app; use the skills CLI only as a fetcher

Shelfry imports Skills by running `npx skills add` with the Library as the working directory,
then creates and removes workspace symlinks itself. The CLI is a fetcher, not an installer,
because it has exactly one injection hook — `--agent` — and no `--dir`, so any target it
writes to is chosen by a hardcoded per-agent table, not by us. It also deletes through
symlinks: a `skills remove` in a workspace pointed at the Library would remove Library
contents. Owning the link means disable is a single `unlink`, update is a Library-only
operation, and no destructive CLI command ever runs against a workspace.
