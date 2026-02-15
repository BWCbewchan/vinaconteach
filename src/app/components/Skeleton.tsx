"use client";

import { Skeleton as UiSkeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface SkeletonProps {
    variant?: "text" | "circular" | "rectangular";
    width?: string | number;
    height?: string | number;
    lines?: number;
    className?: string;
}

/**
 * Skeleton component wrapper around UI Skeleton
 * @deprecated Use @/components/ui/skeleton directly
 */
export const Skeleton: React.FC<SkeletonProps> = ({
    variant = "text",
    width,
    height,
    lines = 1,
    className,
}) => {
    const baseClass = "bg-slate-200/60 dark:bg-slate-800/60 animate-pulse";

    if (variant === "text" && lines > 1) {
        return (
            <div className={cn("space-y-2.5", className)}>
                {Array.from({ length: lines }).map((_, i) => (
                    <UiSkeleton
                        key={i}
                        className={cn(
                            baseClass,
                            "rounded-md h-4",
                            i === lines - 1 ? "w-3/4" : "w-full"
                        )}
                        style={{ width: i === lines - 1 ? "75%" : width, height }}
                    />
                ))}
            </div>
        );
    }

    return (
        <UiSkeleton
            className={cn(
                baseClass,
                variant === "text" && "rounded-md h-4 w-full",
                variant === "circular" && "rounded-full",
                variant === "rectangular" && "rounded-lg",
                className
            )}
            style={{ width, height }}
        />
    );
};
