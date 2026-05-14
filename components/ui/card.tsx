import { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-ivory/30 bg-ivory/10 p-6 backdrop-blur-md shadow-glass transition duration-300",
        className
      )}
      {...props}
    />
  );
}
