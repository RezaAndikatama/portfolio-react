import * as React from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  variant?: "default" | "retro";
  progressBg?: string;
}

export function Progress({ className, value = 0, variant = "retro", progressBg = "bg-primary", ...props }: ProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clampedValue)}
      className={cn(
        "relative w-full overflow-hidden bg-gray-200 dark:bg-white/10",
        variant === "retro" && "border-y-4 border-x-4 border-gray-900 dark:border-white p-0.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.25)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)]",
        className,
      )}
      {...props}
    >
      <div className={cn("h-full transition-all duration-150 ease-out", progressBg)} style={{ width: `${clampedValue}%` }} />
    </div>
  );
}
