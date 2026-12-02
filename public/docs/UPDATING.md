# Update a consumer

1. Read both repositories' instructions and the consumer's ui-kit.lock.json. Work
   on a clean branch or preserve unrelated changes without modifying them.
2. Run project:compare from the kit checkout against the consumer directory. Read
   COMPARING.md for statuses, dependency declarations and limits. The command is read-only
   and uses per-file hashes even for local snapshots.
   Resolve the recorded source commit and the target release to exact commits.
   If the baseline is missing or unavailable, audit existing files and establish
   provenance first. Do not treat all files as current or overwrite them.
3. Read CHANGELOG.md, docs/releases.json and migration notes after the baseline.
   Compare those Git revisions for every adopted component and transitive dependency.
4. Prepare a change list: relevant additions, fixes, breaking changes, impacted files,
   local overrides and proposed handling. Changes outside adopted scope may be skipped.
5. For each file, compare baseline upstream, current local and target upstream.
   Merge upstream changes while preserving intentional local adaptations. Review
   conflicts semantically; do not replace files merely because hashes differ.
6. Update dependencies, tokens and examples where required. A registry reinstallation
   alone is not an update strategy for customized source.
7. Run consumer checks and interface QA. Record checks actually run and open issues.
8. Update the manifest with target commit, upstream hashes, imported component list,
   merged/skipped changes and local adaptations. Record partial adoption explicitly;
   a top-level target version must not imply every file is updated.
9. Summarize the diff and commit/PR only within authorized scope. Deployment is a
   separate consumer operation. Keep the previous revision available for rollback.
