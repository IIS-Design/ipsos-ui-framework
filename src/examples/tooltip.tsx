import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
export default function TooltipExample() {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" aria-label="About this project">
            <Info aria-hidden="true" className="size-4" />
            Project information
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Project information is visible to your team.
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
