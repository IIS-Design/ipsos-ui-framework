import { test } from "node:test";
import assert from "node:assert/strict";
import {
  compareTableValues,
  togglePageSelection,
} from "../src/lib/data-table-utils.ts";
import { chartDomain, validChartData } from "../src/lib/chart-utils.ts";
test("table numeric sorting and page selection preserve off-page choices", () => {
  assert.ok(compareTableValues(20, 3) > 0);
  assert.ok(compareTableValues("Project 2", "Project 10") < 0);
  const selected = ["outside", "a"];
  assert.deepEqual(togglePageSelection(selected, ["a", "b"]), [
    "outside",
    "a",
    "b",
  ]);
  assert.deepEqual(togglePageSelection(["outside", "a", "b"], ["a", "b"]), [
    "outside",
  ]);
  assert.deepEqual(selected, ["outside", "a"]);
});
test("charts support signed domains, reject nonfinite values and constrain donut data", () => {
  assert.deepEqual(
    chartDomain([
      { label: "Loss", value: -5 },
      { label: "Gain", value: 10 },
    ]),
    { min: -5, max: 10 },
  );
  assert.deepEqual(chartDomain([{ label: "Zero", value: 0 }]), {
    min: 0,
    max: 1,
  });
  assert.equal(validChartData([{ label: "A", value: NaN }]), false);
  assert.equal(validChartData([{ label: "A", value: -1 }], true), false);
  assert.equal(validChartData([{ label: "A", value: -1 }]), true);
  assert.equal(validChartData([]), false);
});
