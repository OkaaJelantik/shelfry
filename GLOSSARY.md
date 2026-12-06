# Shelfry

A desktop app for managing the agentic-coding resources a developer owns — Skills first,
MCP configs and design-template context later — and projecting them into the projects
(workspaces) that consume them. Bindings are filesystem state that agents already
understand, not a new agent protocol.

## Language

**Workspace**:
A project directory registered with shelfry by absolute path. It is the only unit an agent
can read from, and the only boundary in which Skills are enabled or disabled.
_Avoid_: Project, repo, target

**Library**:
The single application-owned directory tree at `~/shelfry` that holds fetched Skills and
the lock file for them. Imports land here; nothing is installed into a workspace until the
user applies it. Library is scoped to one resource kind: the Skills Library is the only one
that exists in v1, and a Templates Library is a sibling, not a section of it.
_Avoid_: Catalog, store, cache, Collection

**Library Item**:
One Skill held in the Library, identified by its Skill name, with the upstream source,
commit, content hash and security findings that produced it.
_Avoid_: Package, dependency, entry

**Install**:
The binding of one Library Item into one Workspace, as a symlink into the Library or, as a
fallback, a copy inside the workspace. An Install is enabled or disabled; a Workspace
without an Install cannot see the Skill.
_Avoid_: Deployment, activation, sync

**Mode**:
How an Install binds: `linked` (symlink to the Library, follows Library updates) or
`copied` (independent copy in the workspace, disabled by renaming `SKILL.md`).
_Avoid_: Method, method type, strategy

**Enabled**:
Whether an Install is currently visible to agents. Disabling a `linked` Install removes
its symlink; disabling a `copied` Install renames `SKILL.md` to `SKILL.mdDISABLED`.
The Install row survives either way.
_Avoid_: Active, on/off, paused

**Adopted**:
A Library Item that was already present in a Workspace before shelfry registered it and has
since been taken over by the Library. Until adopted it is shown as external. Never move a
skill into the Library without the user adopting that row explicitly.
_Avoid_: Imported, migrated, claimed

## Open questions

- Nothing blocks v1. Rollback of a Library update to an earlier commit is not modelled.
