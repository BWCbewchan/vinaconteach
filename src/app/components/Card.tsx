"use client";

import { forwardRef } from "react";
import { Card as UiCard } from "@/components/ui/card";
import { StatCard as UiStatCard, type StatCardProps as UiStatCardProps } from "@/components/ui/stat-card";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Card variant */
    variant?: "default" | "bordered" | "elevated";
    /** Padding size */
    padding?: "none" | "sm" | "md" | "lg";
    /** Hover effect */
    hoverable?: boolean;
}

/**
 * Card container component wrapper
 * @deprecated Use @/components/ui/card and its subcomponents directly
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ variant = "default", padding = "md", hoverable = false, className, ...props }, ref) => {
        return (
            <UiCard
                ref={ref}
                className={cn(
                    "bg-white dark:bg-slate-950",
                    // Variants overrides
                    variant === "default" && "border-slate-200 dark:border-slate-800 shadow-sm",
                    variant === "bordered" && "border-2 border-slate-200 dark:border-slate-800 shadow-none",
                    variant === "elevated" && "shadow-lg border-transparent",

                    // Padding
                    padding === "none" && "p-0",
                    padding === "sm" && "p-4",
                    padding === "md" && "p-6",
                    padding === "lg" && "p-8",

                    // Hover
                    hoverable && "hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200",
                    
                    className
                )}
                {...props}
            />
        );
    }
);
Card.displayName = "Card";

export type StatCardProps = UiStatCardProps;
/**
 * StatCard for displaying statistics/KPIs
 * @deprecated Use @/components/ui/stat-card directly
 */
export const StatCard = UiStatCard;
