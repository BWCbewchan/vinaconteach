"use client";

import { Separator as UiSeparator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  label?: string;
  className?: string;
}

/**
 * Divider component wrapper around UI Separator
 * @deprecated Use @/components/ui/separator directly
 */
export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  label,
  className,
}) => {
  if (label && orientation === "horizontal") {
    return (
      <div className={cn("flex items-center gap-4 py-4", className)} role="separator">
        <UiSeparator className="flex-1 bg-slate-100 dark:bg-slate-800" />
        <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.1em] select-none">
          {label}
        </span>
        <UiSeparator className="flex-1 bg-slate-100 dark:bg-slate-800" />
      </div>
    );
  }

  return (
    <UiSeparator
      orientation={orientation}
      className={cn("bg-slate-100 dark:bg-slate-800", className)}
    />
  );
};
