import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <section className="container grid min-h-[calc(100vh-9rem)] place-items-center py-10">
      <form className="w-full max-w-md rounded-lg border bg-card p-6 shadow-soft">
        <h1 className="font-serif text-4xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to manage inquiries and saved favorites.</p>
        <div className="mt-6 grid gap-4">
          <Input placeholder="Email address" type="email" />
          <Input placeholder="Password" type="password" />
          <Button>Sign in</Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">New to Royal Events Arabia? <Link className="font-semibold text-primary" href="/signup">Create an account</Link></p>
      </form>
    </section>
  );
}
