# Delivery validation

## Catalog subpath hosting — December 2, 2026

- Fixed root-relative asset, public-document and registry URLs after a deployed
  catalog under `/ipsos-ui-framework/` returned HTML referencing `/assets/`.
- npm run check passed TypeScript, the production build and all 17 tests.
- A local production build rendered in a browser at both `/` and
  `/ipsos-ui-framework/`. Button usage showed a subpath-prefixed CLI command,
  source/documentation links retained the prefix and Enter activated Source code.
  Captured browser error logs were empty during this sample.
- Mobile layout was not rechecked; this change adjusts URLs without changing layout.
  Production proxy routing remains to be verified after redeployment.
- No reusable component or registry payload source changes.


## Version 0.10.0 — December 1, 2026

Status: prepared locally. Existing applications remain unchanged.

- npm run check passed TypeScript, production catalog build and 17 checks. New helper
  checks cover numeric/text ordering, page-only bulk selection preserving off-page IDs,
  signed/zero chart domains and invalid/nonfinite/donut-negative input handling.
- Browser selected five rows, navigated to another page and retained the five selections.
  Responses sorted descending (1500, 1375, 1250, 1125, 1000). Hid Market through the
  checkbox menu, changed to ten rows per page and cleared selection successfully.
- Bar, line and donut examples rendered with SVG descriptions. Opened the donut data
  view and verified Active 12, Pending 6, Draft 3, total 21 and text legend.
- At a measured 390px viewport, the document remained 390px. DataTable's 489px content
  stayed within a 308px scrolling wrapper. All three chart SVGs measured 274px wide.
  Captured browser error logs returned none during the sampled narrow review.
- Independent installs initially exposed a helper/component basename collision in CLI
  import rewriting; distinct -utils helper names correct it. A concurrent documentation
  check also exposed project generation rewriting public output; generation now reads
  canonical source directly and does not modify that output. Subsequent kit checks passed.
- After the fix, shadcn CLI 4.23.1 separately installed and compiled DataTable and charts;
  a third independent consumer installed the full kit and compiled all complete examples.

The checks do not cover physical devices, large datasets, server operations, multi-series
visualizations or a formal accessibility audit. Native SVG title tooltips are supplemental;
View data provides the text/keyboard alternative. No consumer migration or deployment.

## Version 0.9.0 — December 1, 2026

Status: prepared locally. Existing consumers and supplier remain unchanged.

- npm run check passed TypeScript, production catalog build and 15 checks, including
  generator inventory for 38 components and source/registry integrity.
- Official shadcn CLI 4.23.1 installed the full kit into a fresh consumer and compiled
  all complete examples, including grouped/mobile navigation and ApplicationShell.
- Generated a new navigation-enabled starter in a separate temporary directory; npm
  installation and its own TypeScript/Vite production check passed independently.
- Completed the previously blocked mobile review on a fresh visible browser surface.
  At a measured 300px by 649px viewport, the right Sheet occupied 300px by approximately
  649px without document overflow. Typed a draft, opened its nested selector and chose
  Pending, then dismissed the panel using its close button.
- At the same narrow width, Accordion retained Research scope while opening Schedule.
  SiteNavigation opened in its mobile Sheet, collapsed Resources and navigated to
  Projects; the menu closed and document scrollWidth remained 300px.
- At a measured 1280px desktop viewport, ApplicationShell displayed the sidebar and
  marked Overview as current. Workspace collapsed on click and reopened with Enter.
  The document width remained 1280px. A screenshot records the integrated shell.

These checks resolve the narrow-viewport limitation recorded for 0.8.0. They do not
cover physical virtual keyboards, touch devices or a formal accessibility audit.
Tables/charts remain outside this addition while their scope is being confirmed.


## Version 0.8.0 — December 1, 2026

Status: prepared locally. Existing consumers and supplier remain unchanged.

- npm run check passed TypeScript, production catalog build and 15 existing checks,
  including registry source/dependency integrity and 37-component starter inventory.
- shadcn CLI 4.23.1 independently installed and compiled Sheet and Accordion separately.
  A third temporary consumer installed the full kit and compiled all complete examples.
- Accordion: Enter opened Team and permissions and closed Project overview in single
  mode. Schedule opened while Research scope remained open in multiple mode. Home
  moved focus to the first enabled trigger; the disabled item remained unavailable.
- Sheet: opened all four edge placements. The right panel opened with focus in Draft
  note. Selected Pending through a nested Select, dismissed with Escape and observed
  focus return to Open project panel. Reopening retained the parent-controlled note.
- Measured the right sheet at 1280px by 720px: panel bounds x=832..1280, height 720px,
  and document width remained 1280px. Sampled browser error logs returned none.

The requested mobile viewport override did not take effect on the temporary review
surface; measurements remained 1280px. Therefore mobile/virtual-keyboard behavior is
not claimed as verified for this addition. Source uses bounded viewport widths and
scrolling; a real narrow-browser follow-up remains required. No formal accessibility
audit, physical-device check, production deployment or consumer migration was performed.

## Version 0.7.0 — December 1, 2026

Status: prepared locally. Comparison is read-only; no consumer migration performed.

- npm run check passed the catalog production build, TypeScript and 15 checks.
- Comparison fixtures exercised current, upstream-only, local-only, merge-required,
  already-matches-target, local-missing, upstream-removed and invalid baseline states.
  They also checked transitive additions, missing/different package declarations,
  unchanged consumer content/manifest, missing baseline refusal, path escape and
  escaping-symlink refusal.
- Ran the report against the independently generated 0.6.0 starter. It reported 45
  current imported files, no additions and no unresolved local imports against 0.7.0.
  This demonstrates that a version change alone does not imply source-file changes.
- No network, registry regeneration, dependency installation, manifest write or source
  replacement is performed by the comparison command.

The report classifies hashes, not semantic merge compatibility. Baseline content recovery,
lockfile/version solving and automatic merges are outside this command. both-missing is
implemented but was not separately exercised in the fixture suite. No new browser behavior
was introduced; the new catalog comparison-guide link was compiled but not browser-audited.

## Version 0.6.0 — December 1, 2026

Status: prepared locally. GitHub and hosting remain deferred by the user.

- npm run check passed the production catalog build and 13 checks. The new generator
  check verifies every imported file hash, full component/block counts, offline guides,
  project-specific storage key and refusal to overwrite an existing directory.
- Generated a separate project in a temporary directory; npm install completed and its
  npm run check independently passed TypeScript and Vite production compilation.
- Browser checked Home/About navigation, width toggle and preference after reload.
- At a measured 390px viewport, document scrollWidth was 390px and the width toggle
  was hidden. The Home link restored the sample home screen. No captured browser errors
  were returned during the sampled check. The owned temporary preview server was stopped.
- The snapshot manifest correctly reported a local baseline rather than inventing a
  source commit. Generated project dependencies exclude Shiki/catalog tools.

No backend integration, physical-device test, formal accessibility audit, Git remote,
publication or automatic upgrade merge was performed. The initial package installation
needs npm access; the generator itself uses local source and does not install packages.

## Catalog tabs and code highlighting follow-up — December 1, 2026

- Component and block Preview tabs contain demos only. Browser checks on Button and
  FilteredList confirmed installation/guides move to Usage example; Source code
  exposes the registry source link.
- Shiki 4.6.0 is a catalog-only development dependency, loaded through selected grammar
  modules with the JavaScript engine and GitHub light theme. No registry source imports it.
- Browser inspection observed 58 colored token spans across five syntax colors in the
  Button usage tab. Copy changed its label to Copied; OS clipboard round-trip content
  was not independently verified. Copy continues to use the original source string.
- At a measured 300px width, the tab row initially widened the document to 312px.
  After bounding the tab row and enabling internal scrolling, document width was 300px.
- npm run check passed all 12 existing checks, TypeScript and the production build.
  No new consumer dependency or primitive API is introduced. This follow-up does not
  claim a full browser/language matrix or a formal accessibility audit.

## Version 0.5.0 — December 1, 2026

Status: prepared locally. Supplier and existing consumer applications remain unchanged.

### Checks performed

- npm run check passed TypeScript, the production build and all 12 existing checks.
  Distribution checks cover exact source, dependency closure, inventory and public docs.
- At a measured 1613px desktop viewport, the catalog main changed from 1100px to
  approximately 1367px (the remaining space beside navigation), with no document overflow.
- Reload retained full width. Space restored standard width; another open tab updated
  immediately. A separately keyed Page width preview changed without changing the
  catalog setting. Enter toggled the ApplicationShell example's independent preference.
- At a measured 433px by 937px viewport, Page width and Application shell pages had
  document scrollWidth equal to 433px. The header toggle remained available and changed
  its pressed state. Captured browser error logs returned no errors in the sampled review.
- The starter composition and complete examples compile as part of the catalog.
- Official shadcn CLI 4.23.1 installed application-shell into a clean temporary consumer;
  the mounted shell, dependent primitives and theme compiled independently. A second
  clean consumer installed ipsos-kit and compiled all complete examples. Initial sandbox
  attempts could not access localhost; reruns with the required network access passed.
  Inherited use-client notices and the full-example chunk-size advisory are non-fatal.

### Limits

Storage-denied fallback and server hydration were reviewed in source but not exercised
in a browser with storage blocked or in a server-rendered framework. No physical-device,
formal accessibility audit, hosting, consumer migration or publication was performed.

## Catalog follow-up — December 1, 2026

Removed the panel width simulation field and moved the AI contributor link to the
footer. All five sidebar sections now use native details/summary disclosures.
Browser checks confirmed Components collapses on click and reopens with Enter;
hidden links leave the accessibility tree. npm run check passed all 12 checks.
The supplier page-width toggle was inspected read-only; the user subsequently confirmed
width behavior. Its adoption is covered by the 0.5.0 checks below.

## Version 0.4.0 — December 1, 2026

Status: prepared locally. Existing consumer applications remain unchanged.

### Automated and independent consumer checks

- npm run check: TypeScript, production catalog build and 12 checks (six distribution,
  four selection-helper and two panel-sizing checks).
- Selection tests cover case/accent-insensitive filtering, immutable toggles, disabled
  options, filtered bulk changes, preservation outside a filter and clearing enabled choices.
- shadcn 4.23.1 installed multi-select alone in a fresh temporary React/Vite consumer;
  its helpers, Checkbox and Input resolved and the consumer compiled successfully.
- A separate fresh consumer installed ipsos-kit and compiled all complete examples.
- Registry checks verify source equality and transitive files, including the new helper;
  standalone MultiSelect does not pull in cmdk or the calendar dependency.

### Browser checks

- Select: grouped choices, disabled items, selected check, opaque white popup and width
  matching the trigger. ArrowDown/Enter committed Pending and returned trigger focus.
- A long option wrapped, and a long list scrolled in a bounded viewport. End moved to
  Example market 24. Small control and invalid/disabled examples are available in source.
- MultiSelect: Space and checkboxes changed values immediately while remaining open;
  arrow keys moved focus between choices. Opening without search focused the first choice.
- Search: selected France, filtered Germany and selected visible choices; France persisted.
  Deselect visible removed only the filtered choice. Empty results preserved selections.
  Clear removed enabled choices and retained usable focus; reopening reset the query.
- Inside a dialog, Select, Combobox and MultiSelect opened above the modal, committed
  values and returned focus. Escape closed the child popup without closing the dialog;
  closing the dialog returned focus to its launch button.
- DropdownMenu: checkbox preference stayed open; radio Compact committed and closed.
- Both panel configuration fields now use kit Select instead of native browser lists.
- At a measured 433px by 937px viewport, MultiSelect's popup was approximately 351px
  wide, bounded between x=41 and x=392, with no internal horizontal overflow. Searched
  France and selected it while keeping the popup open. The single Select popup stayed
  within the same horizontal bounds; End/Enter selected Example market 24.
- Document scrollWidth equaled innerWidth (433px) in the sampled mobile selector checks.
  The selection guide rendered its comparison as a table. No captured browser errors
  were returned at the end of the mobile review.

### Limits

This is desktop-browser responsive QA, not a physical touch-device or cross-browser
certification. No formal accessibility audit, remote-option loading, virtualization,
production deployment or consumer migration was performed. Inherited use-client
bundler notices and the full-example consumer's chunk-size advisory remain non-fatal.

## Version 0.3.0 — December 1, 2026

Status: prepared locally. Supplier source remains unchanged.

### Automated and independent consumer checks

- npm run check: TypeScript, production catalog build and seven checks (five
  distribution checks and two sizing-boundary unit tests).
- Numeric checks cover the smallest valid split width, the 55% maximum, main-content
  and divider reservation, oversized/negative requests, shrinking parents and NaN.
- shadcn 4.23.1 installed horizontal-panels in a fresh temporary project. A minimal
  composition of all three panel exports compiled independently with the CSS module
  and sizing helper resolved. No unrelated example controls were installed.
- A separate fresh consumer installed ipsos-kit and compiled all complete examples,
  including both panel variants and the existing two corporate blocks.
- Registry checks verify CSS-module targeting through @ui/, transitive Button/helper
  files, exact source payloads, compatible runtime dependencies and deduplicated paths.

### Browser checks

- At a measured 1641px viewport, exercised the right split panel in a roughly 930px
  container. Typed a draft note, collapsed and reopened; the draft remained.
- Home set the separator to 280px; ArrowLeft increased it to 296px; Shift+ArrowLeft
  increased it to 336px; End reached the measured maximum of 511px.
- Enter collapsed from the separator and returned focus to the main trigger.
- Double-click reset to 340px. Pointer dragging enlarged the panel to 417px; dragging
  to the right edge collapsed it. Reopening restored 417px and the draft note.
- Switched to the left Project variant and exercised collapse and expand.
- Selected the 640px embedded layout while keeping the wide viewport: regions stacked,
  and resize/toggle controls disappeared; returning to full width restored split mode.
- At a measured 433px by 937px mobile viewport, the right panel stacked below main
  content and the left panel stacked above it. Supporting inputs stayed available;
  collapse and drag controls were absent. Document scrollWidth matched innerWidth.
- Verified the component source tab exposes its CSS module. Mobile browser error logs
  returned no captured errors during the sampled check.

### Limits

No physical touch-device test, formal accessibility audit, exhaustive breakpoint/
nested-panel matrix, server integration or production deployment was performed.
The example's native width selector changes available demo space only; the component
itself measures its actual container. Requested viewport presets are not the evidence:
the measured CSS dimensions above account for the browser surface scaling.

## Version 0.2.0 — December 1, 2026

Status: prepared locally. Existing applications are unchanged.

### Automated and independent consumer checks

- npm run check: TypeScript, production catalog build and four distribution checks.
- Registry entries match canonical source, include transitive local files, declare
  component-specific version ranges and keep the release inventory synchronized.
- Official shadcn CLI 4.23.1 installed ipsos-kit into an independent temporary React/
  Vite project. The consumer compiled every new example and both blocks successfully.
  The check explicitly verifies the theme file, not just component file existence.
- The installation check is reproducible through scripts/verify-consumer.mjs. The
  overwrite flag is confined to its newly created disposable directory; never apply
  it blindly to an existing customized consumer.

### Browser interaction checks

- Combobox: searched France and selected it with Enter; selected text updated.
- Date range: committed December 8–12, changed the draft and canceled; the committed
  range remained unchanged. Verified visible calendar actions with a sticky footer.
- Single date: ArrowRight moved focus from December 1 to December 2; Enter selected
  the date and returned to the trigger.
- Tooltip: keyboard Tab focus displayed the supplementary description.
- Progress: advanced the example from 40% to 60%.
- Filtered list: changed pages, searched to an empty state, filtered Active records
  and toggled name sorting. Filtering reset the page and disabled boundary controls.
- Edit form: blank-name validation focused the invalid field; a simulated failed
  save preserved edits; retry succeeded and cleared the dirty state.
- Browser console returned no captured error messages during the final check.

### Limits

- At the initial review, the narrow viewport override did not affect the existing
  tab. This limitation was resolved in the mobile follow-up below by opening a fresh
  tab and measuring its actual viewport.
- No formal accessibility audit, exhaustive interaction suite, real server save,
  cross-browser test or production deployment was performed.
- Compatible 0.1.0 primitive APIs and theme defaults remain unchanged. The old browser
  checks below are historical evidence, not a claim to have re-audited every old control.
- Inherited use-client bundler notices and the catalog chunk-size advisory remain
  non-fatal. Client boundaries stay in distributed source for supported consumers.

## Mobile follow-up — December 1, 2026

Reviewed the existing 0.2.0 UI without changing component implementations. The browser
surface scaled the requested viewport, so the measured CSS sizes below are the evidence,
rather than the requested preset names. A newly opened tab enabled the mobile layout.

### Measured layout coverage

- At 333px wide by 721px high, all 12 new essential component pages and both corporate
  block pages had document scrollWidth equal to innerWidth (333px). The calendar and
  date-range popover were also visually inspected at this width.
- At 416px wide by 902px high, the filtered-list table stayed inside its own horizontal
  overflow wrapper (334px client width, 345px content width), with no document overflow.
- Overview, component index, colors/tokens, typography, installation and AI workflows
  were additionally checked at 416px; all had document width equal to viewport width.

### Interactions exercised

- Opened mobile navigation, searched for Combobox and followed the result; navigation closed.
- Opened the market selector, searched France and selected the result.
- Selected December 8–12 in the date-range picker and applied the range; the trigger updated.
- Submitted a blank project name and verified focus moved to the invalid field.
- Simulated a failed form save, verified edits were retained, then retried successfully;
  the dirty state cleared and save/reset actions disabled.
- Changed list page, searched to an empty result and cleared filters to restore records.
- Captured browser error logs at the end of the check: none returned.

No functional or document-width defects were observed in this sample, so no source UI
fix was introduced solely for this review. This is desktop-browser responsive QA;
physical touch devices, virtual-keyboard behavior, mobile Safari/Chrome differences,
landscape layouts and a formal accessibility audit remain outside the performed checks.

## Historical 0.1.0 verification

Review date: December 1, 2026. Version: 0.1.0, prepared locally.

## Automated checks

- npm run check: TypeScript check, production build and three distribution integrity tests.
- Registry files match canonical source and include local component dependencies.
- Canonical AI guides are copied unchanged into the static site output.
- Release component inventory and package version agree.
- npm installation audit reported zero known vulnerabilities at installation time.

## Browser checks

- Reviewed the catalog in wide and narrow responsive layouts.
- Navigated from sidebar to component pages and inspected the source-code tab.
- Opened Select, chose France and verified the updated value.
- Opened Dialog, dismissed with Escape and verified focus returned to its trigger.
- Opened mobile navigation, searched for password and selected Password input.
- Checked the browser console: no captured error messages during the session.

## Boundaries

- No automated accessibility audit or exhaustive interaction matrix was performed.
- shadcn CLI installation into a separate consumer has not been exercised; generated
  registry source and transitive dependencies were checked directly.
- Supplier and dashboard were not changed or migrated.
- No Git repository/remote, version tag, GitHub release or hosted deployment was created.
- The Vite build reports inherited use-client directives ignored for the client catalog
  and a catalog bundle above its advisory chunk-size threshold. The build succeeds;
  directives remain in distributed source for React server-component consumers.
