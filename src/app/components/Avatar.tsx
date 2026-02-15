"use client";

import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AvatarProps {
    /** Image URL */
    src?: string;
    /** Alt text */
    alt?: string;
    /** Initials fallback */
    name?: string;
    /** Size */
    size?: "sm" | "md" | "lg" | "xl";
    /** Status dot */
    status?: "online" | "offline" | "away" | "busy";
    /** Custom className */
    className?: string;
}

/**
 * Avatar component wrapper around UI Avatar
 * @deprecated Use @/components/ui/avatar directly
 */
export const Avatar: React.FC<AvatarProps> = ({
    src,
    alt = "Avatar",
    name,
    size = "md",
    status,
    className,
}) => {
    const getInitials = (n: string) => {
        return n
            .split(" ")
            .map((w) => w[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const sizeClasses = {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
        xl: "h-16 w-16 text-lg",
    };

    const statusClasses = {
        online: "bg-emerald-500",
        offline: "bg-slate-400",
        away: "bg-amber-500",
        busy: "bg-red-500",
    };

    const dotSize = {
        sm: "w-2 h-2 border",
        md: "w-2.5 h-2.5 border-2",
        lg: "w-3 h-3 border-2",
        xl: "w-3.5 h-3.5 border-2",
    };

    return (
        <div className={cn("relative inline-flex", className)}>
            <UiAvatar className={cn(sizeClasses[size])}>
                <AvatarImage src={src} alt={alt} className="object-cover" />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {name ? getInitials(name) : <User className="w-1/2 h-1/2" />}
                </AvatarFallback>
            </UiAvatar>
            {status && (
                <span
                    className={cn(
                        "absolute bottom-0 right-0 rounded-full border-white",
                        statusClasses[status],
                        dotSize[size]
                    )}
                    aria-label={`Status: ${status}`}
                />
            )}
        </div>
    );
};
