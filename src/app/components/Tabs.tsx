"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

export interface TabItem {
    value: string;
    label: string;
    icon?: React.ReactNode;
    disabled?: boolean;
}

export interface TabsProps {
    /** Tab items */
    items: TabItem[];
    /** Active tab value */
    value?: string;
    /** Default active tab */
    defaultValue?: string;
    /** Change handler */
    onChange?: (value: string) => void;
    /** Variant */
    variant?: "default" | "pills" | "underline";
    /** Custom className */
    className?: string;
}

/**
 * Tabs component
 */
export const Tabs: React.FC<TabsProps> = ({
    items,
    value: controlledValue,
    defaultValue,
    onChange,
    variant = "default",
    className,
}) => {
    const [internalValue, setInternalValue] = useState(
        defaultValue || items[0]?.value || ""
    );
    const activeValue = controlledValue ?? internalValue;

    const handleChange = (val: string) => {
        setInternalValue(val);
        onChange?.(val);
    };

    return (
        <div
            role="tablist"
            className={cn(
                "flex",
                variant === "default" &&
                "bg-slate-100 p-1 rounded-lg gap-1",
                variant === "pills" && "gap-2 flex-wrap",
                variant === "underline" &&
                "border-b border-slate-200 gap-0",
                className
            )}
        >
            {items.map((item) => (
                <button
                    key={item.value}
                    role="tab"
                    aria-selected={activeValue === item.value}
                    disabled={item.disabled}
                    onClick={() => handleChange(item.value)}
                    className={cn(
                        "inline-flex items-center gap-2 font-medium transition-all duration-200 cursor-pointer",
                        "focus:outline-none",

                        // Default variant
                        variant === "default" && [
                            "px-3 py-1.5 rounded-md text-sm",
                            activeValue === item.value
                                ? "bg-white text-slate-900 shadow-sm"
                                : "text-slate-600 hover:text-slate-900",
                        ],

                        // Pills variant
                        variant === "pills" && [
                            "px-4 py-2 rounded-full text-sm",
                            activeValue === item.value
                                ? "bg-primary text-white shadow-md"
                                : "bg-slate-100 text-slate-700 hover:bg-slate-200",
                        ],

                        // Underline variant
                        variant === "underline" && [
                            "px-4 py-3 text-sm border-b-2 -mb-px",
                            activeValue === item.value
                                ? "border-primary text-primary font-semibold"
                                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300",
                        ],

                        item.disabled && "opacity-50 cursor-not-allowed"
                    )}
                >
                    {item.icon}
                    {item.label}
                </button>
            ))}
        </div>
    );
};
