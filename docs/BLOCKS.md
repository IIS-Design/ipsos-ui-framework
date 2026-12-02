# Corporate blocks

Added in 0.2.0. Blocks are optional compositions of kit primitives, distributed as
separate registry items and included in ipsos-kit. They preserve the light Ipsos
foundation and do not depend on Next.js or business services.

## List with filters

Source: src/components/blocks/filtered-list.tsx. Registry: /r/filtered-list.json.

FilteredList accepts records (ListRecord[]), optional title and optional pageSize
(default 5). ListRecord has id, name, market and status (Active, Pending or Draft).
IDs must be unique. This is an example record contract; adapt it for the domain.

The block supports case-insensitive name/market search, status selection, ascending
or descending name order, page navigation, result announcements and empty results.
Changing search, status or sort resets the page. Clearing filters resets the page.
A shrinking dataset clamps the displayed page. Multiple instances use unique field ids.

Use it for small client-side prototype datasets. Large datasets require application-
owned server filtering/paging. It does not provide permissions, row editing, exports,
selection, network requests or persistence. Those features can be composed separately.

## Edit form

Source: src/components/blocks/edit-form.tsx. Registry: /r/edit-form.json.

EditForm accepts initialValues ({ name, email, notes }), onSave (async callback) and
optional title. initialValues are read on mount. To edit a different record, remount
with a different React key. To refresh the same record externally, deliberately remount
or adapt the state lifecycle; incoming props do not silently overwrite a dirty form.

Name and email are required. Demonstration validation checks a non-empty trimmed
name and basic email shape, associates errors and focuses the first invalid field.
The application must still validate on the server. No form library is required.

Save is disabled until values change. While saving, fields are disabled and a labeled
spinner is shown. Resolved onSave calls establish a new baseline and show success;
rejected calls preserve edits and show a retry message. Reset changes restores the
last successful baseline. The host page owns navigation warnings and cancellation of
in-flight requests. Errors are generic to avoid exposing backend details.

The catalog save callback only simulates latency and optional failure. Nothing is
stored or transmitted. Replace it with the consumer's service before claiming an
integration exists. Avoid logging real form data in production.

## Install and adopt

Use the same process as ADOPTING.md with the item's URL. The registry includes all
local primitive dependencies, semantic theme files and compatible runtime dependency
ranges. Blocks install under src/components/blocks. Customized source must be reviewed
before any reinstall. Record blocks and their dependent files in ui-kit.lock.json.

## Application shell (0.5.0)

ApplicationShell is the default starting composition for new projects. It includes
a header with the page-width toggle and a shared responsive content width.
Install /r/application-shell.json independently or use the full kit. Read
PAGE-LAYOUT.md for its API and mount it once around application routes.
