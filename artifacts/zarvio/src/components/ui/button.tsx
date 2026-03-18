import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "gradient" | "outline" | "ghost" | "secondary" | "danger"
  size?: "default" | "sm" | "lg" | "icon" | "pill"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    const variants = {
      default: "bg-zarvio-primary text-white hover:bg-blue-700 shadow-sm",
      gradient: "bg-gradient-primary text-white shadow-glow-blue hover:brightness-110",
      outline: "border border-gray-200 dark:border-zarvio-dark-border bg-transparent hover:bg-gray-50 dark:hover:bg-zarvio-dark-border-2 text-gray-900 dark:text-white",
      ghost: "hover:bg-gray-100 dark:hover:bg-zarvio-dark-border-2 text-gray-700 dark:text-gray-300",
      secondary: "bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300",
      danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200",
    }
    
    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-8 rounded-md px-3 text-xs",
      lg: "h-12 rounded-md px-8 text-base",
      icon: "h-10 w-10",
      pill: "px-6 py-3 rounded-full text-sm font-semibold",
    }

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
