import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
export default function AlertExample() {
  return (
    <div className="grid w-full gap-4">
      <Alert>
        <AlertTitle>Review in progress</AlertTitle>
        <AlertDescription>
          Your team can continue editing while the project is reviewed.
        </AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Export ready</AlertTitle>
        <AlertDescription>Your report is ready to download.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Connection unavailable</AlertTitle>
        <AlertDescription>
          Your edits are preserved. Try again shortly.
        </AlertDescription>
      </Alert>
    </div>
  );
}
