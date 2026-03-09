import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function Button({ className, variant = "primary", ...props }: Props) {
  const variants = {
    primary: "bg-black text-white hover:bg-zinc-800",
    secondary: "bg-transparent text-black border border-black/20 hover:bg-black/5",
    ghost: "bg-transparent text-black/70 hover:text-black hover:bg-black/5",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 disabled:opacity-50 active:scale-95",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
