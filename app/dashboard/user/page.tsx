import { Heart, Settings, UserRound } from "lucide-react";
import { inquiries, venues, vendors } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { VenueCard, VendorCard } from "@/components/cards";
import { EmptyState } from "@/components/loading-states";

export default function UserDashboardPage() {
  return (
    <section className="container py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">User dashboard</p>
          <h1 className="mt-2 font-serif text-5xl font-bold">Planning board</h1>
        </div>
        <div className="flex gap-2"><UserRound className="h-5 w-5" /><Settings className="h-5 w-5" /></div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-5">
          <Card className="p-5">
            <h2 className="font-serif text-2xl font-bold">Inquiry history</h2>
            <div className="mt-4 grid gap-3">
              {inquiries.map((item) => (
                <div key={item.event} className="grid gap-2 rounded-md border p-4 sm:grid-cols-[1fr_auto]">
                  <div><p className="font-semibold">{item.event}</p><p className="text-sm text-muted-foreground">{item.vendor} · {item.date}</p></div>
                  <span className="rounded-md bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">{item.status}</span>
                </div>
              ))}
            </div>
          </Card>
          <div>
            <h2 className="mb-4 font-serif text-2xl font-bold">Saved venues</h2>
            <div className="grid gap-5 md:grid-cols-2">{venues.slice(0, 2).map((venue) => <VenueCard key={venue.id} venue={venue} />)}</div>
          </div>
        </div>
        <aside className="grid h-fit gap-5">
          <Card className="p-5">
            <Heart className="h-5 w-5 text-primary" />
            <h2 className="mt-3 font-serif text-2xl font-bold">Favorite vendors</h2>
            <div className="mt-4 grid gap-4">{vendors.slice(0, 1).map((vendor) => <VendorCard key={vendor.title} vendor={vendor} />)}</div>
          </Card>
          <EmptyState title="Profile settings" action="Add event preferences, contact details, and favorite celebration styles." />
        </aside>
      </div>
    </section>
  );
}
