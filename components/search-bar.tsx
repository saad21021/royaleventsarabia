import { CalendarDays, MapPin, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchBar() {
  return (
    <div className="grid gap-3 rounded-lg border bg-card p-3 shadow-soft md:grid-cols-[1.4fr_1fr_1fr_auto]">
      <label className="flex items-center gap-2 rounded-md bg-muted px-3">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input className="border-0 bg-transparent px-0 focus:ring-0" placeholder="Search venues, decorators, photographers" />
      </label>
      <label className="flex items-center gap-2 rounded-md bg-muted px-3">
        <MapPin className="h-4 w-4 text-muted-foreground" />
        <Input className="border-0 bg-transparent px-0 focus:ring-0" placeholder="Location" />
      </label>
      <label className="flex items-center gap-2 rounded-md bg-muted px-3">
        <CalendarDays className="h-4 w-4 text-muted-foreground" />
        <Input className="border-0 bg-transparent px-0 focus:ring-0" placeholder="Event date" />
      </label>
      <Button>
        <Sparkles className="h-4 w-4" />
        Request Details
      </Button>
    </div>
  );
}
