import { test } from "node:test";
import assert from "node:assert/strict";
import {
  filterChoiceOptions,
  toggleChoice,
  toggleVisibleChoices,
  clearEnabledChoices,
} from "../src/lib/choice-options.ts";
const options = [
  { value: "uk", label: "United Kingdom" },
  { value: "ci", label: "Côte d’Ivoire" },
  { value: "fr", label: "France" },
  { value: "locked", label: "Managed market", disabled: true },
];
test("search matches labels and values without case or accent sensitivity", () => {
  assert.deepEqual(
    filterChoiceOptions(options, " COTE ").map((o) => o.value),
    ["ci"],
  );
  assert.deepEqual(
    filterChoiceOptions(options, "UK").map((o) => o.value),
    ["uk"],
  );
  assert.deepEqual(filterChoiceOptions(options, "missing"), []);
  assert.deepEqual(filterChoiceOptions(options, "  "), options);
});
test("multiple selection toggles enabled choices without mutating the supplied value", () => {
  const value = ["uk"];
  assert.deepEqual(toggleChoice(value, options[2]), ["uk", "fr"]);
  assert.deepEqual(toggleChoice(value, options[0]), []);
  assert.equal(toggleChoice(value, options[3]), value);
  assert.deepEqual(value, ["uk"]);
});
test("bulk selection acts on visible enabled choices and preserves other selections", () => {
  assert.deepEqual(
    toggleVisibleChoices(["uk", "locked"], [options[2], options[3]]),
    ["uk", "locked", "fr"],
  );
  assert.deepEqual(
    toggleVisibleChoices(["uk", "fr", "locked"], [options[2], options[3]]),
    ["uk", "locked"],
  );
  assert.deepEqual(toggleVisibleChoices(["uk"], []), ["uk"]);
});
test("clear selection respects disabled selected choices", () => {
  assert.deepEqual(clearEnabledChoices(["uk", "fr", "locked"], options), [
    "locked",
  ]);
  assert.deepEqual(clearEnabledChoices(["uk", "unknown"], options), []);
});
