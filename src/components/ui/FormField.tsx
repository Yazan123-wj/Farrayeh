import type { FocusEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Underlined field style shared by every form */
export const fieldClass =
  "mt-3 w-full border-0 border-b border-ink/15 bg-transparent pb-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent";

/** Blocks past dates. Runs on focus because the pages are prerendered. */
export function limitToFuture(e: FocusEvent<HTMLInputElement>) {
  e.currentTarget.min = new Date().toLocaleDateString("en-CA");
}

export function Field({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("block", className)} htmlFor={id}>
      <span className="text-[15px] font-semibold text-ink md:text-base">
        {label}
      </span>
      {children}
    </label>
  );
}
