import { cn } from "@/lib/utils";

interface Z2ZWordmarkProps {
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

export function Z2ZWordmark({ size = "md", inverted = false, className }: Z2ZWordmarkProps) {
  const sizeStyles = {
    sm: "text-xl px-2 py-0.5",
    md: "text-2xl px-2.5 py-1",
    lg: "text-4xl sm:text-5xl px-4 py-1.5",
  }[size];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-display font-bold tracking-tighter uppercase select-none transition-transform duration-150",
        inverted
          ? "bg-ink text-lime border-2 border-ink"
          : "bg-lime text-ink border-2 border-ink shadow-[3px_3px_0px_#F4F0E8]",
        sizeStyles,
        className
      )}
      aria-label="Z2Z"
    >
      <span className="leading-none">Z</span>
      <span
        className={cn(
          "inline-block leading-none -skew-x-12 px-0.5",
          inverted ? "text-paper" : "text-chaos"
        )}
      >
        2
      </span>
      <span className="leading-none">Z</span>
    </span>
  );
}
