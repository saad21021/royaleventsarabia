import Image from "next/image";
import { CheckCircle2, Heart, MapPin, Star, Users } from "lucide-react";
import { venues, vendors } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { InquiryModal } from "@/components/inquiry-modal";
import { VendorCard } from "@/components/cards";

export default function EventDetailsPage() {
  const venue = venues[0];
  return (
    <section>
      <div className="relative h-[58vh] min-h-[430px] border-b">
        <img src={venue.image} alt={venue.title} className="h-full w-full object-cover image-mask" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container pb-8 text-white">
            <p className="flex items-center gap-2 text-sm"><MapPin className="h-4 w-4" /> {venue.location}</p>
            <h1 className="mt-3 font-serif text-5xl font-bold md:text-6xl">{venue.title}</h1>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <span className="rounded-md bg-white/16 px-3 py-2 backdrop-blur"><Star className="mr-1 inline h-4 w-4 fill-current" /> {venue.rating} rating</span>
              <span className="rounded-md bg-white/16 px-3 py-2 backdrop-blur"><Users className="mr-1 inline h-4 w-4" /> {venue.capacity}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="container grid gap-8 py-10 lg:grid-cols-[1fr_340px]">
        <div>
          <p className="text-lg leading-8 text-muted-foreground">{venue.description} Designed for hosts who want a premium, personal celebration without a payment or checkout flow.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Private family entrance", "Decorator-friendly layout", "Indoor and outdoor flow", "Consultation-ready vendor list"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border bg-card p-4">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <h2 className="font-serif text-3xl font-bold">Suggested vendors</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">{vendors.slice(0, 2).map((vendor) => <VendorCard key={vendor.title} vendor={vendor} />)}</div>
          </div>
        </div>
        <aside className="h-fit rounded-lg border bg-card p-5 shadow-soft">
          <Image src="/brand/logo.jpeg" alt="Royal Events Arabia logo" width={500} height={500} className="aspect-video w-full rounded-md object-cover" />
          <h2 className="mt-5 font-serif text-2xl font-bold">Start with a consultation</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Ask about availability, styling, capacity, vendor coordination, and family requirements.</p>
          <div className="mt-5 grid gap-3">
            <InquiryModal />
            <Button variant="outline"><Heart className="h-4 w-4" /> Save Favorite</Button>
          </div>
        </aside>
      </div>
    </section>
  );
}
