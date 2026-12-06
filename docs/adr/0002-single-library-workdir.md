# One working directory for the whole Library, with skills-lock.json as the hash source

The Library is a single `npx skills` working directory (`~/shelfry/.agents/skills` plus
`~/shelfry/skills-lock.json`) rather than a content-addressed tree of versions. The CLI
already records `commit`, `computedHash` and `skillPath` per skill there, and
`skills list --json` reports `tracked`, `modified` or `missing` against that lock, so
re-hashing and version layering would duplicate a source of truth that exists. Workspace
symlinks therefore point at a stable path and follow updates automatically, and rollback to
an earlier version is not offered; reintroduce `library/<id>/<hash>/` layering only when a
workspace needs to pin one.
