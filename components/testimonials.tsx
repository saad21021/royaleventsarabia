import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Card } from "@/components/ui/card";

export function Testimonials() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {testimonials.map((item) => (
        <Card key={item.name} className="p-5">
          <Quote className="h-5 w-5 text-primary" />
          <p className="mt-4 leading-7 text-muted-foreground">{item.quote}</p>
          <div className="mt-5">
            <p className="font-semibold">{item.name}</p>
            <p className="text-sm text-muted-foreground">{item.event}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
