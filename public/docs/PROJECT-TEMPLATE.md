# Create a new project

Added in 0.6.0. Create a standalone React + TypeScript + Vite project from this local
checkout. No GitHub repository or hosted catalog is needed. Node.js 22.12+ is required.

```sh
npm run project:create -- /absolute/path/to/new-project
```

The parent directory must exist and the destination must not exist. An optional
--name lowercase-project-name sets the npm name and width preference key. The command
never overwrites or merges an existing directory and does not install dependencies,
initialize Git, configure remotes or publish anything.

Open the generated directory and run:

```sh
npm install
npm run dev
```

Run npm run check before delivery. Keep the generated package-lock.json for reproducible
installs; subsequent installations can use npm ci. The initial npm install needs package
registry access. A failed generation can leave a partially created new directory;
inspect that directory before removing it or choosing another destination.

## Included by default

The complete kit's 40 components, three blocks and shared helpers/styles are copied
as editable source. The project has @ aliases, Tailwind 4/Vite integration, components.json,
ApplicationShell mounted once, project-specific width storage, Home/About hash navigation with grouped desktop/sidebar and mobile menu
and an English sample screen. The width toggle is hidden below md. No application backend,
authentication or routing library is included. Replace the sample with your application.

All canonical guides are copied into docs/ui-kit, including AGENTS.md, contracts,
update/contribution workflows, migration notes and release metadata. The generated
root AGENTS.md points to them. These instructions remain available without a running
catalog. Shiki and catalog code are excluded from project dependencies and source.

## Provenance and updates

ui-kit.lock.json records every imported source file and its SHA-256, the kit version,
blocks/components and documentation location. A clean Git source records its exact
commit; an unavailable or dirty Git source records an explicitly identified local
snapshot, aggregate hash and any known HEAD separately. A local path is a locator,
not proof that today's files still match the snapshot. No commit is invented.

For upgrades, compare against these recorded hashes and preserve consumer changes.
Read UPDATING.md before editing imported files and CONTRIBUTING.md before returning
an improvement. This generator establishes a baseline; it does not automatically merge
future updates. Dedicated comparison tooling remains separate roadmap work.

## Customizing the template

Project-owned scaffold files live in templates/react-vite; shared source is read from
the current canonical components, blocks, helpers and styles. The command does not
regenerate or modify the catalog registry. Keep the template generic,
English and free of supplier services. Check a generated project independently after
changing the template or generator; catalog compilation alone does not compile it.
