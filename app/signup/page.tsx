import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  return (
    <section className="container grid min-h-[calc(100vh-9rem)] place-items-center py-10">
      <form className="w-full max-w-md rounded-lg border bg-card p-6 shadow-soft">
        <h1 className="font-serif text-4xl font-bold">Create account</h1>
        <p className="mt-2 text-sm text-muted-foreground">Save venues, contact vendors, and track inquiry conversations.</p>
        <div className="mt-6 grid gap-4">
          <Input placeholder="Full name" />
          <Input placeholder="Email address" type="email" />
          <Input placeholder="WhatsApp number" />
          <Input placeholder="Password" type="password" />
          <Button>Sign up</Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Already have an account? <Link className="font-semibold text-primary" href="/login">Sign in</Link></p>
      </form>
    </section>
  );
}
