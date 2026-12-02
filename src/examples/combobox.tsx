import { useState } from "react";
import { Combobox } from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";
import { Field } from "@/components/ui/field";
export default function ComboboxExample() {
  const [value, setValue] = useState("");
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="market-combobox">Market</Label>
      <Combobox
        id="market-combobox"
        label="Market"
        placeholder="Select a market"
        value={value}
        onValueChange={setValue}
        options={[
          { value: "uk", label: "United Kingdom" },
          { value: "fr", label: "France" },
          { value: "de", label: "Germany" },
          { value: "ar", label: "Argentina" },
          { value: "br", label: "Brazil" },
          { value: "unavailable", label: "Unavailable market", disabled: true },
        ]}
      />
    </Field>
  );
}
