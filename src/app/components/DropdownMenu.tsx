"use client";

import { cn } from "@/lib/utils";
import {
  DropdownMenu as UiDropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

export interface DropdownMenuItemProps {
    /** Item label */
    label: string;
    /** Item icon */
    icon?: React.ReactNode;
    /** Click handler */
    onClick?: () => void;
    /** Disabled */
    disabled?: boolean;
    /** Danger/destructive item */
    danger?: boolean;
    /** Divider before this item */
    divider?: boolean;
    /** Group label before this item */
    group?: string;
}

export interface DropdownMenuProps {
    /** Trigger element */
    trigger: React.ReactNode;
    /** Menu items array */
    items: DropdownMenuItemProps[];
    /** Alignment */
    align?: "start" | "end" | "center"; // Mapped from left/right
    /** Custom class for dropdown panel */
    className?: string;
}

/**
 * Dropdown menu component wrapper around UI DropdownMenu
 * @deprecated Use @/components/ui/dropdown-menu directly
 */
export function DropdownMenu({
    trigger,
    items,
    align = "start",
    className,
}: DropdownMenuProps) {
    const [open, setOpen] = useState(false);

    // Map legacy align prop "left" -> "start", "right" -> "end"
    const sideOffset = 8;
    const alignMap: Record<string, "start" | "end" | "center"> = {
        left: "start",
        right: "end",
        center: "center"
    };
    
    // Handle alignment mapping if consumer passes legacy string (though typescript should catch it)
    const effectiveAlign = alignMap[align as string] || align;

    return (
        <UiDropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>
                {trigger}
            </DropdownMenuTrigger>
            <DropdownMenuContent 
                align={effectiveAlign} 
                sideOffset={sideOffset}
                className={cn("w-56 bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 p-1.5 shadow-xl rounded-xl", className)}
            >
                {items.map((item, index) => (
                    <div key={index}>
                        {item.group && (
                             <DropdownMenuLabel className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{item.group}</DropdownMenuLabel>
                        )}
                        {item.divider && <DropdownMenuSeparator className="bg-slate-100 dark:bg-slate-800 my-1" />}
                        <DropdownMenuItem
                            disabled={item.disabled}
                            onClick={() => {
                                item.onClick?.();
                                setOpen(false);
                            }}
                            className={cn(
                                "flex items-center px-2 py-2 text-sm rounded-md transition-colors cursor-pointer",
                                "focus:bg-slate-100 dark:focus:bg-slate-800 focus:text-slate-900 dark:focus:text-slate-100",
                                item.danger && "text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/30"
                            )}
                        >
                            {item.icon && <span className="mr-2.5 h-4 w-4 opacity-70">{item.icon}</span>}
                            <span className="font-medium">{item.label}</span>
                        </DropdownMenuItem>
                    </div>
                ))}
            </DropdownMenuContent>
        </UiDropdownMenu>
    );
}
