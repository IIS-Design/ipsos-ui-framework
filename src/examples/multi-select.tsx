import { useId, useState } from "react";
import {
  MultiSelect,
  type MultiSelectOption,
} from "@/components/ui/multi-select";
import { Field, FieldDescription } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
const options: MultiSelectOption[] = [
  { value: "uk", label: "United Kingdom" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "ar", label: "Argentina" },
  { value: "br", label: "Brazil" },
  {
    value: "long",
    label:
      "United Kingdom and Ireland — corporate research and customer experience",
  },
  { value: "disabled", label: "Unavailable market", disabled: true },
];
export default function MultiSelectExample() {
  const id = useId();
  const [markets, setMarkets] = useState<string[]>(["uk"]);
  const [searched, setSearched] = useState<string[]>([]);
  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      <Field>
        <Label htmlFor={`${id}-basic`}>Markets</Label>
        <MultiSelect
          id={`${id}-basic`}
          label="Markets"
          options={options}
          value={markets}
          onValueChange={setMarkets}
          aria-describedby={`${id}-basic-help`}
        />
        <FieldDescription id={`${id}-basic-help`}>
          Choose several options. Selection updates immediately.
        </FieldDescription>
      </Field>
      <Field>
        <Label htmlFor={`${id}-search`}>Markets with search</Label>
        <MultiSelect
          id={`${id}-search`}
          label="Markets with search"
          options={options}
          value={searched}
          onValueChange={setSearched}
          searchable
          aria-describedby={`${id}-search-help`}
        />
        <FieldDescription id={`${id}-search-help`}>
          Search keeps selections made outside the current filter.
        </FieldDescription>
      </Field>
      <Field>
        <Label htmlFor={`${id}-disabled`}>Disabled selection</Label>
        <MultiSelect
          id={`${id}-disabled`}
          label="Disabled selection"
          options={options}
          value={["fr", "de"]}
          onValueChange={() => {}}
          disabled
        />
      </Field>
      <Field>
        <Label htmlFor={`${id}-empty`}>Empty options</Label>
        <MultiSelect
          id={`${id}-empty`}
          label="Empty options"
          options={[]}
          value={[]}
          onValueChange={() => {}}
          searchable
        />
      </Field>
    </div>
  );
}
