# Adopt 0.3.0 from 0.2.0

This is an additive local release. Existing component APIs and theme defaults are
unchanged. HorizontalPanels is a new kit component, even if a consumer previously
copied a similarly named supplier implementation.

## Changes

- Added HorizontalPanels, HorizontalPanelTrigger and HorizontalPanelContent.
- Added horizontal-panels.module.css and the pure panel-sizing.ts helper.
- Extended registry collection to include local library imports and relative CSS
  module imports. Individual items still include only their dependency closure.
- Added a complete interactive example and panel contracts in PANELS.md.
- The full ipsos-kit item now includes 33 components and the existing two blocks.

Install only the panel item to minimize the diff. Review shared tokens, global styles
and utils before accepting replacements. The supplier itself is unchanged. Consumers
with an existing supplier-derived panel should compare their local version with the
original provenance and the documented adaptations rather than blindly overwriting it.

## Consumer verification

Use the real origin printed by your local catalog:

```sh
node scripts/verify-consumer.mjs http://127.0.0.1:5173 horizontal-panels
```

This creates a new temporary consumer, installs the item with shadcn 4.23.1, checks
that the CSS module resolves through the @ui/ target, and compiles a mounted example.
The full-kit check also compiles all examples and blocks. Network access is required.
The script's overwrite flag applies only to its disposable directory.

## Behavior to review

The supplier's two main configurations remain supported. The adapted implementation
also stacks when its parent is too narrow to preserve the main-content reserve.
The resize maximum accounts for the divider. Collapsed content is explicitly inert;
focus returns to a main trigger when collapse is initiated inside a disappearing region.
Read PANELS.md before replacing an existing implementation.
