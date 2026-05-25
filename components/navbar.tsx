"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { brand } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/inquiry", label: "Inquiry" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/86 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/brand/logo.jpeg" alt="Royal Events Arabia logo" width={42} height={42} className="h-10 w-10 rounded-md object-cover" />
          <span className="font-cursive text-xl font-bold tracking-normal">{brand.name}</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button asChild variant="outline" size="sm">
            <a href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
          <Button asChild size="sm"><Link href="/inquiry">Contact</Link></Button>
        </div>
        <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t bg-background shadow-soft md:hidden">
          <div className="container grid gap-3 py-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-md border bg-card p-3 text-base font-semibold">
                {link.label}
              </Link>
            ))}
            <div className="grid grid-cols-[auto_1fr_1fr] gap-2">
              <ThemeToggle />
              <Button asChild variant="outline">
                <a href={brand.instagram} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
              </Button>
              <Button asChild>
                <a href={`https://wa.me/${brand.whatsapp.replace("+", "")}`} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
