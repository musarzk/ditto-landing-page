import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-navy text-white hover:bg-navy-700 shadow-sm hover:-translate-y-0.5",
        accent:
          "bg-coolblue text-white hover:bg-navy-700 shadow-sm hover:-translate-y-0.5",
        whatsapp:
          "bg-[#128C7E] text-white hover:bg-[#0e7267] shadow-sm hover:-translate-y-0.5",
        gold: "bg-gold text-navy-950 hover:bg-gold-muted shadow-sm hover:-translate-y-0.5",
        outline:
          "border border-lightgrey-border bg-white text-navy hover:bg-lightgrey hover:border-navy/30",
        ghost: "text-navy hover:bg-lightgrey",
        white:
          "bg-white text-navy hover:bg-lightgrey shadow-sm hover:-translate-y-0.5",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
