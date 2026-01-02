import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-5xl"
  };

  return (
    <div className={cn("flex items-center space-x-3", className)}>
      <div className={cn("logo-c font-bold", sizeClasses[size])}>C</div>
      <div className={cn("font-semibold text-brand-dark", {
        "text-lg": size === "sm",
        "text-xl": size === "md",
        "text-2xl": size === "lg"
      })}>
        COMS MART
      </div>
    </div>
  );
}
