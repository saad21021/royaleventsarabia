"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { brand } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/venues", label: "Venues" },
  { href: "/services", label: "Services" },
  { href: "/inquiry", label: "Inquiry" },
  { href: "/dashboard/user", label: "Dashboard" }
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
          <Button asChild size="sm">
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-background p-5 md:hidden">
          <div className="flex items-center justify-between">
            <span className="font-cursive text-2xl font-bold">{brand.name}</span>
            <button aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-8 grid gap-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-md border p-4 text-lg font-semibold">
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3">
              <ThemeToggle />
              <Button asChild className="flex-1">
                <Link href="/inquiry" onClick={() => setOpen(false)}>Send Inquiry</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
