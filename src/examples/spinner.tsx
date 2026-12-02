import { Spinner } from "@/components/ui/spinner";
export default function SpinnerExample() {
  return (
    <div className="flex flex-wrap gap-8">
      <Spinner />
      <Spinner label="Generating report" />
    </div>
  );
}
