"use client";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Field, FieldDescription } from "@/components/ui/field";
import { FieldError } from "@/components/ui/field-error";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
export type EditFormValues = { name: string; email: string; notes: string };
export type EditFormProps = {
  initialValues: EditFormValues;
  onSave: (values: EditFormValues) => Promise<void>;
  title?: string;
};
/** Validation here is illustrative; server validation remains the consumer's responsibility. */
export function EditForm({
  initialValues,
  onSave,
  title = "Edit project",
}: EditFormProps) {
  const id = useId();
  const [baseline, setBaseline] = useState(initialValues);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof EditFormValues, string>>
  >({});
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );
  const dirty = Object.keys(values).some(
    (key) =>
      values[key as keyof EditFormValues] !==
      baseline[key as keyof EditFormValues],
  );
  function update(key: keyof EditFormValues, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
    setState("idle");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "saving") return;
    const next: typeof errors = {};
    if (!values.name.trim()) next.name = "Enter a project name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Enter a valid work email address.";
    setErrors(next);
    if (Object.keys(next).length) {
      setState("idle");
      document.getElementById(`${id}-${next.name ? "name" : "email"}`)?.focus();
      return;
    }
    setState("saving");
    const normalized = {
      name: values.name.trim(),
      email: values.email.trim(),
      notes: values.notes.trim(),
    };
    try {
      await onSave(normalized);
      setValues(normalized);
      setBaseline(normalized);
      setState("saved");
    } catch {
      setState("error");
    }
  }
  return (
    <form
      noValidate
      onSubmit={submit}
      aria-busy={state === "saving"}
      className="w-full max-w-xl space-y-5"
    >
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Update the details below. Fields marked * are required.
        </p>
      </div>
      <fieldset disabled={state === "saving"} className="space-y-5">
        <Field>
          <Label htmlFor={`${id}-name`}>Project name *</Label>
          <Input
            id={`${id}-name`}
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
          />
          {errors.name && (
            <FieldError id={`${id}-name-error`}>{errors.name}</FieldError>
          )}
        </Field>
        <Field>
          <Label htmlFor={`${id}-email`}>Work email *</Label>
          <Input
            id={`${id}-email`}
            required
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={`${id}-email-help${errors.email ? ` ${id}-email-error` : ""}`}
          />
          <FieldDescription id={`${id}-email-help`}>
            The contact responsible for this project.
          </FieldDescription>
          {errors.email && (
            <FieldError id={`${id}-email-error`}>{errors.email}</FieldError>
          )}
        </Field>
        <Field>
          <Label htmlFor={`${id}-notes`}>Notes</Label>
          <Textarea
            id={`${id}-notes`}
            value={values.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Add context for your team"
          />
        </Field>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={!dirty || state === "saving"}>
            {state === "saving" ? "Saving…" : "Save changes"}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!dirty}
            onClick={() => {
              setValues(baseline);
              setErrors({});
              setState("idle");
            }}
          >
            Reset changes
          </Button>
          <span className="text-xs text-muted-foreground">
            {dirty ? "Unsaved changes" : "No unsaved changes"}
          </span>
        </div>
      </fieldset>
      {state === "saving" && <Spinner label="Saving changes" />}
      {state === "saved" && (
        <Alert variant="success">
          <AlertTitle>Changes saved</AlertTitle>
          <AlertDescription>
            Your changes were accepted by the supplied save handler.
          </AlertDescription>
        </Alert>
      )}
      {state === "error" && (
        <Alert variant="destructive" role="alert">
          <AlertTitle>Changes could not be saved</AlertTitle>
          <AlertDescription>
            Your edits are preserved. Try saving again.
          </AlertDescription>
        </Alert>
      )}
    </form>
  );
}
