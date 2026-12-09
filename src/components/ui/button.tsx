import { cva, type VariantProps } from "class-variance-authority";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric disabled:pointer-events-none disabled:opacity-50", { variants: { variant: { default:"bg-electric text-white hover:bg-[#0077ed]", secondary:"bg-[#e8e8ed] text-ink hover:bg-[#dcdce1]", outline:"border border-[#86868b] text-ink hover:bg-mist", ghost:"hover:bg-mist" }, size: { default:"h-11 px-5 text-sm", sm:"h-9 px-4 text-sm", lg:"h-12 px-7" } }, defaultVariants: { variant:"default", size:"default" } });
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}
const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => <button ref={ref} className={cn(buttonVariants({variant,size}),className)} {...props} />);
Button.displayName = "Button"; export { Button, buttonVariants };
