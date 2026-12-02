import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { choiceIndicatorStyles } from "@/components/ui/form-control";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
export default function DropdownMenuExample() {
  const [notifications, setNotifications] = useState(true);
  const [density, setDensity] = useState("comfortable");
  const [message, setMessage] = useState("");
  return (
    <div className="space-y-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="group">
            Project actions
            <ChevronDown aria-hidden="true" className={choiceIndicatorStyles} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem
            onSelect={() => setMessage("Edit project selected")}
          >
            Edit project
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Delete project</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Preferences</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={notifications}
            onCheckedChange={(checked) => setNotifications(checked === true)}
            onSelect={(event) => event.preventDefault()}
          >
            Email notifications
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
            <DropdownMenuRadioItem value="comfortable">
              Comfortable
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="compact">
              Compact
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm text-muted-foreground">
        {message ||
          `Notifications ${notifications ? "on" : "off"} · ${density}`}
      </p>
    </div>
  );
}
