export type ChartDatum = { label: string; value: number };
export function chartDomain(data: ChartDatum[]) {
  const values = data.map((item) => item.value);
  const min = Math.min(0, ...values),
    max = Math.max(0, ...values);
  return { min, max: min === max ? min + 1 : max };
}
export function validChartData(data: ChartDatum[], donut = false) {
  return (
    data.length > 0 &&
    data.every(
      (item) =>
        item.label.trim().length > 0 &&
        Number.isFinite(item.value) &&
        (!donut || item.value >= 0),
    )
  );
}
