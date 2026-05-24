import Link from "next/link";
import type { ElementType } from "react";
import { Heart, MapPin, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function VenueCard({ venue }: { venue: { id: string; title: string; location: string; rating: number; capacity: string; image: string; description: string } }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/3]">
        <img src={venue.image} alt={venue.title} className="h-full w-full object-cover" />
        <button className="absolute right-3 top-3 rounded-full bg-white/92 p-2 text-slate-900 shadow" aria-label="Save venue">
          <Heart className="h-4 w-4" />
        </button>
      </div>
      <div className="grid gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/events/${venue.id}`} className="font-serif text-xl font-bold">{venue.title}</Link>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-4 w-4" /> {venue.location}</p>
          </div>
          <span className="flex items-center gap-1 rounded-md bg-accent px-2 py-1 text-sm font-semibold text-accent-foreground"><Star className="h-4 w-4 fill-current" /> {venue.rating}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">{venue.description}</p>
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1 text-sm text-muted-foreground"><Users className="h-4 w-4" /> {venue.capacity}</span>
          <Button asChild size="sm"><Link href="/inquiry">Send Inquiry</Link></Button>
        </div>
      </div>
    </Card>
  );
}

export function VendorCard({ vendor }: { vendor: { title: string; specialty: string; location: string; rating: number; image: string; description: string } }) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[4/3]"><img src={vendor.image} alt={vendor.title} className="h-full w-full object-cover" /></div>
      <div className="grid gap-3 p-4">
        <div className="flex justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-bold">{vendor.title}</h3>
            <p className="text-sm text-muted-foreground">{vendor.specialty} in {vendor.location}</p>
          </div>
          <span className="flex h-8 items-center gap-1 rounded-md bg-secondary px-2 text-sm font-semibold"><Star className="h-4 w-4 fill-current" /> {vendor.rating}</span>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{vendor.description}</p>
        <Button variant="outline">Contact Vendor</Button>
      </div>
    </Card>
  );
}

export function ServiceCard({ service }: { service: { title: string; description: string; image: string; icon: ElementType } }) {
  const Icon = service.icon;
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[16/10]"><img src={service.image} alt={service.title} className="h-full w-full object-cover" /></div>
      <div className="grid gap-3 p-4">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-accent p-2 text-accent-foreground"><Icon className="h-5 w-5" /></span>
          <h3 className="font-serif text-xl font-bold">{service.title}</h3>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{service.description}</p>
        <Button variant="outline">Request Details</Button>
      </div>
    </Card>
  );
}
