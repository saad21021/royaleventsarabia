"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function InquiryModal() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button>Book Consultation</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 grid w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border bg-card p-5 shadow-soft">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-serif text-2xl font-bold">Send event inquiry</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">Share the basics and the vendor can follow up with availability and details.</Dialog.Description>
            </div>
            <Dialog.Close aria-label="Close"><X className="h-5 w-5" /></Dialog.Close>
          </div>
          <div className="grid gap-3">
            <Input placeholder="Your name" />
            <Input placeholder="WhatsApp number" />
            <Input placeholder="Event type" />
            <textarea className="min-h-28 rounded-md border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Tell us about your event" />
          </div>
          <Button>Send Inquiry</Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
