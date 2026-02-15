"use client";

import { Badge as UiBadge, type BadgeProps as UiBadgeProps } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface BadgeProps {
    /** Badge variant */
    variant?:
    | "default"
    | "primary"
    | "success"
    | "warning"
    | "danger"
    | "draft"
    | "lms"
    | "crm"
    | "landing";
    /** Badge size */
    size?: "sm" | "md" | "lg";
    /** Dot indicator */
    dot?: boolean;
    /** Custom className */
    className?: string;
    /** Content */
    children: React.ReactNode;
}

/**
 * Badge component wrapper around UI Badge
 * @deprecated Use @/components/ui/badge directly
 */
export const Badge: React.FC<BadgeProps> = ({
    variant = "default",
    size = "md",
    dot = false,
    className,
    children,
}) => {
    // Map variants to standard UI variants or use custom classes if not supported
    let uiVariant: UiBadgeProps["variant"] = "default";
    let customClass = "";

    switch (variant) {
        case "default":
            uiVariant = "secondary";
            break;
        case "primary":
            uiVariant = "default";
            break;
        case "success":
            uiVariant = "default";
            customClass = "bg-emerald-100 text-emerald-700 hover:bg-emerald-100/80 border-transparent dark:bg-emerald-500/20 dark:text-emerald-400";
            break;
        case "warning":
            uiVariant = "default";
            customClass = "bg-amber-100 text-amber-700 hover:bg-amber-100/80 border-transparent dark:bg-amber-500/20 dark:text-amber-400";
            break;
        case "danger":
            uiVariant = "destructive";
            break;
        case "draft":
            uiVariant = "secondary";
            customClass = "bg-slate-100 text-slate-500 hover:bg-slate-100/80 dark:bg-slate-800 dark:text-slate-400";
            break;
        case "lms":
            uiVariant = "default";
            customClass = "bg-emerald-100 text-emerald-700 hover:bg-emerald-100/80 border-transparent dark:bg-emerald-500/20 dark:text-emerald-400";
            break;
        case "crm":
            uiVariant = "default";
            customClass = "bg-orange-100 text-orange-700 hover:bg-orange-100/80 border-transparent dark:bg-orange-500/20 dark:text-orange-400";
            break;
        case "landing":
            uiVariant = "default";
            customClass = "bg-purple-100 text-purple-700 hover:bg-purple-100/80 border-transparent dark:bg-purple-500/20 dark:text-purple-400";
            break;
    }

    const sizeClasses = {
        sm: "text-[10px] px-1.5 py-0",
        md: "text-xs px-2.5 py-0.5",
        lg: "text-sm px-3 py-1",
    };

    return (
        <UiBadge
            variant={uiVariant}
            className={cn(
                "font-medium",
                sizeClasses[size],
                customClass,
                className
            )}
        >
            {dot && (
                <span
                    className={cn(
                        "mr-1.5 w-1 h-1 rounded-full animate-pulse",
                        variant === "success" && "bg-emerald-500",
                        variant === "warning" && "bg-amber-500",
                        variant === "danger" && "bg-red-500",
                        variant === "draft" && "bg-slate-400",
                        variant === "primary" && "bg-primary",
                        variant === "default" && "bg-slate-400",
                        variant === "lms" && "bg-emerald-500",
                        variant === "crm" && "bg-orange-500",
                        variant === "landing" && "bg-purple-500"
                    )}
                />
            )}
            {children}
        </UiBadge>
    );
};
