import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
export default function LabelExample() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="label-example">Work email</Label>
      <Input id="label-example" type="email" placeholder="name@ipsos.com" />
    </Field>
  );
}
