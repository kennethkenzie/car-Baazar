import { cn } from "@/lib/utils";

const VARIANT_STYLES = {
  default: "bg-slate-100 text-slate-700",
  destructive: "bg-red-50 text-red-600 border border-red-100",
  success: "bg-green-50 text-green-700 border border-green-100",
};

export function Badge({
  children,
  className,
  variant = "default"
}: {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof VARIANT_STYLES;
}) {
  return (
    <span className={cn(
      "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
      VARIANT_STYLES[variant],
      className
    )}>
      {children}
    </span>
  );
}
