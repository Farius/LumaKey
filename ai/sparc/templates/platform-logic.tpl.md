## META

name: platform-logic.tpl.md
type: template
for: PLATFORM-LOGIC.md
updated: 2026-12-17 01:05:00 UTC+00:00
version: 1.3

## USE

`PLATFORM-LOGIC.md` is the live contract for platform-wide rules.

Recommended path:

```txt
<docs-root>/PLATFORM-LOGIC.md
```

It is used when a rule applies across applications or overrides an individual
application contract.

For projects with multiple applications, `PLATFORM-LOGIC.md` is shared and
created once. App-level contracts defer to it on platform concerns.

`PLATFORM-LOGIC.md` describes global invariants.

It does not describe one app's internal behavior unless that behavior is a
platform rule.

## RULES

`PLATFORM-LOGIC.md` must describe platform-level truth only.

### May Contain

It may contain:

- global invariants;
- security rules;
- authentication rules;
- billing rules;
- shared data rules;
- API rules;
- persistence rules;
- cross-application constraints;
- the project runtime mode declaration (`runtime_mode`).

### Must Not Contain

It must not contain:

- app-specific feature details;
- folder maps;
- one-off implementation notes;
- task lists;
- TODOs;
- runtime orchestration;
- agent coordination rules.

Platform rules override app-level `LOGIC.md` when there is a conflict.

Conflicts or unknown precedence must be listed in `GAPS`.

### Binding File

A repository that belongs to a platform owned elsewhere may hold a binding
`PLATFORM-LOGIC.md` instead of a second copy of the platform rules. Its `META`
declares:

```txt
kind: binding file
upstream: <owner>/<repo>/<path to the canonical PLATFORM-LOGIC.md>
upstream_version: <version of that file this binding was last aligned to>
```

The binding keeps only the local additions and the rules it narrows. The
upstream file stays canonical. When the upstream version moves, the binding is
re-aligned and `upstream_version` updated (SPARC-X01).

### Project Rules

A platform may list machine-checkable project rules under a heading named
`Checked Rules`, each with an identifier `<PROJECT>-R<NN>`, one sentence of
rule text and the section that owns the rule. The check itself is execution
territory (SPARC Conformance, Project Rules).

### Runtime Mode

`PLATFORM-LOGIC.md` may declare the project runtime mode inside `## CURRENT`:

```txt
runtime_mode: production
runtime_mode: debug
```

Allowed values are `production` and `debug`.

`production` is the default. If the runtime mode is missing, unclear, or
invalid, agents must assume `production`.

`debug` only permits execution layers to write their own debug-only
diagnostics inside their own territory, when their own rules declare the
diagnostic artifact. It does not permit diagnostics inside the mapped
documentation root.

## EXAMPLE

```md
# PLATFORM-LOGIC.md

## META

platform: example-platform
updated: 2026-05-25 00:00:00 UTC+00:00
version: 1.0

## PURPOSE

Global platform behavior and invariants.

## CURRENT

### Invariants

- Authentication is centralized.
- Application APIs must not trust client-provided user identifiers.
- Billing events must be recorded before user-visible entitlement changes.

### Runtime Mode

runtime_mode: production

### Overrides

Platform authentication rules override app-level permission shortcuts.

## GAPS

None.
```
