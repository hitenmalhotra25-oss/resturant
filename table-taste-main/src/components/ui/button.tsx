import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 rounded-md",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-md",
        outline: "border-2 border-current bg-transparent hover:bg-primary hover:text-primary-foreground hover:border-primary rounded-md",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md",
        ghost: "hover:bg-accent hover:text-accent-foreground rounded-md",
        link: "text-primary underline-offset-4 hover:underline",
        // Restaurant-specific variants
        hero: "bg-primary text-primary-foreground uppercase tracking-widest font-semibold hover:opacity-90 hover:-translate-y-0.5 rounded-sm",
        heroOutline: "border-2 border-primary-foreground text-primary-foreground uppercase tracking-widest font-semibold hover:bg-primary-foreground hover:text-foreground rounded-sm",
        gold: "uppercase tracking-widest font-semibold text-foreground hover:opacity-90 hover:-translate-y-0.5 rounded-sm",
        reserve: "bg-primary text-primary-foreground uppercase tracking-widest font-semibold hover:opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-1 rounded-sm",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

// Gold gradient style for the gold variant
const goldGradientStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, hsl(38 70% 50%), hsl(35 60% 40%))",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
