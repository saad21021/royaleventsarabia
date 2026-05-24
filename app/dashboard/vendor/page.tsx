import { ImagePlus, Inbox, LayoutList, Settings } from "lucide-react";
import { inquiries, venues } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function VendorDashboardPage() {
  return (
    <section className="container py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Vendor dashboard</p>
        <h1 className="mt-2 font-serif text-5xl font-bold">Manage your event presence</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Review inquiries, update listings, upload gallery images, and keep your profile polished.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Listings", value: "3 active", icon: LayoutList },
          { label: "Inquiries", value: "8 open", icon: Inbox },
          { label: "Gallery", value: "24 images", icon: ImagePlus },
          { label: "Profile", value: "Complete", icon: Settings }
        ].map((item) => {
          const Icon = item.icon;
          return <Card key={item.label} className="p-5"><Icon className="h-5 w-5 text-primary" /><p className="mt-4 text-sm text-muted-foreground">{item.label}</p><p className="font-serif text-2xl font-bold">{item.value}</p></Card>;
        })}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <h2 className="font-serif text-2xl font-bold">Manage inquiries</h2>
          <div className="mt-4 grid gap-3">
            {inquiries.map((item) => (
              <div key={item.event} className="grid gap-3 rounded-md border p-4 md:grid-cols-[1fr_auto]">
                <div><p className="font-semibold">{item.event}</p><p className="text-sm text-muted-foreground">{item.vendor} · {item.date}</p></div>
                <Button variant="outline" size="sm">Request Details</Button>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="font-serif text-2xl font-bold">Manage listings</h2>
          <div className="mt-4 grid gap-3">
            {venues.map((venue) => <div key={venue.id} className="rounded-md border p-3"><p className="font-semibold">{venue.title}</p><p className="text-sm text-muted-foreground">{venue.location}</p></div>)}
          </div>
          <Button className="mt-4 w-full"><ImagePlus className="h-4 w-4" /> Upload Gallery Images</Button>
        </Card>
      </div>
    </section>
  );
}
