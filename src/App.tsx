import type { ThemedToken } from "shiki";
import type { CodeLanguage } from "./catalog/highlight";
import { PageWidthToggle } from "@/components/ui/page-width";
import ApplicationShellExample from "./examples/application-shell";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { blockEntries, FilteredListDemo, EditFormDemo } from "./blocks";
import { useEffect, useState, type ReactNode } from "react";
import {
  Search,
  Menu,
  X,
  Copy,
  Check,
  BookOpen,
  Box,
  SlidersHorizontal,
  ExternalLink,
  Code2,
} from "lucide-react";
import {
  components,
  Demo,
  examples,
  ProjectTable,
  type ComponentId,
} from "./catalog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import pkg from "../package.json";
const raw = import.meta.glob("./components/ui/*", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const docs = import.meta.glob("../docs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const changelog = import.meta.glob("../CHANGELOG.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const completeExamples = import.meta.glob("./examples/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const blockSources = import.meta.glob("./components/blocks/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const usageImports: Partial<Record<ComponentId, string>> = {
  card: "Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter",
  table:
    "Table, TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell",
  tabs: "Tabs, TabsList, TabsTrigger, TabsContent",
  select: "Select, SelectTrigger, SelectValue, SelectContent, SelectItem",
  "radio-group": "RadioGroup, RadioGroupItem",
  dialog: "Dialog, DialogContent, DialogTitle, DialogDescription",
  "alert-dialog":
    "AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction",
  popover: "Popover, PopoverTrigger, PopoverContent",
  "dropdown-menu":
    "DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem",
  collapsible: "Collapsible, CollapsibleTrigger, CollapsibleContent",
  breadcrumb:
    "Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage",
};
const guidePages = [
  ["comparing", "Compare updates", "COMPARING.md"],
  ["project-template", "Project template", "PROJECT-TEMPLATE.md"],
  ["page-layout", "Page layout", "PAGE-LAYOUT.md"],
  ["getting-started", "Getting started", "ADOPTING.md"],
  ["ai-workflows", "AI workflows", "AI-WORKFLOWS.md"],
  ["updating", "Update a project", "UPDATING.md"],
  ["contributing", "Contribute improvements", "CONTRIBUTING.md"],
  ["releasing", "Release & push", "RELEASING.md"],
  ["architecture", "Architecture", "ARCHITECTURE.md"],
  ["roadmap", "Roadmap", "ROADMAP.md"],
  ["selection-controls", "Selection controls", "SELECTION-CONTROLS.md"],
] as const;
const tokens = [
  ["Background", "#f8fafc", "background"],
  ["Foreground", "#172033", "foreground"],
  ["Primary", "#174ea6", "primary"],
  ["Card", "#ffffff", "card"],
  ["Muted", "#eef2f7", "muted"],
  ["Muted foreground", "#536176", "muted-foreground"],
  ["Border", "#d8dee8", "border"],
  ["Input", "#b8c3d2", "input"],
  ["Destructive", "#be123c", "destructive"],
];
function CopyButton({
  text,
  label = "Copy code",
}: {
  text: string;
  label?: string;
}) {
  const [state, setState] = useState("");
  return (
    <button
      className="copy-button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("Copied");
        } catch {
          setState("Copy unavailable");
        }
        setTimeout(() => setState(""), 2200);
      }}
      aria-label={state || label}
    >
      {state === "Copied" ? <Check size={14} /> : <Copy size={14} />}
      <span aria-live="polite">{state || label}</span>
    </button>
  );
}
function Code({ children, language }: { children: string; language?: string }) {
  const lang: CodeLanguage =
    language === "css"
      ? "css"
      : language === "json"
        ? "json"
        : language === "html"
          ? "html"
          : ["sh", "shell", "bash"].includes(language || "") ||
              /^\s*(npx|npm|git)\s/.test(children)
            ? "bash"
            : "tsx";
  const [highlighted, setHighlighted] = useState<{
    code: string;
    lang: CodeLanguage;
    lines: ThemedToken[][];
  } | null>(null);
  useEffect(() => {
    let active = true;
    import("./catalog/highlight")
      .then(({ highlightCode }) => highlightCode(children, lang))
      .then((lines) => {
        if (active) setHighlighted({ code: children, lang, lines });
      })
      .catch(() => {
        if (active) setHighlighted(null);
      });
    return () => {
      active = false;
    };
  }, [children, lang]);
  const lines =
    highlighted?.code === children && highlighted.lang === lang
      ? highlighted.lines
      : null;
  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span className="code-language">
          {lang === "bash" ? "Shell" : lang.toUpperCase()}
        </span>
        <CopyButton text={children} />
      </div>
      <pre tabIndex={0} aria-label={`${lang.toUpperCase()} code`}>
        <code>
          {lines
            ? lines.map((line, i) => (
                <span className="code-line" key={i}>
                  {line.map((token, j) => (
                    <span key={j} style={{ color: token.color }}>
                      {token.content}
                    </span>
                  ))}
                  {i < lines.length - 1 ? "\n" : ""}
                </span>
              ))
            : children}
        </code>
      </pre>
    </div>
  );
}

function Header({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-intro">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </div>
  );
}
function MarkdownTable({ text }: { text: string }) {
  const rows = text
    .trim()
    .split("\n")
    .map((row) =>
      row
        .trim()
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((cell) => cell.trim()),
    );
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {rows[0].map((cell, i) => (
            <TableHead key={i}>{cell}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.slice(2).map((row, i) => (
          <TableRow key={i}>
            {row.map((cell, j) => (
              <TableCell key={j}>{cell}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
function Markdown({ text }: { text: string }) {
  return (
    <article className="guide-text">
      {text.split(/(```[\s\S]*?```)/g).map((part, i) =>
        part.startsWith("```") ? (
          <Code key={i} language={part.match(/^```([^\n]*)/)?.[1].trim()}>
            {part
              .replace(/^```[^\n]*\n/, "")
              .replace(/```$/, "")
              .trimEnd()}
          </Code>
        ) : (
          <div key={i} className="markdown-prose">
            {part
              .split(/\n\n/)
              .filter(Boolean)
              .map((p, j) =>
                p.startsWith("|") ? (
                  <MarkdownTable key={j} text={p} />
                ) : p.startsWith("# ") ? null : p.startsWith("## ") ? (
                  <h2 key={j}>{p.slice(3)}</h2>
                ) : (
                  <p key={j}>{p}</p>
                ),
              )}
          </div>
        ),
      )}
    </article>
  );
}
export default function App() {
  const [page, setPage] = useState(
    () => decodeURIComponent(location.hash.slice(1)) || "overview",
  );
  const [search, setSearch] = useState("");
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const update = () => {
      if (location.hash === "#main-content") return;
      setPage(decodeURIComponent(location.hash.slice(1)) || "overview");
      setMobile(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const selected = components.find((c) => c[0] === page);
  const block = blockEntries.find((b) => b[0] === page);
  const guide = guidePages.find((g) => g[0] === page);
  const nav = (id: string, label: string) => (
    <a
      key={id}
      href={`#${id}`}
      className={page === id ? "active" : ""}
      aria-current={page === id ? "page" : undefined}
    >
      {label}
      {id === "ai-workflows" && <span className="nav-tag">AI</span>}
    </a>
  );
  const matches = components.filter((c) =>
    c.join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="topbar">
        <button
          className="mobile-toggle"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          aria-controls="catalog-sidebar"
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <a href="#overview" className="brand">
          <strong>Ipsos UI Kit</strong>
        </a>
        <nav aria-label="Top navigation" className="top-links">
          <a href="#overview">Documentation</a>
          <a href="#components">Components</a>
          <a href="#changelog">Changelog</a>
        </nav>
        <div className="top-meta">
          <span className="version">v{pkg.version}</span>
          <PageWidthToggle />
        </div>
      </header>
      <aside
        id="catalog-sidebar"
        className={`sidebar ${mobile ? "is-open" : ""}`}
      >
        <div className="sidebar-scroll">
          <label className="sidebar-search">
            <Search size={15} />
            <input
              aria-label="Search components"
              placeholder="Find a component…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          {search ? (
            <div className="nav-group">
              <h2>Search results · {matches.length}</h2>
              {matches.map((c) => nav(c[0], c[1]))}
              {!matches.length && (
                <p className="search-empty">No matching components.</p>
              )}
            </div>
          ) : (
            <>
              <details className="nav-group" open>
                <summary>Get started</summary>
                {nav("overview", "Introduction")}
                {nav("getting-started", "Installation")}
                {nav("project-template", "Project template")}
                {nav("architecture", "Architecture")}
                {nav("page-layout", "Page layout")}
                {nav("selection-controls", "Selection controls")}
                {nav("ai-workflows", "AI workflows")}
              </details>
              <details className="nav-group" open>
                <summary>Foundations</summary>
                {nav("foundations", "Colors & tokens")}
                {nav("typography", "Typography & spacing")}
              </details>
              <details className="nav-group" open>
                <summary>
                  Components <span>{components.length}</span>
                </summary>
                {nav("components", "All components")}
                {components.map((c) => nav(c[0], c[1]))}
              </details>
              <details className="nav-group" open>
                <summary>
                  Blocks <span>{blockEntries.length}</span>
                </summary>
                {blockEntries.map((b) => nav(b[0], b[1]))}
              </details>
              <details className="nav-group" open>
                <summary>Workflows</summary>
                {nav("roadmap", "Roadmap")}
                {nav("updating", "Update a project")}
                {nav("comparing", "Compare updates")}
                {nav("contributing", "Contribute improvements")}
                {nav("releasing", "Release & push")}
                {nav("changelog", "Changelog")}
              </details>
            </>
          )}
        </div>
        <div className="sidebar-footer">
          <span className="footer-icon">
            <BookOpen size={16} />
          </span>
          <div>
            Built for Ipsos<span>Shared foundations. Your code.</span>
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <main id="main-content" tabIndex={-1}>
          <div className="breadcrumbs">
            <span>Documentation</span>
            <span>/</span>
            <span>
              {selected?.[1] ||
                guide?.[1] ||
                block?.[1] ||
                (
                  {
                    overview: "Introduction",
                    components: "Components",
                    foundations: "Colors & tokens",
                    typography: "Typography & spacing",
                    changelog: "Changelog",
                  } as Record<string, string>
                )[page] ||
                "Page not found"}
            </span>
          </div>
          {page === "overview" ? (
            <>
              <Header
                eyebrow="THE IPSOS DESIGN FOUNDATION"
                title="Consistent by design."
                description="A shared UI foundation for Ipsos corporate sites and prototypes. Explore React components, start with the application shell, and own the source in each project."
              >
                <div className="intro-actions">
                  <Button asChild>
                    <a href="#getting-started">Start building</a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="#components">Explore components</a>
                  </Button>
                  <span>React · Tailwind CSS · Radix</span>
                </div>
              </Header>
              <div className="intro-strip">
                <span>
                  <Box size={16} />
                  {components.length} components
                </span>
                <span>
                  <SlidersHorizontal size={16} />
                  Ipsos foundations
                </span>
                <span>
                  <Code2 size={16} />
                  Source you own
                </span>
                <a href="#changelog">
                  Prepared locally{" "}
                  <Badge variant="outline">v{pkg.version}</Badge>
                </a>
              </div>
              <section className="section">
                <h2>Start with the shared foundation.</h2>
                <p className="muted my-3">
                  New projects use ApplicationShell with standard/full page
                  width, a saved preference and a width toggle hidden on mobile.
                  Choose Select, Combobox or MultiSelect for the selection
                  behavior you need. Each project owns its source; upgrades are
                  reviewed and applied manually.
                </p>
                <div className="doc-links">
                  <a href="#page-layout">Page layout and starter shell</a>
                  <a href="#selection-controls">Selection control guide</a>
                  <a href="#ai-workflows">Work with an AI agent</a>
                </div>
              </section>
              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Familiar pieces. Better together.</h2>
                    <p>
                      Real components, ready to explore. Every example below is
                      interactive.
                    </p>
                  </div>
                  <a href="#components" className="text-link">
                    View all components
                  </a>
                </div>
                <div className="showcase-grid">
                  <div className="showcase-panel">
                    <div className="panel-overline">ACTIONS</div>
                    <h3>Make the next step clear.</h3>
                    <div className="showcase-buttons">
                      <Demo id="button" />
                    </div>
                    <a className="quiet-link" href="#button">
                      Button documentation
                    </a>
                  </div>
                  <div className="showcase-panel form-panel">
                    <div className="panel-overline">FORM CONTROLS</div>
                    <h3>The details, taken care of.</h3>
                    <label className="field" htmlFor="overview-email">
                      Work email
                      <Input
                        id="overview-email"
                        type="email"
                        placeholder="name@ipsos.com"
                      />
                    </label>
                    <label className="choice mt-5">
                      <Switch defaultChecked />
                      Receive project updates
                    </label>
                    <a className="quiet-link" href="#input">
                      Explore form controls
                    </a>
                  </div>
                  <div className="showcase-panel table-panel">
                    <div className="panel-heading">
                      <div>
                        <div className="panel-overline">DATA DISPLAY</div>
                        <h3>A little clarity goes a long way.</h3>
                      </div>
                      <Badge variant="outline">Example projects</Badge>
                    </div>
                    <ProjectTable />
                  </div>
                </div>
              </section>
              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Start with a complete pattern.</h2>
                    <p>
                      Corporate blocks with working interactions and clear
                      integration contracts.
                    </p>
                  </div>
                </div>
                <div className="component-grid">
                  {blockEntries.map(([id, title, description]) => (
                    <a key={id} href={`#${id}`} className="component-card">
                      <h2>{title}</h2>
                      <p>{description}</p>
                      <span className="quiet-link">Explore block</span>
                    </a>
                  ))}
                </div>
              </section>
              <div className="workflow-callout">
                <span className="callout-icon">
                  <Code2 size={24} />
                </span>
                <div>
                  <h3>Made for people. Readable by AI.</h3>
                  <p>
                    Adopt the kit, preserve your changes, and bring improvements
                    back. The workflow lives alongside the code.
                  </p>
                </div>
                <Button variant="outline" asChild>
                  <a href="#ai-workflows">Read the AI guide</a>
                </Button>
              </div>
            </>
          ) : block ? (
            <>
              <Header
                eyebrow="CORPORATE BLOCKS"
                title={block[1]}
                description={block[2]}
              />
              <div className="component-meta">
                <Badge variant="outline">Composable pattern</Badge>
                <span>Local demonstration · v{pkg.version}</span>
              </div>
              <Tabs defaultValue="preview" key={page}>
                <TabsList variant="line">
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="usage">Usage example</TabsTrigger>
                  <TabsTrigger value="source">Source code</TabsTrigger>
                </TabsList>
                <TabsContent value="preview">
                  <div className="rounded-lg border p-5 sm:p-8">
                    {block[0] === "application-shell" ? (
                      <ApplicationShellExample />
                    ) : block[0] === "filtered-list" ? (
                      <FilteredListDemo />
                    ) : (
                      <EditFormDemo />
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="source">
                  <div className="doc-links">
                    <a
                      href={`${import.meta.env.BASE_URL}r/${block[0]}.json`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Registry source <ExternalLink size={13} />
                    </a>
                  </div>
                  <Code>
                    {blockSources[`./components/blocks/${block[0]}.tsx`]}
                  </Code>
                </TabsContent>
                <TabsContent value="usage">
                  <section className="section">
                    <h2>Installation</h2>
                    <Code>{`npx shadcn@latest add ${new URL(`${import.meta.env.BASE_URL}r/${block[0]}.json`, location.href).href}`}</Code>
                    <div className="doc-links">
                      <a href="#page-layout">Page layout guide</a>
                      <a
                        href={`${import.meta.env.BASE_URL}docs/BLOCKS.md`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Block contracts and integration notes
                      </a>
                      <a href="#getting-started">Installation guide</a>
                    </div>
                  </section>
                  <h2 className="mb-4 text-lg font-semibold">Usage example</h2>
                  <Code>
                    {block[0] === "application-shell"
                      ? completeExamples["./examples/application-shell.tsx"]
                      : block[0] === "filtered-list"
                        ? 'import { FilteredList } from "@/components/blocks/filtered-list";\n\nexport default function ProjectsPage() {\n  return <FilteredList records={[{id: "1", name: "Brand tracking", market: "United Kingdom", status: "Active"}]} />;\n}'
                        : 'import { EditForm } from "@/components/blocks/edit-form";\n\nexport default function EditPage() {\n  return <EditForm initialValues={{name: "Brand tracking", email: "team@example.com", notes: ""}} onSave={async (values) => {\n    // Replace with an application-owned request. Throw on failure.\n    console.log(values);\n  }} />;\n}'}
                  </Code>
                </TabsContent>
              </Tabs>
            </>
          ) : selected ? (
            <>
              <Header
                eyebrow={selected[2].toUpperCase()}
                title={selected[1]}
                description={selected[3]}
              />
              <div className="component-meta">
                <Badge variant="outline">React</Badge>
                <Badge variant="outline">Light theme</Badge>
                <span>Source-owned · v{pkg.version}</span>
              </div>
              <Tabs defaultValue="preview" key={page}>
                <TabsList variant="line">
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="example">Usage example</TabsTrigger>
                  <TabsTrigger value="source">Source code</TabsTrigger>
                </TabsList>
                <TabsContent value="preview">
                  <div
                    className={`preview-canvas ${selected[0] === "horizontal-panels" ? "panel-preview" : ""}`}
                  >
                    <div className="preview-label">INTERACTIVE PREVIEW</div>
                    <Demo id={selected[0]} />
                  </div>
                </TabsContent>
                <TabsContent value="example">
                  <section className="section">
                    <h2>Installation</h2>
                    <Code>{`npx shadcn@latest add ${new URL(`${import.meta.env.BASE_URL}r/${selected[0]}.json`, location.href).href}`}</Code>
                    <div className="doc-links">
                      <a href="#getting-started">Full installation guide</a>
                      {[
                        "select",
                        "combobox",
                        "multi-select",
                        "dropdown-menu",
                      ].includes(selected[0]) && (
                        <a href="#selection-controls">
                          Selection control guide
                        </a>
                      )}
                      {["sheet", "accordion"].includes(selected[0]) && (
                        <a
                          href={`${import.meta.env.BASE_URL}docs/DISCLOSURES.md`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Sheet and Accordion contracts
                        </a>
                      )}
                      {selected[0] === "horizontal-panels" && (
                        <a
                          href={`${import.meta.env.BASE_URL}docs/PANELS.md`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Panel API and keyboard controls
                        </a>
                      )}
                      <a
                        href={`${import.meta.env.BASE_URL}docs/ESSENTIALS.md`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Essential component contracts
                      </a>
                    </div>
                  </section>
                  <h2 className="mb-4 text-lg font-semibold">Usage example</h2>
                  <Code>
                    {completeExamples[`./examples/${selected[0]}.tsx`] ||
                      `import { ${usageImports[selected[0]] || selected[1].replace(/\s+(\w)/g, (_, c: string) => c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase())} } from "@/components/ui/${selected[0]}";\n\n${examples[selected[0]]}`}
                  </Code>
                  <p className="muted mt-3">
                    New component examples are complete modules. Legacy examples
                    are JSX for a React component body. Import supporting
                    Button, Input, icons or useState when referenced. See Source
                    code for the full API.
                  </p>
                </TabsContent>
                <TabsContent value="source">
                  <div className="doc-links">
                    <a
                      href={`${import.meta.env.BASE_URL}r/${selected[0]}.json`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Registry source <ExternalLink size={13} />
                    </a>
                  </div>
                  <Code>{raw[`./components/ui/${selected[0]}.tsx`]}</Code>
                  {["sheet", "accordion"].includes(selected[0]) && (
                    <a
                      href={`${import.meta.env.BASE_URL}docs/DISCLOSURES.md`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Sheet and Accordion contracts
                    </a>
                  )}
                  {selected[0] === "horizontal-panels" && (
                    <>
                      <h2 className="mt-6 text-lg font-semibold">CSS module</h2>
                      <Code language="css">
                        {raw["./components/ui/horizontal-panels.module.css"]}
                      </Code>
                    </>
                  )}
                </TabsContent>
              </Tabs>
            </>
          ) : page === "components" ? (
            <>
              <Header
                eyebrow="THE BUILDING BLOCKS"
                title="Components"
                description="Small, purposeful pieces for corporate interfaces. Explore the live preview, inspect the source, and make them your own."
              />
              <div className="component-grid">
                {components.map(([id, name, group, description]) => (
                  <a href={`#${id}`} className="component-card" key={id}>
                    <div className="component-card-icon">
                      <Box size={20} />
                      <span>{group}</span>
                    </div>
                    <h2>{name}</h2>
                    <p>{description}</p>
                    <span className="quiet-link">View component</span>
                  </a>
                ))}
              </div>
            </>
          ) : page === "foundations" ? (
            <>
              <Header
                eyebrow="FOUNDATIONS"
                title="Color with purpose."
                description="The supplier portal palette, extracted into semantic CSS variables. One light theme, a shared visual language."
              />
              <div className="token-grid">
                {tokens.map(([name, value, token]) => (
                  <div className="token-card" key={token}>
                    <div className="swatch" style={{ background: value }} />
                    <div>
                      <strong>{name}</strong>
                      <span>{value}</span>
                    </div>
                  </div>
                ))}
              </div>
              <section className="section">
                <h2>Use semantic tokens</h2>
                <p className="muted my-3">
                  Choose the role, rather than repeating a hex value. Tailwind
                  classes map to the same tokens.
                </p>
                <Code>
                  {
                    '<div className="bg-card text-card-foreground border border-border">\n  <p className="text-muted-foreground">Supporting information</p>\n</div>\n\n/* Framework-independent CSS */\n.panel { background: var(--card); color: var(--foreground); }'
                  }
                </Code>
                <a
                  className="text-link"
                  href={`${import.meta.env.BASE_URL}r/ipsos-kit.json`}
                >
                  Inspect all source tokens and mappings
                </a>
              </section>
            </>
          ) : page === "typography" ? (
            <>
              <Header
                eyebrow="FOUNDATIONS"
                title="A clear, familiar rhythm."
                description="Arial and Helvetica keep corporate interfaces practical. Type and spacing support hierarchy without unnecessary decoration."
              />
              <section className="type-specimen">
                <span className="panel-overline">FONT FAMILY</span>
                <div className="type-large">Aa Bb Cc 0123</div>
                <p>Arial, Helvetica, sans-serif</p>
                {[
                  ["Page heading", "24px / 600", "Project overview"],
                  ["Section heading", "18px / 600", "Recent activity"],
                  [
                    "Body & controls",
                    "14px / 400",
                    "Everything your team needs to move forward.",
                  ],
                  ["Supporting text", "12px / 400", "Last updated today"],
                ].map(([name, size, text], i) => (
                  <div className="type-row" key={name}>
                    <div>
                      <strong>{name}</strong>
                      <span>{size}</span>
                    </div>
                    <p
                      style={{
                        fontSize: [24, 18, 14, 12][i],
                        fontWeight: i < 2 ? 600 : 400,
                      }}
                    >
                      {text}
                    </p>
                  </div>
                ))}
              </section>
              <section className="section">
                <h2>Spacing & controls</h2>
                <p className="muted my-3">
                  Common spacing values; existing components also use
                  intermediate values.
                </p>
                <div className="spacing-list">
                  {[4, 8, 12, 16, 24, 32, 48].map((n) => (
                    <div key={n}>
                      <span>{n}px</span>
                      <div style={{ width: n * 3 }} />
                    </div>
                  ))}
                </div>
                <p className="muted mt-5">
                  Form controls use a shared 40px height. Button sizes are
                  default, sm and xs. Focus is visible; motion respects
                  reduced-motion preferences.
                </p>
              </section>
            </>
          ) : guide ? (
            <>
              <Header
                eyebrow="GUIDES & WORKFLOWS"
                title={guide[1]}
                description="Practical instructions, versioned with the source. Available to every contributor and AI agent."
              />
              <div className="doc-links">
                <a
                  href={`${import.meta.env.BASE_URL}docs/${guide[2]}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read raw Markdown <ExternalLink size={13} />
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}AGENTS.md`}
                  target="_blank"
                  rel="noreferrer"
                >
                  AI instructions
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}docs/consumer-manifest.example.json`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Consumer manifest
                </a>
              </div>
              <Markdown text={docs[`../docs/${guide[2]}`]} />
            </>
          ) : page === "changelog" ? (
            <>
              <Header
                eyebrow="KEEPING TRACK"
                title="What’s changed."
                description="A readable history for people. Explicit versions and changed paths for AI-assisted updates."
              />
              <div className="release-label">
                <Badge>v{pkg.version}</Badge>
                <span>December 1, 2026</span>
                <Badge variant="outline">Prepared locally</Badge>
              </div>
              <Markdown text={changelog["../CHANGELOG.md"]} />
              <div className="doc-links">
                <a
                  href={`${import.meta.env.BASE_URL}docs/releases.json`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Machine-readable release history
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}CHANGELOG.md`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Raw changelog
                </a>
              </div>
            </>
          ) : (
            <Header
              eyebrow="DOCUMENTATION"
              title="Page not found"
              description="Choose a component or guide from the navigation."
            />
          )}
          <footer className="page-footer">
            <span>
              Ipsos UI Kit <span> / </span> v{pkg.version}
            </span>
            <a
              href={`${import.meta.env.BASE_URL}AGENTS.md`}
              target="_blank"
              rel="noreferrer"
            >
              For AI agents
            </a>
            <a href="#contributing">Help improve the kit</a>
          </footer>
        </main>
      </div>
    </>
  );
}
