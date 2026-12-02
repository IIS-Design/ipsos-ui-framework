import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { FieldError } from "@/components/ui/field-error";
export default function FieldExample() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <legend className="mb-3 text-sm font-semibold">Contact details</legend>
      <Field>
        <Label htmlFor="field-name">Name</Label>
        <Input
          id="field-name"
          placeholder="Full name"
          aria-describedby="field-name-help"
        />
        <FieldDescription id="field-name-help">
          Use the name your team recognizes.
        </FieldDescription>
      </Field>
      <Field>
        <Label htmlFor="field-email">Work email *</Label>
        <Input
          id="field-email"
          type="email"
          defaultValue="name@"
          required
          aria-invalid="true"
          aria-describedby="field-email-error"
        />
        <FieldError id="field-email-error">
          Enter a valid work email address.
        </FieldError>
      </Field>
    </FieldGroup>
  );
}
