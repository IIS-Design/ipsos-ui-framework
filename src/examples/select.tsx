import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Combobox } from "@/components/ui/combobox";
import { MultiSelect } from "@/components/ui/multi-select";
import { useId, useState, useRef } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "@/components/ui/select";
import { Field, FieldDescription } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
export default function SelectExample() {
  const id = useId();
  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      <Field>
        <Label htmlFor={`${id}-status`}>Project status</Label>
        <Select defaultValue="active">
          <SelectTrigger id={`${id}-status`}>
            <SelectValue placeholder="Choose a status" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Current</SelectLabel>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Archived</SelectLabel>
              <SelectItem value="closed">Closed</SelectItem>
              <SelectItem value="unavailable" disabled>
                Unavailable status
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Field>
        <Label htmlFor={`${id}-market`}>Market coverage</Label>
        <Select>
          <SelectTrigger
            id={`${id}-market`}
            aria-describedby={`${id}-market-help`}
          >
            <SelectValue placeholder="Select coverage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="long">
              United Kingdom and Ireland — corporate research and customer
              experience
            </SelectItem>
            {Array.from({ length: 24 }, (_, i) => (
              <SelectItem key={i} value={`market-${i}`}>
                Example market {String(i + 1).padStart(2, "0")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldDescription id={`${id}-market-help`}>
          Long labels wrap in the list; long lists scroll.
        </FieldDescription>
      </Field>
      <Field>
        <Label htmlFor={`${id}-disabled`}>Disabled control</Label>
        <Select disabled defaultValue="locked">
          <SelectTrigger id={`${id}-disabled`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="locked">Managed by your team</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field>
        <Label htmlFor={`${id}-invalid`}>Required market *</Label>
        <Select>
          <SelectTrigger
            id={`${id}-invalid`}
            aria-invalid="true"
            aria-describedby={`${id}-error`}
          >
            <SelectValue placeholder="Select a market" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="uk">United Kingdom</SelectItem>
            <SelectItem value="fr">France</SelectItem>
          </SelectContent>
        </Select>
        <FieldError id={`${id}-error`}>
          Choose a market before continuing.
        </FieldError>
      </Field>
      <div className="sm:col-span-2">
        <SelectDialogExample />
      </div>
    </div>
  );
}

function SelectDialogExample() {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [market, setMarket] = useState("");
  const [markets, setMarkets] = useState<string[]>([]);
  const options = [
    { value: "uk", label: "United Kingdom" },
    { value: "fr", label: "France" },
    { value: "de", label: "Germany" },
  ];
  return (
    <>
      <Button ref={trigger} variant="outline" onClick={() => setOpen(true)}>
        Test selectors in a dialog
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          <DialogTitle className="text-lg font-semibold">
            Selection controls
          </DialogTitle>
          <DialogDescription className="mb-5 mt-2 text-sm text-muted-foreground">
            Choose single or multiple values within a dialog.
          </DialogDescription>
          <div className="grid gap-5">
            <Field>
              <Label htmlFor={`${id}-status`}>Dialog status</Label>
              <Select defaultValue="active">
                <SelectTrigger id={`${id}-status`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <Label htmlFor={`${id}-single`}>Dialog market search</Label>
              <Combobox
                id={`${id}-single`}
                label="Dialog market search"
                options={options}
                value={market}
                onValueChange={setMarket}
              />
            </Field>
            <Field>
              <Label htmlFor={`${id}-multiple`}>Dialog markets</Label>
              <MultiSelect
                id={`${id}-multiple`}
                label="Dialog markets"
                options={options}
                value={markets}
                onValueChange={setMarkets}
                searchable
              />
            </Field>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
