import {
  essentialComponents,
  isEssentialId,
  EssentialDemo,
} from "./essentials";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { FieldError } from "@/components/ui/field-error";
import { PasswordInput } from "@/components/ui/password-input";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import {
  ChevronDown,
  Plus,
  Download,
  Check,
  MoreHorizontal,
} from "lucide-react";

export const components = [
  [
    "button",
    "Button",
    "Actions",
    "Clear, consistent actions with a deliberate hierarchy.",
  ],
  [
    "input",
    "Input",
    "Forms",
    "Flat, 40px fields for text, search, email and dates.",
  ],
  [
    "password-input",
    "Password input",
    "Forms",
    "A password field with an accessible visibility control.",
  ],
  [
    "select",
    "Select",
    "Forms",
    "A keyboard-accessible list of choices with an anchored overlay.",
  ],
  ["checkbox", "Checkbox", "Forms", "Choose one or more independent options."],
  ["switch", "Switch", "Forms", "Turn a setting on or off."],
  [
    "radio-group",
    "Radio group",
    "Forms",
    "Choose a single option from a related set.",
  ],
  [
    "field-error",
    "Field error",
    "Forms",
    "Inline validation feedback associated with a field.",
  ],
  [
    "badge",
    "Badge",
    "Data display",
    "Compact labels for statuses and metadata.",
  ],
  [
    "card",
    "Card",
    "Layout",
    "A flexible container for related content and actions.",
  ],
  [
    "table",
    "Table",
    "Data display",
    "Structured information with horizontal overflow support.",
  ],
  [
    "tabs",
    "Tabs",
    "Navigation",
    "Switch between related views with keyboard navigation.",
  ],
  [
    "breadcrumb",
    "Breadcrumb",
    "Navigation",
    "Show the current location within a hierarchy.",
  ],
  [
    "dialog",
    "Dialog",
    "Overlays",
    "Focus a task in a modal with a clear title and dismissal.",
  ],
  [
    "alert-dialog",
    "Alert dialog",
    "Overlays",
    "Confirm an action that needs an explicit decision.",
  ],
  [
    "popover",
    "Popover",
    "Overlays",
    "Contextual content anchored to its trigger.",
  ],
  [
    "dropdown-menu",
    "Dropdown menu",
    "Overlays",
    "A compact menu of contextual actions.",
  ],
  [
    "collapsible",
    "Collapsible",
    "Layout",
    "Reveal supporting content on demand.",
  ],
  [
    "separator",
    "Separator",
    "Layout",
    "Visually separate related groups of content.",
  ],
  [
    "skeleton",
    "Skeleton",
    "Feedback",
    "Reserve layout while content is loading.",
  ],
  ...essentialComponents,
] as const;
export type ComponentId = (typeof components)[number][0];
export const examples: Partial<Record<ComponentId, string>> = {
  button:
    '<Button>Save changes</Button>\n<Button variant="outline">Cancel</Button>\n<Button variant="success"><Check aria-hidden="true" />Approve</Button>\n<Button size="sm">Small</Button>\n<Button disabled>Unavailable</Button>',
  input:
    '<label htmlFor="email">Work email</label>\n<Input id="email" type="email" placeholder="name@ipsos.com" />',
  "password-input":
    '<label htmlFor="password">Password</label>\n<PasswordInput id="password" autoComplete="new-password" />',
  select:
    '<Select defaultValue="all">\n  <SelectTrigger aria-label="Market"><SelectValue /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value="all">All markets</SelectItem>\n    <SelectItem value="uk">United Kingdom</SelectItem>\n  </SelectContent>\n</Select>',
  checkbox:
    '<label className="flex items-center gap-2">\n  <Checkbox defaultChecked /> Include archived projects\n</label>',
  switch:
    '<label className="flex items-center gap-2">\n  <Switch defaultChecked /> Email notifications\n</label>',
  "radio-group":
    '<RadioGroup defaultValue="weekly" aria-label="Frequency">\n  <label><RadioGroupItem value="weekly" /> Weekly</label>\n  <label><RadioGroupItem value="monthly" /> Monthly</label>\n</RadioGroup>',
  "field-error":
    '<label htmlFor="invalid-email">Work email</label>\n<Input id="invalid-email" aria-invalid="true" aria-describedby="email-error" />\n<FieldError id="email-error">Enter a valid work email address.</FieldError>',
  badge:
    '<Badge>Active</Badge>\n<Badge variant="secondary">Pending</Badge>\n<Badge variant="outline">Draft</Badge>\n<Badge variant="destructive">Failed</Badge>',
  card: '<Card>\n  <CardHeader>\n    <CardTitle>Project overview</CardTitle>\n    <CardDescription>Keep your team aligned.</CardDescription>\n  </CardHeader>\n  <CardContent>All your project information in one place.</CardContent>\n  <CardFooter><Button variant="outline">View project</Button></CardFooter>\n</Card>',
  table:
    "<Table>\n  <TableCaption>Example projects</TableCaption>\n  <TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>\n  <TableBody><TableRow><TableCell>Brand tracking</TableCell><TableCell>Active</TableCell></TableRow></TableBody>\n</Table>",
  tabs: '<Tabs defaultValue="overview">\n  <TabsList variant="line">\n    <TabsTrigger value="overview">Overview</TabsTrigger>\n    <TabsTrigger value="activity">Activity</TabsTrigger>\n  </TabsList>\n  <TabsContent value="overview">Project overview</TabsContent>\n  <TabsContent value="activity">Recent activity</TabsContent>\n</Tabs>',
  breadcrumb:
    '<Breadcrumb><BreadcrumbList>\n  <BreadcrumbItem><BreadcrumbLink href="#overview">Home</BreadcrumbLink></BreadcrumbItem>\n  <BreadcrumbSeparator />\n  <BreadcrumbItem><BreadcrumbPage>Components</BreadcrumbPage></BreadcrumbItem>\n</BreadcrumbList></Breadcrumb>',
  dialog:
    'const [open, setOpen] = useState(false);\n\n<Button onClick={() => setOpen(true)}>Edit project</Button>\n<Dialog open={open} onOpenChange={setOpen}>\n  <DialogContent>\n    <DialogTitle>Edit project</DialogTitle>\n    <DialogDescription>Update the project name.</DialogDescription>\n    <label htmlFor="project-name">Project name</label>\n    <Input id="project-name" defaultValue="Brand tracking" />\n    <Button onClick={() => setOpen(false)}>Save changes</Button>\n  </DialogContent>\n</Dialog>',
  "alert-dialog":
    '<AlertDialog>\n  <AlertDialogTrigger asChild><Button variant="outline">Archive project</Button></AlertDialogTrigger>\n  <AlertDialogContent>\n    <AlertDialogHeader>\n      <AlertDialogTitle>Archive this project?</AlertDialogTitle>\n      <AlertDialogDescription>You can restore it later.</AlertDialogDescription>\n    </AlertDialogHeader>\n    <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Archive</AlertDialogAction></AlertDialogFooter>\n  </AlertDialogContent>\n</AlertDialog>',
  popover:
    '<Popover>\n  <PopoverTrigger asChild><Button variant="outline">Project details</Button></PopoverTrigger>\n  <PopoverContent><p>Brand tracking · Updated today</p></PopoverContent>\n</Popover>',
  "dropdown-menu":
    '<DropdownMenu>\n  <DropdownMenuTrigger asChild><Button variant="outline">Actions</Button></DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuItem onSelect={() => setMessage("Edit selected")}>Edit project</DropdownMenuItem>\n    <DropdownMenuItem onSelect={() => setMessage("Duplicate selected")}>Duplicate</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>',
  collapsible:
    '<Collapsible>\n  <CollapsibleTrigger asChild><Button variant="ghost">Show details</Button></CollapsibleTrigger>\n  <CollapsibleContent>Additional project information.</CollapsibleContent>\n</Collapsible>',
  separator:
    '<div>Project information</div>\n<Separator className="my-4" />\n<div>Team information</div>',
  skeleton:
    '<div role="status" aria-label="Loading project">\n  <Skeleton className="h-5 w-40" />\n  <Skeleton className="mt-3 h-4 w-64" />\n  <Skeleton className="mt-2 h-4 w-52" />\n</div>',
};
export function ProjectTable() {
  return (
    <Table>
      <TableCaption>Example project data</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Project</TableHead>
          <TableHead>Market</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Progress</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          ["Brand tracking", "United Kingdom", "Active", "72%"],
          ["Customer experience", "France", "Pending", "24%"],
          ["Market understanding", "Germany", "Draft", "0%"],
        ].map(([name, market, status, progress]) => (
          <TableRow key={name}>
            <TableCell className="font-medium">{name}</TableCell>
            <TableCell>{market}</TableCell>
            <TableCell>
              <Badge
                variant={
                  status === "Active"
                    ? "default"
                    : status === "Pending"
                      ? "secondary"
                      : "outline"
                }
              >
                {status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">{progress}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
export function Demo({ id }: { id: ComponentId }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const dialogTrigger = useRef<HTMLButtonElement>(null);
  if (isEssentialId(id)) return <EssentialDemo id={id} />;
  switch (id) {
    case "button":
      return (
        <div className="flex flex-wrap items-center gap-3">
          <Button>
            <Plus size={16} aria-hidden="true" />
            Create project
          </Button>
          <Button variant="outline">
            <Download size={16} aria-hidden="true" />
            Export
          </Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="success">
            <Check size={16} aria-hidden="true" />
            Approve
          </Button>
          <Button disabled>Unavailable</Button>
          <Button size="sm">Small</Button>
          <Button size="xs">Compact</Button>
        </div>
      );
    case "input":
      return (
        <div className="form-demo">
          <label htmlFor="demo-email">
            Work email
            <Input id="demo-email" type="email" placeholder="name@ipsos.com" />
          </label>
          <label htmlFor="demo-date">
            Start date
            <Input id="demo-date" type="date" />
          </label>
          <label htmlFor="disabled-input">
            Disabled
            <Input id="disabled-input" disabled placeholder="Unavailable" />
          </label>
        </div>
      );
    case "password-input":
      return (
        <label className="field" htmlFor="demo-password">
          Password
          <PasswordInput
            id="demo-password"
            placeholder="Enter your password"
            autoComplete="new-password"
          />
        </label>
      );
    case "checkbox":
      return (
        <div className="space-y-4">
          <label className="choice">
            <Checkbox defaultChecked />
            Include archived projects
          </label>
          <label className="choice">
            <Checkbox />
            Send a copy to my team
          </label>
          <label className="choice text-muted-foreground">
            <Checkbox disabled />
            Unavailable option
          </label>
        </div>
      );
    case "switch":
      return (
        <div className="space-y-4">
          <label className="choice">
            <Switch defaultChecked />
            Email notifications
          </label>
          <label className="choice">
            <Switch />
            Weekly summary
          </label>
        </div>
      );
    case "radio-group":
      return (
        <RadioGroup defaultValue="weekly" aria-label="Report frequency">
          <label className="choice">
            <RadioGroupItem value="weekly" />
            Weekly
          </label>
          <label className="choice">
            <RadioGroupItem value="monthly" />
            Monthly
          </label>
        </RadioGroup>
      );
    case "field-error":
      return (
        <div className="field">
          <label htmlFor="invalid-email">Work email</label>
          <Input
            id="invalid-email"
            defaultValue="name@"
            aria-invalid="true"
            aria-describedby="email-error"
          />
          <FieldError id="email-error">
            Enter a valid work email address.
          </FieldError>
        </div>
      );
    case "badge":
      return (
        <div className="flex flex-wrap gap-3">
          <Badge>Active</Badge>
          <Badge variant="secondary">Pending</Badge>
          <Badge variant="outline">Draft</Badge>
          <Badge variant="destructive">Failed</Badge>
        </div>
      );
    case "card":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Project overview</CardTitle>
            <CardDescription>Keep your team aligned.</CardDescription>
          </CardHeader>
          <CardContent>All your project information in one place.</CardContent>
          <CardFooter>
            <Button
              variant="outline"
              onClick={() => setMessage("Project selected")}
            >
              View project
            </Button>
          </CardFooter>
          <span className="px-6" role="status">
            {message}
          </span>
        </Card>
      );
    case "table":
      return (
        <div className="w-full">
          <ProjectTable />
        </div>
      );
    case "tabs":
      return (
        <Tabs defaultValue="overview" className="w-full">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="pt-5">
            Your project summary and key information.
          </TabsContent>
          <TabsContent value="activity" className="pt-5">
            No recent activity. Changes will appear here.
          </TabsContent>
          <TabsContent value="settings" className="pt-5">
            <label className="choice">
              <Switch />
              Enable email updates
            </label>
          </TabsContent>
        </Tabs>
      );
    case "breadcrumb":
      return (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#overview">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );
    case "dialog":
      return (
        <>
          <Button
            ref={dialogTrigger}
            variant="outline"
            onClick={() => setOpen(true)}
          >
            Edit project
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                dialogTrigger.current?.focus();
              }}
            >
              <DialogTitle className="text-lg font-semibold">
                Edit project
              </DialogTitle>
              <DialogDescription className="mt-2 mb-5 text-muted-foreground">
                Update the project name. This is a local demonstration.
              </DialogDescription>
              <label className="field" htmlFor="dialog-name">
                Project name
                <Input id="dialog-name" defaultValue="Brand tracking" />
              </label>
              <Button
                className="mt-5"
                onClick={() => {
                  setOpen(false);
                  setMessage("Example changes saved.");
                }}
              >
                Save changes
              </Button>
            </DialogContent>
          </Dialog>
          <span role="status">{message}</span>
        </>
      );
    case "alert-dialog":
      return (
        <div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Archive project</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Archive this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  You can restore it later. This example does not change any
                  project data.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => setMessage("Example project archived.")}
                >
                  Archive
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <p role="status" className="mt-3">
            {message}
          </p>
        </div>
      );
    case "popover":
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Project details</Button>
          </PopoverTrigger>
          <PopoverContent>
            <p className="font-semibold">Brand tracking</p>
            <p className="mt-2 text-muted-foreground">
              United Kingdom · Updated today
            </p>
          </PopoverContent>
        </Popover>
      );
    case "collapsible":
      return (
        <Collapsible>
          <CollapsibleTrigger asChild>
            <Button variant="ghost">
              Project details
              <ChevronDown size={16} aria-hidden="true" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="p-4 text-muted-foreground">
            Supporting details for Brand tracking. Keep primary information
            visible.
          </CollapsibleContent>
        </Collapsible>
      );
    case "separator":
      return (
        <div className="w-64">
          Project information
          <Separator className="my-4" />
          Team information
        </div>
      );
    case "skeleton":
      return (
        <div role="status" aria-label="Loading project" className="space-y-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-64" />
          <Skeleton className="h-4 w-52" />
        </div>
      );
  }
}
