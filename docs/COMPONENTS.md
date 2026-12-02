# Component inventory

Initial extraction from the local supplier UI on December 1, 2026. Source files here
are canonical; the supplier is no longer a build dependency. This is not an upstream
shadcn API guarantee. All components use the light theme and the shared cn utility.

| Component      | Named exports                                                                                                                                                                                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| alert-dialog   | `AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogMedia`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogTitle`, `AlertDialogTrigger` |
| badge          | `Badge`, `ViewCountBadge`, `badgeVariants`                                                                                                                                                                                                                 |
| breadcrumb     | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`                                                                                                                          |
| button         | `Button`, `buttonVariants`                                                                                                                                                                                                                                 |
| card           | `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardAction`, `CardDescription`, `CardContent`                                                                                                                                                            |
| checkbox       | `Checkbox`                                                                                                                                                                                                                                                 |
| collapsible    | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`                                                                                                                                                                                                  |
| dialog         | `Dialog`, `DialogTitle`, `DialogDescription`, `DialogContent`                                                                                                                                                                                              |
| dropdown-menu  | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSeparator`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`                         |
| field-error    | `FieldError`                                                                                                                                                                                                                                               |
| input          | `Input`                                                                                                                                                                                                                                                    |
| password-input | `PasswordInput`                                                                                                                                                                                                                                            |
| popover        | `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverAnchor`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`                                                                                                                                      |
| radio-group    | `RadioGroup`, `RadioGroupItem`                                                                                                                                                                                                                             |
| select         | `Select`, `SelectContent`, `SelectGroup`, `SelectItem`, `SelectLabel`, `SelectScrollDownButton`, `SelectScrollUpButton`, `SelectSeparator`, `SelectTrigger`, `SelectValue`                                                                                 |
| separator      | `Separator`                                                                                                                                                                                                                                                |
| skeleton       | `Skeleton`                                                                                                                                                                                                                                                 |
| switch         | `Switch`                                                                                                                                                                                                                                                   |
| table          | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`                                                                                                                                                   |
| tabs           | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants`                                                                                                                                                                                       |

## Added in 0.2.0

| Component   | Named exports                                                    |
| ----------- | ---------------------------------------------------------------- |
| alert       | `Alert`, `AlertTitle`, `AlertDescription`                        |
| calendar    | `Calendar`                                                       |
| combobox    | `Combobox`                                                       |
| date-picker | `DatePicker`, `DateRangePicker`                                  |
| empty       | `Empty`, `EmptyTitle`, `EmptyDescription`                        |
| field       | `Field`, `FieldDescription`, `FieldGroup`                        |
| label       | `Label`                                                          |
| pagination  | `Pagination`                                                     |
| progress    | `Progress`                                                       |
| spinner     | `Spinner`                                                        |
| textarea    | `Textarea`                                                       |
| tooltip     | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` |

## Added in 0.3.0

| Component         | Named exports                                                          |
| ----------------- | ---------------------------------------------------------------------- |
| horizontal-panels | `HorizontalPanels`, `HorizontalPanelTrigger`, `HorizontalPanelContent` |

See PANELS.md for its CSS-module dependency, sizing helper and responsive behavior.

## Added in 0.4.0

| Component    | Named exports |
| ------------ | ------------- |
| multi-select | `MultiSelect` |

See SELECTION-CONTROLS.md for the single/multiple/search matrix and shared conventions.

## Integration responsibilities

- Forms need visible labels, associated errors and appropriate autocomplete.
- Dialogs and alert dialogs need meaningful titles/descriptions; Radix provides focus behavior.
- Tabs need distinct values and matching content. Use line or default list variants.
- Tables are presentation primitives; filtering, sorting, paging and data fetching belong to consumers.
- Buttons support default, success, outline and ghost; sizes default, sm and xs.
- Input type=date remains native. Calendar, DatePicker and DateRangePicker are now available as optional components. Read ESSENTIALS.md.
- Collapsible content is optional supporting information, never the only route to a required action.
- Overlay animation utilities inherited from the supplier may be inactive without an animation plugin.
  Functional behavior does not depend on those utilities. No animation plugin is required.

## Added in 0.5.0

| Component | Named exports |
| --------- | ------------- |
| page-width | `PageWidthProvider`, `PageWidthToggle`, `PageWidthContent` |

See PAGE-LAYOUT.md for the default ApplicationShell block and saved preferences.

## Added in 0.8.0

| Component | Named exports |
| --------- | ------------- |
| sheet | `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription` |
| accordion | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` |

Read DISCLOSURES.md for accessibility and integration contracts.

## Added in 0.9.0

| Component | Named exports |
| --------- | ------------- |
| site-navigation | `SiteNavigation`, `MobileNavigation`, `NavigationGroup`, `SiteNavigationProps` |

See NAVIGATION.md for grouped links and ApplicationShell integration.

## Added in 0.10.0

| Component | Named exports |
| --------- | ------------- |
| data-table | `DataTable`, `DataTableColumn` |
| chart | `BarChart`, `LineChart`, `DonutChart`, `ChartProps`, `ChartDatum` |

Read DATA-DISPLAY.md for supported datasets and state ownership.
