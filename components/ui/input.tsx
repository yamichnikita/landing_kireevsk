import { InputHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-11 w-full rounded-xl border border-forest/20 bg-ivory/90 px-4 text-sm text-forest placeholder:text-forest/50 outline-none transition focus:border-sunset/60",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
