import { categories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function FilterSidebar() {
  return (
    <Card className="h-fit p-4">
      <h3 className="font-semibold">Refine</h3>
      <div className="mt-4 grid gap-2">
        {categories.map((category) => (
          <label key={category.title} className="flex items-center gap-3 rounded-md border px-3 py-2 text-sm">
            <input type="checkbox" className="h-4 w-4 accent-sky-600" />
            {category.title}
          </label>
        ))}
      </div>
      <div className="mt-5 grid gap-2">
        <Button variant="outline">Apply Filters</Button>
        <Button variant="ghost">Clear</Button>
      </div>
    </Card>
  );
}
