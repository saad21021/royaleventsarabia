import Image from "next/image";
import Link from "next/link";
import { Instagram, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { brand, categories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/motion";

const services = [
  "Wedding Planning & Management",
  "Corporate Events & Conferences",
  "Birthday & Anniversary Celebrations",
  "Product Launches & Brand Activations",
  "Stage, Sound & Lighting Setup",
  "Decor & Theme Design",
  "Catering & Entertainment Coordination"
];

const reasons = [
  "Professional & Experienced Team",
  "Creative Event Concepts",
  "Attention to Every Detail",
  "Customized & Budget Friendly Packages",
  "Reliable Vendor Network",
  "On-Time Execution"
];

export default function Home() {
  return (
    <>
      <section className="border-b bg-[linear-gradient(135deg,hsl(var(--background))_0%,hsl(var(--accent))_64%,hsl(var(--secondary))_100%)]">
        <div className="container grid min-h-[calc(100vh-4rem)] gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <FadeIn>
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card/80 px-3 py-1 text-sm font-semibold text-primary shadow-sm">
                <Sparkles className="h-4 w-4" />
                Muscat, Oman
              </div>
              <h1 className="font-cursive text-5xl font-bold leading-[1.03] md:text-7xl">Welcome to Royal Events Arabia</h1>
              <p className="mt-5 text-2xl font-semibold text-primary">Turning Moments Into Unforgettable Experiences!!</p>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                At Royal Events Arabia we specialize in creating extraordinary events that leave lasting impressions. From birthdays, elegant weddings and corporate conferences to private celebrations and grand social gatherings, we bring creativity, precision, and passion to every detail.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <a href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    Contact Us
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={brand.instagram} target="_blank" rel="noreferrer">
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                </Button>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-lg border bg-white p-4 shadow-soft sm:col-span-2">
                <Image src="/brand/logo.jpeg" alt="Royal Events Arabia logo" width={1200} height={900} priority className="mx-auto max-h-[430px] w-[112%] max-w-none object-contain" />
              </div>
              <div className="overflow-hidden rounded-lg border bg-white p-3 shadow-sm">
                <Image src="/brand/coming-soon.jpeg" alt="Royal Events Arabia balloon decor" width={900} height={900} className="mx-auto aspect-square w-[112%] max-w-none object-contain" />
              </div>
              <div className="overflow-hidden rounded-lg border bg-white p-3 shadow-sm">
                <Image src="/brand/arabic-coming-soon.jpeg" alt="Royal Events Arabia Arabic logo artwork" width={900} height={900} className="mx-auto aspect-square w-[112%] max-w-none object-contain" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="container py-14">
        <FadeIn>
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Celebrate beautifully</p>
            <h2 className="mt-2 font-cursive text-4xl font-bold">Event categories</h2>
          </div>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <FadeIn key={category.title} delay={index * 0.04}>
                <Card className="h-full p-7 transition hover:-translate-y-1 hover:shadow-soft">
                  <span className="inline-flex rounded-md bg-accent p-4 text-accent-foreground">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-8 font-cursive text-3xl font-bold">{category.title}</h3>
                  <p className="mt-3 text-lg leading-8 text-muted-foreground">{category.description}</p>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="bg-card py-14">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn>
            <div>
              <h2 className="font-cursive text-4xl font-bold">Creating extraordinary events</h2>
              <div className="mt-5 space-y-5 text-lg leading-8 text-muted-foreground">
                <p>
                  Our team works closely with clients to design personalized experiences that reflect their vision, style, and goals. From venue selection and decor to entertainment, catering, and event coordination, we handle every aspect seamlessly so you can enjoy the moment stress-free.
                </p>
                <p>
                  Whether it is an intimate gathering or a large-scale celebration, we are committed to delivering memorable experiences with elegance and excellence.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <Card className="p-6">
              <h3 className="font-cursive text-3xl font-bold">Our Services</h3>
              <ul className="mt-5 grid gap-3 text-muted-foreground">
                {services.map((service) => (
                  <li key={service} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </FadeIn>
        </div>
      </section>

      <section className="container grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeIn>
          <Card className="p-6">
            <h2 className="font-cursive text-4xl font-bold">Why Choose Us?</h2>
            <ul className="mt-6 grid gap-3 text-muted-foreground sm:grid-cols-2">
              {reasons.map((reason) => (
                <li key={reason} className="rounded-md border bg-background p-4 font-medium">{reason}</li>
              ))}
            </ul>
          </Card>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">A Note From the Visionary</p>
            <h2 className="mt-2 font-cursive text-4xl font-bold">With Vision and Gratitude</h2>
            <div className="mt-5 space-y-5 text-lg leading-8 text-muted-foreground">
              <p>
                At Royal Events Arabia my vision was born from a passion for creating experiences that inspire emotion, celebrate elegance, and leave lasting impressions. I believe that every event tells a unique story, a story of love, success, celebration, and unforgettable moments.
              </p>
              <p>
                The purpose is to transform those stories into extraordinary realities through creativity, sophistication, and flawless execution.
              </p>
              <p>
                From intimate celebrations to grand luxury events, every detail is thoughtfully curated to reflect excellence and timeless beauty. Our commitment goes beyond planning events; we strive to craft experiences that resonate long after the final moment.
              </p>
              <p>
                As we continue this journey, we remain dedicated to innovation, perfection, and delivering unparalleled experiences for our clients.
              </p>
              <p>
                Thank you for allowing us to be part of your most cherished occasions.
              </p>
            </div>
            <div className="mt-6 border-l-4 border-primary pl-4">
              <p className="font-cursive text-2xl font-bold">Sanaa Omar</p>
              <p className="text-muted-foreground">Founder & Visionary</p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="container pb-16">
        <div className="overflow-hidden rounded-lg bg-foreground p-8 text-background md:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="font-cursive text-4xl font-bold">Let&apos;s Create Something Amazing</h2>
              <p className="mt-3 max-w-2xl text-background/75">
                Your perfect event starts here. Contact us today to discuss your ideas and let us turn them into reality.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm text-background/80">
                <a href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {brand.whatsapp}
                </a>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Muscat, Oman
                </span>
                <a href={brand.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
              </div>
            </div>
            <Button asChild variant="secondary" size="lg">
              <Link href="/inquiry">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
