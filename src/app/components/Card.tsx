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
                    // Variants overrides
                    variant === "default" && "border-border shadow-sm",
                    variant === "bordered" && "border-2 border-border shadow-none",
                    variant === "elevated" && "shadow-md border-transparent",

                    // Padding
                    padding === "none" && "p-0",
                    padding === "sm" && "p-3",
                    padding === "md" && "p-5",
                    padding === "lg" && "p-8",

                    // Hover
                    hoverable && "hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer",
                    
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
