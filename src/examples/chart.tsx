import { BarChart, LineChart, DonutChart } from "@/components/ui/chart";
export default function ChartExample() {
  return (
    <div className="grid w-full min-w-0 gap-6">
      <BarChart
        title="Responses by market"
        description="Completed interviews across three markets."
        valueLabel="Responses"
        data={[
          { label: "UK", value: 420 },
          { label: "France", value: 310 },
          { label: "Germany", value: 360 },
        ]}
      />
      <LineChart
        title="Weekly responses"
        valueLabel="Responses"
        data={[
          { label: "Week 1", value: 120 },
          { label: "Week 2", value: 190 },
          { label: "Week 3", value: 170 },
          { label: "Week 4", value: 280 },
        ]}
      />
      <DonutChart
        title="Project status"
        valueLabel="Projects"
        data={[
          { label: "Active", value: 12 },
          { label: "Pending", value: 6 },
          { label: "Draft", value: 3 },
        ]}
      />
    </div>
  );
}
