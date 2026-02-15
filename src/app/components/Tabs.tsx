"use client";

import { cn } from "@/lib/utils";
import { Tabs as UiTabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

export interface TabItem {
    value: string;
    label: string;
    icon?: React.ReactNode;
    disabled?: boolean;
    content?: React.ReactNode; // Added content property support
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
 * Tabs component wrapper around UI Tabs
 * @deprecated Use @/components/ui/tabs directly
 */
export const Tabs: React.FC<TabsProps> = ({
    items,
    value: controlledValue,
    defaultValue,
    onChange,
    variant = "default",
    className,
}) => {
    // If variant is underline, we need custom styling because standard shadcn tabs
    // are more like pills/segmented control by default (bg-muted).
    // We can use standard Tabs but customize TabsList and TabsTrigger classes.

    return (
        <UiTabs
            value={controlledValue}
            defaultValue={defaultValue || items[0]?.value}
            onValueChange={onChange}
            className={cn("w-full", className)}
        >
            <TabsList
                className={cn(
                    "w-full justify-start h-auto p-1",
                    variant === "underline" && "bg-transparent border-b border-slate-200 dark:border-slate-800 rounded-none p-0",
                    variant === "pills" && "bg-transparent gap-1.5 p-0 flex-wrap",
                    variant === "default" && "bg-slate-100 dark:bg-slate-800 rounded-lg"
                )}
            >
                {items.map((item) => (
                    <TabsTrigger
                        key={item.value}
                        value={item.value}
                        disabled={item.disabled}
                        className={cn(
                            "text-sm font-medium transition-all",
                            variant === "underline" && [
                                "rounded-none border-b-2 border-transparent bg-transparent px-4 py-2.5 shadow-none",
                                "data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                                "hover:text-slate-900 dark:hover:text-slate-100"
                            ],
                            variant === "pills" && [
                                "rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-1.5 shadow-sm",
                                "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary",
                                "hover:bg-slate-50 dark:hover:bg-slate-900"
                            ],
                            variant === "default" && [
                                "data-[state=active]:bg-white dark:data-[state=active]:bg-slate-950 data-[state=active]:text-slate-950 dark:data-[state=active]:text-slate-50 data-[state=active]:shadow-sm"
                            ]
                        )}
                    >
                        {item.icon && <span className="mr-2">{item.icon}</span>}
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {/* If items have content (not standard in original prop but good to have), render it */}
            {items.map((item) => (
                item.content && (
                    <TabsContent key={item.value} value={item.value} className="mt-4 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
                        {item.content}
                    </TabsContent>
                )
            ))}
        </UiTabs>
    );
};
