import {
  mkdtemp,
  readFile,
  writeFile,
  mkdir,
  cp,
  readdir,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
const root = fileURLToPath(new URL("../", import.meta.url));
const origin = process.argv[2];
if (!origin || !/^https?:\/\//.test(origin))
  throw new Error(
    "Usage: node scripts/verify-consumer.mjs <registry-origin> [item-name]",
  );
const item = process.argv[3] || "ipsos-kit";
if (!/^[\w-]+$/.test(item)) throw new Error("Invalid registry item name");
const fixture = await mkdtemp(join(tmpdir(), "ipsos-ui-consumer-"));
const pkg = JSON.parse(await readFile(resolve(root, "package.json"), "utf8"));
await mkdir(join(fixture, "src/styles"), { recursive: true });
await writeFile(
  join(fixture, "package.json"),
  JSON.stringify(
    {
      name: "ipsos-ui-clean-consumer",
      version: "0.0.0",
      private: true,
      type: "module",
      scripts: { build: "tsc --noEmit && vite build" },
      dependencies: {
        react: pkg.dependencies.react,
        "react-dom": pkg.dependencies["react-dom"],
      },
      devDependencies: Object.fromEntries(
        Object.entries(pkg.devDependencies).filter(
          ([name]) => name !== "prettier",
        ),
      ),
    },
    null,
    2,
  ),
);
for (const path of ["tsconfig.json", "vite.config.ts", "components.json"])
  await cp(resolve(root, path), join(fixture, path));
await writeFile(join(fixture, "src/styles/ui.css"), '@import "tailwindcss";\n');
await writeFile(
  join(fixture, "index.html"),
  '<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Clean consumer</title></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>',
);
function run(args) {
  const result = spawnSync("npm", args, {
    cwd: fixture,
    stdio: "inherit",
    env: {
      ...process.env,
      npm_config_cache:
        process.env.npm_config_cache || join(tmpdir(), "ipsos-ui-npm-cache"),
      npm_config_fetch_retries: "0",
      npm_config_fetch_timeout: "20000",
    },
  });
  if (result.status !== 0)
    throw new Error(`Consumer command failed: npm ${args.join(" ")}`);
}
console.log(`Disposable consumer: ${fixture}`);
// Pin the tested CLI version; this check never mutates an existing consumer.
run([
  "exec",
  "--yes",
  "--package",
  "shadcn@4.23.1",
  "--",
  "shadcn",
  "add",
  `${origin.replace(/\/$/, "")}/r/${item}.json`,
  "--yes",
  "--overwrite",
]);
const registry = JSON.parse(
  await readFile(resolve(root, `public/r/${item}.json`), "utf8"),
);
for (const entry of registry.files) {
  const config = JSON.parse(
    await readFile(join(fixture, "components.json"), "utf8"),
  );
  const target = (entry.target || entry.path).replace(
    /^@(ui|components|lib|hooks)\//,
    (_, key) => `${config.aliases[key].replace(/^@\//, "src/")}/`,
  );
  const installed = await readFile(join(fixture, target), "utf8");
  if (
    target === "src/styles/ui.css" &&
    (!installed.includes("--color-primary") ||
      !installed.includes("./tokens.css"))
  )
    throw new Error("Installed theme is incomplete");
}
if (item === "ipsos-kit") {
  await cp(resolve(root, "src/examples"), join(fixture, "src/examples"), {
    recursive: true,
  });
  const examples = (await readdir(join(fixture, "src/examples"))).filter(
    (name) => name.endsWith(".tsx"),
  );
  await writeFile(
    join(fixture, "src/main.tsx"),
    `import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport './styles/ui.css';\n${examples.map((name, i) => `import Example${i} from './examples/${name.replace(".tsx", "")}';`).join("\n")}\nimport { FilteredList } from './components/blocks/filtered-list';\nimport { EditForm } from './components/blocks/edit-form';\nReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode>${examples.map((_, i) => `<Example${i}/>`).join("")}<FilteredList records={[]}/><EditForm initialValues={{name:'Example',email:'team@example.com',notes:''}} onSave={async()=>{}}/></React.StrictMode>);`,
  );
} else if (item === "data-table" || item === "chart") {
  const composition =
    item === "data-table"
      ? `import {DataTable} from './components/ui/data-table';
function Demo(){return <DataTable label="Records" rows={[{id:'one',name:'Example'}]} columns={[{id:'name',header:'Name',getValue:row=>row.name}]} getRowId={row=>row.id}/>;}`
      : `import {BarChart,LineChart,DonutChart} from './components/ui/chart';
function Demo(){const data=[{label:'A',value:2},{label:'B',value:3}];return <><BarChart title="Bars" data={data}/><LineChart title="Line" data={data}/><DonutChart title="Donut" data={data}/></>;}`;
  await writeFile(
    join(fixture, "src/main.tsx"),
    `import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/ui.css';
${composition}
ReactDOM.createRoot(document.getElementById('root')!).render(<Demo/>);
`,
  );
} else if (item === "sheet" || item === "accordion") {
  // Full examples are compiled by the full-kit check; mount only this primitive here.
  const composition =
    item === "sheet"
      ? `import {Sheet,SheetTrigger,SheetContent,SheetTitle,SheetDescription} from './components/ui/sheet';
function Demo(){return <Sheet><SheetTrigger>Open</SheetTrigger><SheetContent><SheetTitle>Details</SheetTitle><SheetDescription>Supporting information</SheetDescription></SheetContent></Sheet>;}`
      : `import {Accordion,AccordionItem,AccordionTrigger,AccordionContent} from './components/ui/accordion';
function Demo(){return <Accordion type="single" collapsible><AccordionItem value="one"><AccordionTrigger>Overview</AccordionTrigger><AccordionContent>Content</AccordionContent></AccordionItem></Accordion>;}`;
  await writeFile(
    join(fixture, "src/main.tsx"),
    `import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/ui.css';
${composition}
ReactDOM.createRoot(document.getElementById('root')!).render(<Demo/>);
`,
  );
} else if (item === "application-shell") {
  await writeFile(
    join(fixture, "src/main.tsx"),
    `import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/ui.css';
import {ApplicationShell} from './components/blocks/application-shell';
ReactDOM.createRoot(document.getElementById('root')!).render(<ApplicationShell storageKey="consumer:full-width"><h1>Project overview</h1></ApplicationShell>);
`,
  );
} else if (item === "horizontal-panels") {
  await writeFile(
    join(fixture, "src/main.tsx"),
    `import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/ui.css';
import { HorizontalPanels, HorizontalPanelTrigger, HorizontalPanelContent } from './components/ui/horizontal-panels';
ReactDOM.createRoot(document.getElementById('root')!).render(<HorizontalPanels side="right" breakpoint="xl" resizable label="Activity" panel={<p>Supporting content</p>}><HorizontalPanelTrigger/><HorizontalPanelContent>Main workspace</HorizontalPanelContent></HorizontalPanels>);
`,
  );
} else if (item === "multi-select") {
  await writeFile(
    join(fixture, "src/main.tsx"),
    `import React, {useState} from 'react';
import ReactDOM from 'react-dom/client';
import './styles/ui.css';
import {MultiSelect} from './components/ui/multi-select';
function Demo(){const [value,setValue]=useState<string[]>([]);return <MultiSelect label="Markets" value={value} onValueChange={setValue} searchable options={[{value:'uk',label:'United Kingdom'},{value:'fr',label:'France'}]}/>;}
ReactDOM.createRoot(document.getElementById('root')!).render(<Demo/>);
`,
  );
} else {
  await writeFile(
    join(fixture, "src/main.tsx"),
    "import './styles/ui.css';\nexport {};\n",
  );
}
await writeFile(
  join(fixture, "src/vite-env.d.ts"),
  '/// <reference types="vite/client" />\n',
);
run(["run", "build"]);
console.log(
  `PASS: ${item} installed through shadcn 4.23.1 and built independently at ${fixture}`,
);
