import { ButtonHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset/50 disabled:cursor-not-allowed disabled:opacity-60",
          variant === "primary" &&
            "bg-sunset text-ivory shadow-cta hover:-translate-y-0.5 hover:bg-sunset/90",
          variant === "ghost" && "bg-ivory/10 text-ivory backdrop-blur-sm hover:bg-ivory/20",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
