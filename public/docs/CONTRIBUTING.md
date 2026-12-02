# Promote a UI improvement

1. Read AGENTS.md and establish the consumer's source baseline.
2. Explain the problem and capture the actual consumer diff. Identify a generic
   behavior, variant or pattern. Exclude business rules, private data and branding exceptions.
3. Compare with the current framework: the improvement may already exist upstream.
4. Implement the smallest reusable change. Prefer explicit optional variants over
   changing defaults for one application's needs. Preserve existing public APIs where possible.
5. Add or update a catalog preview and usage example. Document exports, dependencies,
   states, accessibility responsibilities and compatibility implications.
6. Add an Unreleased changelog entry with changed paths and migration instructions.
   Update docs/releases.json using the same pending status. Do not invent a release date.
7. Run npm run check, relevant interaction checks and the originating consumer's
   integration checks when accessible. Record what was and was not verified.
8. Prepare a focused commit or PR with problem, behavior, migration and validation.
   Follow RELEASING.md before tagging or pushing. Never push to a consumer as an
   implied side effect of updating the framework.
