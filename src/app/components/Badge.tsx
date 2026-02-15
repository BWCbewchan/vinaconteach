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
            customClass = "bg-green-100 text-green-700 hover:bg-green-100/80 border-transparent";
            break;
        case "warning":
            uiVariant = "default";
            customClass = "bg-yellow-100 text-yellow-800 hover:bg-yellow-100/80 border-transparent";
            break;
        case "danger":
            uiVariant = "destructive";
            break;
        case "draft":
            uiVariant = "secondary";
            customClass = "bg-slate-100 text-slate-500 hover:bg-slate-100/80";
            break;
        case "lms":
            uiVariant = "default";
            customClass = "bg-green-100 text-green-700 hover:bg-green-100/80 border-transparent";
            break;
        case "crm":
            uiVariant = "default";
            customClass = "bg-orange-100 text-orange-700 hover:bg-orange-100/80 border-transparent";
            break;
        case "landing":
            uiVariant = "default";
            customClass = "bg-purple-100 text-purple-700 hover:bg-purple-100/80 border-transparent";
            break;
    }

    const sizeClasses = {
        sm: "text-xs px-2 py-0.5",
        md: "text-xs px-2.5 py-1",
        lg: "text-sm px-3 py-1",
    };

    return (
        <UiBadge
            variant={uiVariant}
            className={cn(
                sizeClasses[size],
                customClass,
                className
            )}
        >
            {dot && (
                <span
                    className={cn(
                        "mr-1.5 w-1.5 h-1.5 rounded-full",
                        variant === "success" && "bg-green-500",
                        variant === "warning" && "bg-yellow-500",
                        variant === "danger" && "bg-red-500",
                        variant === "draft" && "bg-slate-400",
                        variant === "primary" && "bg-primary",
                        variant === "default" && "bg-slate-400",
                        variant === "lms" && "bg-green-500",
                        variant === "crm" && "bg-orange-500",
                        variant === "landing" && "bg-purple-500"
                    )}
                />
            )}
            {children}
        </UiBadge>
    );
};
