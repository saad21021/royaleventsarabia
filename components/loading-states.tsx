import { Skeleton } from "@/components/ui/skeleton";

export function CardSkeletons() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="rounded-lg border p-3">
          <Skeleton className="aspect-[4/3] w-full" />
          <Skeleton className="mt-4 h-5 w-2/3" />
          <Skeleton className="mt-2 h-4 w-1/2" />
          <Skeleton className="mt-4 h-10 w-full" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, action }: { title: string; action: string }) {
  return (
    <div className="rounded-lg border border-dashed p-8 text-center">
      <p className="font-serif text-2xl font-bold">{title}</p>
      <p className="mt-2 text-sm text-muted-foreground">{action}</p>
    </div>
  );
}
