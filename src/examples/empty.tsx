import { useState } from "react";
import { Empty, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
export default function EmptyExample() {
  const [reset, setReset] = useState(false);
  return (
    <Empty className="w-full">
      <EmptyTitle>
        {reset ? "No projects yet" : "No matching projects"}
      </EmptyTitle>
      <EmptyDescription>
        {reset
          ? "New projects will appear here."
          : "Try another search or clear your filters."}
      </EmptyDescription>
      <Button variant="outline" onClick={() => setReset(!reset)}>
        {reset ? "Restore example filters" : "Clear filters"}
      </Button>
    </Empty>
  );
}
