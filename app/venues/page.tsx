import { venues } from "@/lib/data";
import { FilterSidebar } from "@/components/filter-sidebar";
import { SearchBar } from "@/components/search-bar";
import { VenueCard } from "@/components/cards";
import { CardSkeletons } from "@/components/loading-states";

export default function VenuesPage() {
  return (
    <section className="container py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Explore venues</p>
        <h1 className="mt-2 font-serif text-5xl font-bold">Spaces for unforgettable gatherings</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Browse curated venues and send inquiries directly for availability, capacity, and event details.</p>
      </div>
      <SearchBar />
      <div className="mt-8 grid gap-6 lg:grid-cols-[260px_1fr]">
        <FilterSidebar />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {venues.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
        </div>
      </div>
      <div className="mt-12">
        <h2 className="mb-4 font-serif text-3xl font-bold">Loading preview</h2>
        <CardSkeletons />
      </div>
    </section>
  );
}
