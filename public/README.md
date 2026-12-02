# Ipsos UI Kit

A source-owned design system for Ipsos corporate sites and prototypes. React,
TypeScript, Tailwind CSS 4 and Radix primitives, starting from the actual UI in
`ipsos-supplier-site`. This repository does not modify that application.

## Start locally

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. `npm run check` generates the registry and
public docs, type-checks, builds the static catalog and checks distribution integrity.
`npm run build` outputs `dist/`; it can be hosted on a static host. Nothing is
published automatically. The current version is 0.10.0, prepared locally.

## For humans and AI agents

Start with [AGENTS.md](AGENTS.md). Canonical workflows are always in this repository,
and are copied into the catalog build for access without a Git checkout.

- [AI workflows](docs/AI-WORKFLOWS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Adopt the kit](docs/ADOPTING.md)
- [Update an existing project](docs/UPDATING.md)
- [Promote an improvement](docs/CONTRIBUTING.md)
- [Release and push](docs/RELEASING.md)
- [Essential component APIs](docs/ESSENTIALS.md)
- [Corporate blocks](docs/BLOCKS.md)
- [Page layout and new-project shell](docs/PAGE-LAYOUT.md)
- [Migrate to 0.5.0](docs/MIGRATING-0.5.md)
- [Tables and charts](docs/DATA-DISPLAY.md)
- [Reusable navigation](docs/NAVIGATION.md)
- [Sheet and Accordion](docs/DISCLOSURES.md)
- [Horizontal panels](docs/PANELS.md)
- [Selection controls](docs/SELECTION-CONTROLS.md)
- [Migrate to 0.4.0](docs/MIGRATING-0.4.md)
- [Migrate to 0.3.0](docs/MIGRATING-0.3.md)
- [Migrate to 0.2.0](docs/MIGRATING-0.2.md)
- [Component inventory](docs/COMPONENTS.md)
- [Changelog](CHANGELOG.md) and [machine-readable releases](docs/releases.json)

## Distribution

Consumers own their copied UI code. Use the generated shadcn registry through a
local or hosted catalog URL, or copy reviewed source following the adoption guide.
The full item includes 40 components and three blocks. It is `/r/ipsos-kit.json`; individual component items are `/r/button.json`,
etc. Each individual item includes its local dependencies, tokens and theme. Review
shared files before re-installing another item in an existing project.

A registry imports code; it does not subscribe projects to automatic updates. Each
consumer records an exact source baseline and deliberately integrates later changes.
There is no package publication, production deployment or remote Git setup yet.

## Create a project locally

Run `npm run project:create -- /absolute/path/to/new-project` from this checkout.
The destination must not exist. Then open it, run npm install and npm run dev.
The full kit, ApplicationShell, offline AI guides and file hashes are included.
See [Project template](docs/PROJECT-TEMPLATE.md).

## Review updates

Run `npm run project:compare -- /absolute/path/to/consumer` from this checkout.
The read-only report classifies upstream/local changes, additions and dependencies.
See [Comparison workflow](docs/COMPARING.md). It does not apply updates.

## Host under a subpath

The catalog uses relative asset and public-file URLs, supporting both `/` and a
mount such as `/ipsos-ui-framework/` without changing component source. Always use
the trailing slash; redirect the slashless URL at the proxy. Configure the reverse
proxy to strip `/ipsos-ui-framework` before forwarding requests to the static server,
which serves the contents of `dist/` at its root. Keep Publish Directory as `/dist`.
Installation commands shown in the catalog include its current mount path.
