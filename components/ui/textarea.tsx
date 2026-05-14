import { TextareaHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "min-h-28 w-full rounded-xl border border-forest/20 bg-ivory/90 px-4 py-3 text-sm text-forest placeholder:text-forest/50 outline-none transition focus:border-sunset/60",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
