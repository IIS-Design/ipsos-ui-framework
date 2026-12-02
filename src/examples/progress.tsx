import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
export default function ProgressExample() {
  const [value, setValue] = useState(40);
  return (
    <div className="w-full max-w-sm space-y-4">
      <p className="text-sm">Example import: {value}%</p>
      <Progress aria-label="Example import progress" value={value} />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setValue(value >= 100 ? 0 : Math.min(100, value + 20))}
        >
          Advance example
        </Button>
      </div>
    </div>
  );
}
