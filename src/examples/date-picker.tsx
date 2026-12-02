import { useState } from "react";
import {
  DatePicker,
  DateRangePicker,
  type DateRange,
} from "@/components/ui/date-picker";
import { Label } from "@/components/ui/label";
import { Field } from "@/components/ui/field";
export default function DatePickerExample() {
  const [date, setDate] = useState<Date>();
  const [range, setRange] = useState<DateRange>();
  return (
    <div className="grid w-full max-w-md gap-5">
      <Field>
        <Label htmlFor="single-date">Start date</Label>
        <DatePicker
          id="single-date"
          label="Start date"
          value={date}
          onValueChange={setDate}
        />
      </Field>
      <Field>
        <Label htmlFor="date-range">Reporting period</Label>
        <DateRangePicker
          id="date-range"
          label="Reporting period"
          value={range}
          onValueChange={setRange}
        />
      </Field>
    </div>
  );
}
