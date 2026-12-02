import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Field, FieldDescription } from "@/components/ui/field";
export default function TextareaExample() {
  return (
    <Field className="w-full max-w-sm">
      <Label htmlFor="notes-example">Project notes</Label>
      <Textarea
        id="notes-example"
        placeholder="Add context for your team"
        aria-describedby="notes-help"
      />
      <FieldDescription id="notes-help">
        Optional. Keep sensitive information out of prototypes.
      </FieldDescription>
    </Field>
  );
}
