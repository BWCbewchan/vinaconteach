"use client";

import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";

export interface TooltipProps {
    /** Tooltip content */
    content: string;
    /** Position */
    position?: "top" | "bottom" | "left" | "right";
    /** Custom className */
    className?: string;
    /** Children (trigger) */
    children: React.ReactNode;
}

/**
 * Tooltip component
 */
export const Tooltip: React.FC<TooltipProps> = ({
    content,
    position = "top",
    className,
    children,
}) => {
    const [visible, setVisible] = useState(false);

    const positionClasses = {
        top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
        left: "right-full top-1/2 -translate-y-1/2 mr-2",
        right: "left-full top-1/2 -translate-y-1/2 ml-2",
    };

    return (
        <div
            className={cn("relative inline-flex", className)}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
            onFocus={() => setVisible(true)}
            onBlur={() => setVisible(false)}
        >
            {children}
            {visible && (
                <div
                    role="tooltip"
                    className={cn(
                        "absolute z-50 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 rounded-lg",
                        "whitespace-nowrap animate-fade-in pointer-events-none",
                        "",
                        positionClasses[position]
                    )}
                >
                    {content}
                </div>
            )}
        </div>
    );
};
