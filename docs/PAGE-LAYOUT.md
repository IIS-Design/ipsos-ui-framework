# Page layout and width controls

Added in 0.5.0, adapted from the supplier's PortalWidthProvider/PortalWidthToggle.
The button changes the content's maximum width from 75rem to 100%; it does not
change height, hide navigation or invoke browser fullscreen. Responsive gutters remain.

## Default for new projects

Install /r/application-shell.json or the full /r/ipsos-kit.json, import ui.css once,
and mount the shell around application routes. The block includes the top-right
Expand/Minimize button and the width-bound header and main content by default.

```tsx
import { ApplicationShell } from "@/components/blocks/application-shell";

export default function App() {
  return (
    <ApplicationShell title="Ipsos workspace" storageKey="my-project:full-width">
      <h1 className="text-2xl font-semibold">Project overview</h1>
    </ApplicationShell>
  );
}
```

Replace the content with the router outlet when routes exist. Keep one shell across
routes. Source installation alone cannot mount React components; this wiring is a
required adoption step, also recorded in AGENTS.md and the new-project AI workflow.
The block is a reusable starting composition, not a full generated repository.

## API and existing shells

- PageWidthProvider accepts children, storageKey (default ipsos-ui:full-width) and
  standardWidth (default 75rem, a trusted CSS max-width value). It exposes the inherited
  --page-max-width variable through a display:contents wrapper.
- PageWidthToggle must be inside the provider. It uses the supplier's Expand/Minimize2
  icons and labels Use full width / Restore standard width, with aria-pressed. It
  accepts className and is hidden below md. Outside a provider it renders nothing.
- PageWidthContent is a div accepting native div props. It centers content, uses
  width:100% and max-width:var(--page-max-width,75rem). Add responsive padding for gutters.
- ApplicationShell accepts children, title (Ipsos), optional navigation ReactNode and
  storageKey, navigationGroups and activeHref. Pass navigation with its own nav landmark when appropriate. contentAs
  defaults to main; use div only for embedded examples where a main landmark exists.

For an existing shell, wrap its header and content in PageWidthProvider. Place the
toggle at the right of the header and apply PageWidthContent to both content containers,
or use max-width:var(--page-max-width) in the shell's CSS. Avoid nested providers unless
an isolated preview is intentional. The catalog uses 1100px as its standard width to
preserve its established layout; newly adopted ApplicationShell uses 75rem.

## Preference lifecycle

Use a unique project-specific storageKey. The preference survives navigation and
reloads through localStorage; same-key instances and tabs on the same origin synchronize.
Storage events also handle key removal and clearing. No user identity or server setting
is stored. Server rendering starts at standard width and synchronizes after hydration.
When storage cannot be written, the setting falls back to memory for the current page
session. Separate keys isolate applications/previews sharing a localhost origin.

The toggle is hidden below the md breakpoint (48rem / 768px by default), including
keyboard navigation. The saved width preference is retained when resizing. On narrow
screens the standard cap already exceeds available space. Content never becomes wider than its parent. Tables and other
wide content still need their own overflow handling. Verify route transitions, persistence,
keyboard activation and responsive layout when adapting the shell.

## Grouped navigation (0.9.0)

ApplicationShell optionally renders navigationGroups as a desktop sidebar and mobile
Sheet menu; activeHref comes from the consumer router. The custom navigation header
slot remains available. New projects include this layout by default. See NAVIGATION.md.
