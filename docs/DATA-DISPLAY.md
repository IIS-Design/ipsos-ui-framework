# Tables and charts

Added in 0.10.0. These components reuse kit controls and tokens without new runtime
packages. They target small client-side prototype datasets, not server analytics engines.

## DataTable

DataTable<T> requires rows, columns, getRowId(row) and a meaningful label. Each column
has a unique id, header and getValue(row) returning a finite number or string. Optional
cell(row) customizes display while getValue remains the sorting key. sortable defaults
true; hideable defaults true. Set hideable=false for essential columns. Supply at least
one column and unique nonempty stable row IDs. Do not derive IDs from the current page.

initialPageSize supports 5, 10, 25 or 50 (default 5). Sorting and page-size changes reset
to page one; shrinking data clamps the displayed page. Sorting alternates ascending/
descending and updates aria-sort. Numeric keys sort numerically; text sorts in English
with natural numeric ordering. Hidden sorting columns clear sorting. At least one data
column remains visible. The table's horizontal wrapper handles narrow screens.

selectable defaults true. Selection stays across pages, sorting and visibility changes.
The header checkbox selects/deselects the current page only. Clear selection clears all
current records. IDs not in the current rows do not count as selected. Uncontrolled
selection lives inside the component; selectedIds plus onSelectionChange provide a
controlled form. Supplying selectedIds without a callback makes selection read-only.
Parent-owned rows define the selection scope; server paging would require another API.

Records, column definitions and services remain consumer-owned. The component does not
fetch data, filter, edit rows, export, virtualize or execute server bulk actions. Use
FilteredList for the existing search/filter composition, or extend deliberately.

## Charts

BarChart, LineChart and DonutChart share ChartProps: data ({label,value}[]), title,
optional description, valueLabel and formatValue(number). Charts are responsive SVG,
with named figures, text descriptions and View data tables. Native mark titles provide
supplementary pointer details; the data view is the reliable keyboard/text alternative.
No animated transitions, canvas, remote resources or charting package is involved.

Use a small single series, preferably at most 12 categories. Labels may truncate in
axis display; full labels and values remain in descriptions/data tables. Numbers must
be finite. Bar/line domains include zero and support negative values. Donut accepts
nonnegative values and reports an empty state for total zero. Invalid input displays
an explanatory state instead of a broken SVG. Supply meaningful units through valueLabel,
formatValue and description. Formatting must also accommodate intermediate axis values.

The donut uses the Ipsos primary plus a restrained supporting palette, with a text
legend and data table. Do not rely on color alone. Series overlays, stacked bars,
multiple axes, zoom, brush, live streaming and interactive legend filters are outside
this API. Very long labels/large values need consumer review for visual fit.

## Install

Use /r/data-table.json or /r/chart.json, or create a new full-kit project. Dependency
closures include local table/selection controls or helpers as needed. Read the complete
examples in src/examples/data-table.tsx and src/examples/chart.tsx. Use project:compare
before updating a customized consumer. Validate IDs, empty data, sorting/selection,
responsive overflow and chart labels in its actual context. See VALIDATION.md.
