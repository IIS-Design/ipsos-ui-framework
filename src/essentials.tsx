import DataTableExample from "./examples/data-table";
import ChartExample from "./examples/chart";
import SiteNavigationExample from "./examples/site-navigation";
import AccordionExample from "./examples/accordion";
import SheetExample from "./examples/sheet";
import PageWidthExample from "./examples/page-width";
import SelectExample from "./examples/select";
import MultiSelectExample from "./examples/multi-select";
import DropdownMenuExample from "./examples/dropdown-menu";
import HorizontalPanelsExample from "./examples/horizontal-panels";
import TextareaExample from "./examples/textarea";
import LabelExample from "./examples/label";
import FieldExample from "./examples/field";
import TooltipExample from "./examples/tooltip";
import AlertExample from "./examples/alert";
import EmptyExample from "./examples/empty";
import SpinnerExample from "./examples/spinner";
import ProgressExample from "./examples/progress";
import PaginationExample from "./examples/pagination";
import ComboboxExample from "./examples/combobox";
import CalendarExample from "./examples/calendar";
import DatePickerExample from "./examples/date-picker";
export const essentialComponents = [
  [
    "data-table",
    "Data table",
    "Data display",
    "Sortable, selectable and paginated records with configurable columns.",
  ],
  [
    "chart",
    "Charts",
    "Data display",
    "Responsive bar, line and donut charts with readable data tables.",
  ],
  [
    "site-navigation",
    "Site navigation",
    "Navigation",
    "Grouped, collapsible links with an active page and modal mobile navigation.",
  ],
  [
    "sheet",
    "Sheet",
    "Overlays",
    "Edge-anchored modal panels with focus management and responsive scrolling.",
  ],
  [
    "accordion",
    "Accordion",
    "Layout",
    "Keyboard-accessible sections with single or multiple expansion.",
  ],
  [
    "page-width",
    "Page width",
    "Layout",
    "Toggle between standard and full page width with a saved preference.",
  ],
  [
    "textarea",
    "Textarea",
    "Forms",
    "Multiline text with the same flat treatment as other controls.",
  ],
  [
    "label",
    "Label",
    "Forms",
    "Visible labels connected to the controls they describe.",
  ],
  [
    "field",
    "Field",
    "Forms",
    "Compose labels, controls, help text and associated validation.",
  ],
  [
    "tooltip",
    "Tooltip",
    "Overlays",
    "Short supplementary explanations on hover or keyboard focus.",
  ],
  [
    "alert",
    "Alert",
    "Feedback",
    "Persistent information, success and error messages.",
  ],
  [
    "empty",
    "Empty",
    "Feedback",
    "Clear guidance when there is no content or no matching result.",
  ],
  [
    "spinner",
    "Spinner",
    "Feedback",
    "Labeled feedback while an operation is in progress.",
  ],
  [
    "progress",
    "Progress",
    "Feedback",
    "Communicate measurable progress or an indeterminate operation.",
  ],
  [
    "pagination",
    "Pagination",
    "Navigation",
    "Controlled page navigation with boundary handling.",
  ],
  [
    "combobox",
    "Combobox",
    "Forms",
    "Search and choose from a keyboard-accessible option list.",
  ],
  [
    "calendar",
    "Calendar",
    "Forms",
    "A styled DayPicker calendar with date and range selection.",
  ],
  [
    "date-picker",
    "Date picker",
    "Forms",
    "Single dates and draft date ranges with Apply, Cancel and Clear.",
  ],
  [
    "horizontal-panels",
    "Horizontal panels",
    "Layout",
    "Expandable side panels with a draggable divider, keyboard resizing and responsive stacking.",
  ],
  [
    "multi-select",
    "Multi-select",
    "Forms",
    "Immediate multiple selection, optional search, bulk selection and clear controls.",
  ],
] as const;
const demos = {
  "data-table": DataTableExample,
  chart: ChartExample,
  "site-navigation": SiteNavigationExample,
  sheet: SheetExample,
  accordion: AccordionExample,
  "page-width": PageWidthExample,
  select: SelectExample,
  "dropdown-menu": DropdownMenuExample,
  "multi-select": MultiSelectExample,
  "horizontal-panels": HorizontalPanelsExample,
  textarea: TextareaExample,
  label: LabelExample,
  field: FieldExample,
  tooltip: TooltipExample,
  alert: AlertExample,
  empty: EmptyExample,
  spinner: SpinnerExample,
  progress: ProgressExample,
  pagination: PaginationExample,
  combobox: ComboboxExample,
  calendar: CalendarExample,
  "date-picker": DatePickerExample,
};
export function isEssentialId(id: string): id is keyof typeof demos {
  return id in demos;
}
export function EssentialDemo({ id }: { id: keyof typeof demos }) {
  const Component = demos[id];
  return <Component />;
}
