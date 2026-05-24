import { services, vendors } from "@/lib/data";
import { ServiceCard, VendorCard } from "@/components/cards";
import { EmptyState } from "@/components/loading-states";

export default function ServicesPage() {
  return (
    <section className="container py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Event services</p>
        <h1 className="mt-2 font-serif text-5xl font-bold">Vendors for every celebration detail</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Compare decorators, caterers, photographers, entertainers, and planners through an inquiry-first experience.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => <ServiceCard key={service.title} service={service} />)}
      </div>
      <div className="mt-14">
        <h2 className="mb-5 font-serif text-3xl font-bold">Recommended vendors</h2>
        <div className="grid gap-5 md:grid-cols-3">{vendors.map((vendor) => <VendorCard key={vendor.title} vendor={vendor} />)}</div>
      </div>
      <div className="mt-10"><EmptyState title="No shortlisted services yet" action="Use favorites to build a planning board for your next event." /></div>
    </section>
  );
}
