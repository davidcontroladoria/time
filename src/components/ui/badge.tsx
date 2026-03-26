import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-blue-600 text-white dark:bg-blue-500",
        secondary:
          "border-transparent bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-slate-100",
        destructive:
          "border-transparent bg-red-600 text-white dark:bg-red-500",
        outline: "border-slate-300 dark:border-slate-700 dark:text-slate-100",
        success:
          "border-transparent bg-green-600 text-white dark:bg-green-500",
        warning:
          "border-transparent bg-yellow-500 text-white dark:bg-yellow-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
