"use client";
import { useId } from "react";
import { chartDomain, validChartData, type ChartDatum } from "@/lib/chart-utils";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
export type { ChartDatum } from "@/lib/chart-utils";
export type ChartProps = {
  data: ChartDatum[];
  title: string;
  description?: string;
  valueLabel?: string;
  formatValue?: (value: number) => string;
};
const palette = [
  "var(--primary)",
  "#536176",
  "#27827d",
  "#8a5b96",
  "#9a681e",
  "#417fa6",
];
function Chart({
  data,
  title,
  description,
  valueLabel = "Value",
  formatValue = (value) => String(value),
  type,
}: ChartProps & { type: "bar" | "line" | "donut" }) {
  const id = useId();
  const valid = validChartData(data, type === "donut");
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const empty = !data.length || (type === "donut" && total === 0);
  const { min, max } = chartDomain(valid ? data : []);
  const y = (value: number) => 170 - ((value - min) / (max - min)) * 140;
  const x = (index: number) =>
    45 + ((index + 0.5) / Math.max(1, data.length)) * 290;
  let offset = 0;
  return (
    <figure
      className="w-full min-w-0 rounded-md border bg-card p-4 sm:p-5"
      aria-labelledby={`${id}-title`}
    >
      <figcaption>
        <h3 id={`${id}-title`} className="text-base font-semibold">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </figcaption>
      {!valid || empty ? (
        <p
          role="status"
          className="py-12 text-center text-sm text-muted-foreground"
        >
          {empty
            ? "No chart data available."
            : "Chart data contains invalid values."}
        </p>
      ) : (
        <>
          <svg
            viewBox="0 0 360 210"
            className="mt-4 block w-full"
            role="img"
            aria-labelledby={`${id}-title ${id}-summary`}
          >
            <desc id={`${id}-summary`}>
              {data
                .map((item) => `${item.label}: ${formatValue(item.value)}`)
                .join("; ")}
            </desc>
            {type !== "donut" ? (
              <>
                {[min, (min + max) / 2, max].map((value, index) => (
                  <g key={index}>
                    <line
                      x1="40"
                      x2="340"
                      y1={y(value)}
                      y2={y(value)}
                      stroke="var(--border)"
                    />
                    <text
                      x="35"
                      y={y(value) + 3}
                      textAnchor="end"
                      fontSize="9"
                      fill="var(--muted-foreground)"
                    >
                      {formatValue(value)}
                    </text>
                  </g>
                ))}
                <line
                  x1="40"
                  x2="340"
                  y1={y(0)}
                  y2={y(0)}
                  stroke="var(--muted-foreground)"
                />
                {type === "line" && (
                  <polyline
                    points={data
                      .map((item, index) => `${x(index)},${y(item.value)}`)
                      .join(" ")}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2.5"
                  />
                )}
                {data.map((item, index) => (
                  <g key={index}>
                    {type === "bar" ? (
                      <rect
                        x={x(index) - Math.min(28, 110 / data.length)}
                        y={Math.min(y(0), y(item.value))}
                        width={Math.min(56, 220 / data.length)}
                        height={Math.max(0, Math.abs(y(item.value) - y(0)))}
                        rx="2"
                        fill="var(--primary)"
                      >
                        <title>
                          {item.label}: {formatValue(item.value)}
                        </title>
                      </rect>
                    ) : (
                      <circle
                        cx={x(index)}
                        cy={y(item.value)}
                        r="4"
                        fill="var(--primary)"
                      >
                        <title>
                          {item.label}: {formatValue(item.value)}
                        </title>
                      </circle>
                    )}
                    <text
                      x={x(index)}
                      y="191"
                      textAnchor="middle"
                      fontSize="9"
                      fill="var(--muted-foreground)"
                    >
                      {item.label.length > 12
                        ? item.label.slice(0, 10) + "…"
                        : item.label}
                    </text>
                  </g>
                ))}
              </>
            ) : (
              <>
                {data.map((item, index) => {
                  const length = (item.value / total) * 100;
                  const start = offset;
                  offset += length;
                  return (
                    <circle
                      key={index}
                      cx="180"
                      cy="100"
                      r="65"
                      pathLength="100"
                      fill="none"
                      stroke={palette[index % palette.length]}
                      strokeWidth="24"
                      strokeDasharray={`${length} ${100 - length}`}
                      strokeDashoffset={-start}
                      transform="rotate(-90 180 100)"
                    >
                      <title>
                        {item.label}: {formatValue(item.value)} (
                        {Math.round(length)}%)
                      </title>
                    </circle>
                  );
                })}
                <text
                  x="180"
                  y="99"
                  textAnchor="middle"
                  fontSize="20"
                  fontWeight="600"
                  fill="var(--foreground)"
                >
                  {formatValue(total)}
                </text>
                <text
                  x="180"
                  y="117"
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--muted-foreground)"
                >
                  Total
                </text>
              </>
            )}
          </svg>
          {type === "donut" && (
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
              {data.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-sm"
                    style={{ background: palette[index % palette.length] }}
                    aria-hidden="true"
                  />
                  {item.label}: {formatValue(item.value)}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer rounded-sm text-primary focus-visible:outline-2 focus-visible:outline-ring">
          View data
        </summary>
        <Table>
          <TableCaption>{title} data</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead>{valueLabel}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.label}</TableCell>
                <TableCell>
                  {Number.isFinite(item.value)
                    ? formatValue(item.value)
                    : "Invalid value"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </details>
    </figure>
  );
}
export function BarChart(props: ChartProps) {
  return <Chart {...props} type="bar" />;
}
export function LineChart(props: ChartProps) {
  return <Chart {...props} type="line" />;
}
export function DonutChart(props: ChartProps) {
  return <Chart {...props} type="donut" />;
}
