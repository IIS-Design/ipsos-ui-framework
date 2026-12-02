import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
export default function CalendarExample() {
  const [date, setDate] = useState<Date>();
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      aria-label="Project calendar"
      footer={
        date ? `Selected: ${date.toLocaleDateString("en")}` : "Select a date."
      }
    />
  );
}
