import Link from "next/link";
import { Instagram, Mail, MessageCircle, MapPin } from "lucide-react";
import { brand } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container grid gap-8 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <h2 className="font-cursive text-2xl font-bold">{brand.name}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            Turning moments into unforgettable experiences across weddings, birthdays, corporate events, and private celebrations in Muscat, Oman.
          </p>
        </div>
        <div className="grid gap-3 text-sm">
          <Link href="/">Home</Link>
          <Link href="/inquiry">Inquiry</Link>
          <a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <div className="grid gap-3 text-sm text-muted-foreground">
          <a href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" /> {brand.whatsapp}
          </a>
          <a href={brand.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2">
            <Instagram className="h-4 w-4" /> Instagram
          </a>
          <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> {brand.email}</span>
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {brand.location}</span>
        </div>
      </div>
    </footer>
  );
}
