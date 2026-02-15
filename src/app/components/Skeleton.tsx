"use client";

import { cn } from "@/lib/utils";

export interface SkeletonProps {
    variant?: "text" | "circular" | "rectangular";
    width?: string | number;
    height?: string | number;
    lines?: number;
    className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    variant = "text",
    width,
    height,
    lines = 1,
    className,
}) => {
    if (variant === "text" && lines > 1) {
        return (
            <div className={cn("space-y-2", className)}>
                {Array.from({ length: lines }).map((_, i) => (
                    <div
                        key={i}
                        className={cn(
                            "animate-shimmer rounded-md",
                            i === lines - 1 ? "w-3/4" : "w-full",
                            "h-4"
                        )}
                        style={{ width: i === lines - 1 ? "75%" : width, height }}
                    />
                ))}
            </div>
        );
    }

    return (
        <div
            className={cn(
                "animate-shimmer",
                variant === "text" && "rounded-md h-4 w-full",
                variant === "circular" && "rounded-full",
                variant === "rectangular" && "rounded-lg",
                className
            )}
            style={{ width, height }}
        />
    );
};
