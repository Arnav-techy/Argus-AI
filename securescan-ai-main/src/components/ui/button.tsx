import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#090909] border border-almost-white rounded-[8px] h-[44px] px-[20px] text-almost-white text-[15px] font-medium hover:bg-white/5",
        ghostPill: "bg-[#edc3c40d] border-none rounded-pills py-[20px] px-[32px] text-almost-white hover:bg-[#edc3c41a]",
        compactOutline: "bg-[#f7f9fa14] border border-almost-white rounded-smallcontrols py-[9px] px-[15px] hover:bg-[#f7f9fa26]",
        textLink: "bg-transparent border border-transparent rounded-none h-[44px] px-[16px] text-steel text-[15px] font-medium hover:underline underline-offset-4",
      },
      size: {
        default: "",
        sm: "",
        lg: "",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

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
