import { Mark } from "@/components/brand/Brand";

/** Quiet placeholder while a page streams in. */
export function PageSkeleton() {
  return (
    <div className="flex min-h-[80svh] items-center justify-center pt-16 text-stone" role="status">
      <Mark size={40} className="animate-pulse" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
