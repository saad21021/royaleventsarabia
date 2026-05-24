import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Instagram, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { categories, brand, venues, vendors } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SearchBar } from "@/components/search-bar";
import { VenueCard, VendorCard } from "@/components/cards";
import { GalleryGrid } from "@/components/gallery-grid";
import { Testimonials } from "@/components/testimonials";
import { FadeIn } from "@/components/motion";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-[linear-gradient(135deg,hsl(var(--background))_0%,hsl(var(--accent))_58%,hsl(var(--secondary))_100%)]">
        <div className="container grid min-h-[calc(100vh-4rem)] items-center gap-10 py-10 md:grid-cols-[1.05fr_.95fr]">
          <FadeIn>
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card/75 px-3 py-1 text-sm font-medium text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Inquiry-only event discovery in Oman
              </div>
              <h1 className="font-serif text-5xl font-bold leading-[1.02] tracking-normal md:text-7xl">{brand.name}</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Discover premium venues, decorators, caterers, photographers, and celebration services for personal, family, and corporate events.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/venues">Explore Venues <ArrowRight className="h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/inquiry">Send Inquiry</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <a href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} className="flex items-center gap-2" target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> {brand.whatsapp}</a>
                <a href={brand.instagram} className="flex items-center gap-2" target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" /> Instagram</a>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.12} className="relative">
            <div className="relative mx-auto max-w-[540px] overflow-hidden rounded-lg border bg-white shadow-glow">
              <Image src="/brand/arabic-coming-soon.jpeg" alt="Royal Events Arabia carriage and balloons" width={900} height={900} priority className="h-full w-full object-cover" />
            </div>
          </FadeIn>
        </div>
        <div className="container -mt-10 pb-8">
          <SearchBar />
        </div>
      </section>

      <section className="container py-16">
        <FadeIn>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Celebrate beautifully</p>
              <h2 className="mt-2 font-serif text-4xl font-bold">Event categories</h2>
            </div>
            <Button asChild variant="ghost"><Link href="/services">Browse all</Link></Button>
          </div>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <FadeIn key={category.title} delay={index * 0.04}>
                <Card className="h-full p-5 transition hover:-translate-y-1 hover:shadow-soft">
                  <span className="inline-flex rounded-md bg-accent p-3 text-accent-foreground"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 font-serif text-2xl font-bold">{category.title}</h3>
                  <p className="mt-2 leading-6 text-muted-foreground">{category.description}</p>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="container">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-4xl font-bold">Featured venues</h2>
              <p className="mt-2 text-muted-foreground">Elegant spaces for weddings, birthdays, private parties, and family functions.</p>
            </div>
            <Button asChild variant="outline"><Link href="/venues">View venues</Link></Button>
          </div>
          <div className="grid gap-5 md:grid-cols-3">{venues.map((venue) => <VenueCard key={venue.id} venue={venue} />)}</div>
        </div>
      </section>

      <section className="container py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl font-bold">Popular vendors</h2>
            <p className="mt-2 text-muted-foreground">Discover decorators, caterers, photographers, and event professionals.</p>
          </div>
          <Button asChild variant="outline"><Link href="/services">View services</Link></Button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">{vendors.map((vendor) => <VendorCard key={vendor.title} vendor={vendor} />)}</div>
      </section>

      <section className="bg-card py-16">
        <div className="container">
          <div className="mb-8">
            <h2 className="font-serif text-4xl font-bold">Gallery showcase</h2>
            <p className="mt-2 text-muted-foreground">Mood-rich inspiration for venues, table design, decor, and photography.</p>
          </div>
          <GalleryGrid />
        </div>
      </section>

      <section className="container py-16">
        <div className="mb-8">
          <h2 className="font-serif text-4xl font-bold">Trusted by hosts</h2>
          <p className="mt-2 text-muted-foreground">A calmer way to compare options, shortlist favorites, and start conversations.</p>
        </div>
        <Testimonials />
      </section>

      <section className="container pb-16">
        <div className="overflow-hidden rounded-lg bg-foreground p-8 text-background md:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <Sparkles className="h-7 w-7 text-primary" />
              <h2 className="mt-4 font-serif text-4xl font-bold">Plan your next Royal moment</h2>
              <p className="mt-3 max-w-2xl text-background/75">Send one inquiry and start coordinating with the venue or vendor that fits your occasion.</p>
            </div>
            <Button asChild variant="secondary" size="lg"><Link href="/inquiry">Book Consultation</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
