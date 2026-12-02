export function compareTableValues(
  a: string | number,
  b: string | number,
): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "en", {
    numeric: true,
    sensitivity: "base",
  });
}
export function togglePageSelection(
  selected: string[],
  pageIds: string[],
): string[] {
  const page = new Set(pageIds);
  return pageIds.length && pageIds.every((id) => selected.includes(id))
    ? selected.filter((id) => !page.has(id))
    : [...new Set([...selected, ...pageIds])];
}
