import { Instagram, MessageCircle, Send } from "lucide-react";
import { brand, categories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function InquiryPage() {
  return (
    <section className="container grid gap-10 py-10 lg:grid-cols-[.9fr_1.1fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Inquiry</p>
        <h1 className="mt-2 font-serif text-5xl font-bold">Tell vendors what you are planning</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">Share the event type, guest count, preferred date, and the services you need. Vendors can respond with availability and consultation details.</p>
        <div className="mt-8 grid gap-3 text-sm">
          <a className="flex items-center gap-2" href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> {brand.whatsapp}</a>
          <a className="flex items-center gap-2" href={brand.instagram} target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" /> Royal Events Arabia Instagram</a>
        </div>
      </div>
      <form className="grid gap-4 rounded-lg border bg-card p-5 shadow-soft">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input placeholder="Full name" />
          <Input placeholder="WhatsApp number" defaultValue={brand.whatsapp} />
          <Input placeholder="Event date" />
          <Input placeholder="Guest count" />
        </div>
        <select className="h-11 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring">
          {categories.map((category) => <option key={category.title}>{category.title}</option>)}
        </select>
        <textarea className="min-h-40 rounded-md border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Describe your venue, decor, catering, photography, or consultation needs" />
        <div className="flex flex-wrap gap-3">
          <Button><Send className="h-4 w-4" /> Send Inquiry</Button>
          <Button variant="outline">Request Details</Button>
        </div>
      </form>
    </section>
  );
}
