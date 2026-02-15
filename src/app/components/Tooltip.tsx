"use client";

import { cn } from "@/lib/utils";
import {
  Tooltip as UiTooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
 * Tooltip component wrapper around UI Tooltip
 * @deprecated Use @/components/ui/tooltip directly
 */
export const Tooltip: React.FC<TooltipProps> = ({
    content,
    position = "top",
    className,
    children,
}) => {
    return (
        <TooltipProvider>
            <UiTooltip delayDuration={200}>
                <TooltipTrigger asChild>
                    <div className={cn("inline-flex cursor-default", className)}>
                        {children}
                    </div>
                </TooltipTrigger>
                <TooltipContent 
                    side={position} 
                    className="bg-slate-900 text-slate-50 border-slate-800 px-2.5 py-1.5 text-xs font-medium shadow-xl"
                    sideOffset={8}
                >
                    <p>{content}</p>
                </TooltipContent>
            </UiTooltip>
        </TooltipProvider>
    );
};
