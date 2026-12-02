import { test } from "node:test";
import assert from "node:assert/strict";
import { panelLimits, clampPanelWidth } from "../src/lib/panel-sizing.ts";
test("resizing reserves the main content and the divider at the smallest split width", () => {
  assert.equal(panelLimits(687).canResize, false);
  assert.deepEqual(panelLimits(688), { min: 280, max: 280, canResize: true });
  for (const width of [688, 700, 800, 1000, 1200, 2400]) {
    const { min, max } = panelLimits(width);
    assert.ok(max >= min);
    assert.ok(max <= width * 0.55);
    assert.ok(width - max - 24 >= 384);
  }
});
test("panel width clamps dragging and keyboard boundary requests to valid sizes", () => {
  assert.equal(clampPanelWidth(-200, 1000), 280);
  assert.equal(clampPanelWidth(340, 1000), 340);
  assert.equal(clampPanelWidth(Number.MAX_SAFE_INTEGER, 1000), 550);
  assert.equal(clampPanelWidth(550, 700), 292);
  assert.equal(clampPanelWidth(Number.NaN, 1000), 340);
  assert.equal(clampPanelWidth(340, 0), 280);
});
