# Migrate to 0.5.0

This additive release includes PageWidthProvider, PageWidthToggle, PageWidthContent
and ApplicationShell. Existing component APIs are unchanged; no new runtime dependency.

For new projects, use ApplicationShell from the start, outside the router's page
content, with a unique storageKey. For an existing shell, install /r/page-width.json
and deliberately wire its provider, header toggle and width-bound containers. See
PAGE-LAYOUT.md. Installing the source does not change existing consumer layouts.
Do not migrate the supplier's storage key automatically: the kit uses a generic key
and each consuming project should provide its own.

Catalog-only changes: AI entry moves to the footer, sidebar sections collapse,
the panel preview width simulation is removed, and the left panel example wraps its
header/body together so the separator reaches the top and the trigger precedes the title.
Resize the browser/container to check responsive panel stacking.

Review local shell and shared Button customizations before adoption. Record new files,
source revision and hashes in ui-kit.lock.json. Existing projects are not updated automatically.
