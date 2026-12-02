# Reusable navigation

Added in 0.9.0. SiteNavigation renders grouped links using kit Accordion sections.
MobileNavigation puts the same groups in a left Sheet. ApplicationShell can compose
both while retaining its custom header navigation slot and page-width controls.

## API

NavigationGroup has a unique id, label and items. Each item has a label, unique href
within its group and optional disabled. Pass groups and activeHref to SiteNavigation;
active links expose aria-current=page and the primary selected treatment. Matching is
exact; the consumer router determines the active href. Label defaults to Main navigation.
className and onNavigate(href) are optional. Callbacks are notification only and do not
prevent normal link navigation. Use valid application hrefs, not arbitrary script URLs.

Groups start expanded and can be collapsed with pointer or keyboard. Their open state
is local to the mount and not persisted. Disabled items are noninteractive text marked
aria-disabled; they are not a permissions system. Consumers own route guards and access.

MobileNavigation accepts groups, activeHref and label. It shows its trigger below lg
(64rem / 1024px), traps focus while open and restores focus on dismissal. Selecting a
link or changing activeHref closes it. Resizing into the desktop breakpoint closes an
open mobile menu. Its content scrolls within the viewport. No routing library is required.

## Application shell

```tsx
<ApplicationShell
  storageKey="project:full-width"
  activeHref="#home"
  navigationGroups={[
    { id: "workspace", label: "Workspace", items: [
      { label: "Home", href: "#home" },
      { label: "Projects", href: "#projects" },
    ] },
  ]}
>
  <h1>Workspace</h1>
</ApplicationShell>
```

Use activeHref from the router/current page, not a hardcoded value in production.
Desktop shows a 15rem sidebar beside content; below lg a menu trigger appears in the
header. New projects use this structure. Existing navigation props remain optional,
so previously mounted shells keep their header-slot composition unless groups are passed.
Full-width mode expands the complete layout while keeping gutters and sidebar reservation.

## Adoption and verification

Install /r/site-navigation.json or the full kit. The item includes Sheet, Accordion,
Button and their dependencies. Updating ApplicationShell requires these transitive
files; use project:compare before updating a consumer. Check active states, link routes,
keyboard group toggles, menu closing, focus return and narrow/desktop resizing. See
VALIDATION.md for actual coverage; UI checks are not a formal accessibility audit.
