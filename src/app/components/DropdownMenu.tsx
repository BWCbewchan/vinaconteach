"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

export interface DropdownMenuItem {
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
}

export interface DropdownMenuProps {
    /** Trigger element */
    trigger: React.ReactNode;
    /** Menu items array */
    items: DropdownMenuItem[];
    /** Alignment */
    align?: "left" | "right";
    /** Custom class for dropdown panel */
    className?: string;
}

/**
 * Dropdown menu component triggered by button
 */
export function DropdownMenu({
    trigger,
    items,
    align = "left",
    className,
}: DropdownMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const [focusIndex, setFocusIndex] = useState(-1);

    // Close on outside click
    useEffect(() => {
        if (!isOpen) return;
        const handler = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [isOpen]);

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) {
            if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                e.preventDefault();
                setIsOpen(true);
                setFocusIndex(0);
            }
            return;
        }

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setFocusIndex((prev) =>
                    Math.min(prev + 1, items.length - 1)
                );
                break;
            case "ArrowUp":
                e.preventDefault();
                setFocusIndex((prev) => Math.max(prev - 1, 0));
                break;
            case "Enter":
            case " ":
                e.preventDefault();
                if (focusIndex >= 0) {
                    const item = items[focusIndex];
                    if (!item.disabled && item.onClick) {
                        item.onClick();
                        setIsOpen(false);
                    }
                }
                break;
            case "Escape":
                setIsOpen(false);
                setFocusIndex(-1);
                break;
        }
    };

    return (
        <div ref={menuRef} className="relative inline-block" onKeyDown={handleKeyDown}>
            {/* Trigger */}
            <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
                {trigger}
            </div>

            {/* Menu Panel */}
            {isOpen && (
                <div
                    className={cn(
                        "absolute z-50 mt-2 min-w-[200px] py-1.5 bg-white rounded-xl border border-slate-200 shadow-xl",
                        "animate-scale-in origin-top",
                        align === "right" ? "right-0" : "left-0",
                        className
                    )}
                    role="menu"
                >
                    {items.map((item, index) => (
                        <div key={index}>
                            {item.divider && (
                                <div className="h-px bg-slate-100 my-1.5" />
                            )}
                            <button
                                role="menuitem"
                                onClick={() => {
                                    if (!item.disabled) {
                                        item.onClick?.();
                                        setIsOpen(false);
                                    }
                                }}
                                disabled={item.disabled}
                                className={cn(
                                    "w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors",
                                    focusIndex === index && "bg-slate-50",
                                    item.disabled
                                        ? "text-slate-300 cursor-not-allowed"
                                        : item.danger
                                            ? "text-red-600 hover:bg-red-50"
                                            : "text-slate-700 hover:bg-slate-50"
                                )}
                                onMouseEnter={() => setFocusIndex(index)}
                            >
                                {item.icon && (
                                    <span className="flex-shrink-0 w-4 h-4">
                                        {item.icon}
                                    </span>
                                )}
                                {item.label}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
