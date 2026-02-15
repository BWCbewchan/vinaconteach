"use client";

import { cn } from "@/lib/utils";
import {
    Accordion as UiAccordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import * as React from "react";

export interface AccordionItemProps {
    value: string;
    title: string;
    content: React.ReactNode;
    icon?: React.ReactNode;
}

export interface AccordionProps {
    items: AccordionItemProps[];
    multiple?: boolean;
    defaultOpen?: string[];
    className?: string;
}

/**
 * Accordion component wrapper around UI Accordion
 * @deprecated Use @/components/ui/accordion directly
 */
export const Accordion: React.FC<AccordionProps> = ({
    items,
    multiple = false,
    defaultOpen = [],
    className,
}) => {
    if (multiple) {
        return (
            <UiAccordion
                type="multiple"
                defaultValue={defaultOpen}
                className={cn("w-full bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden", className)}
            >
                {items.map((item) => (
                    <AccordionItem key={item.value} value={item.value} className="border-slate-200 dark:border-slate-800 last:border-0">
                        <AccordionTrigger className="px-5 py-4 text-sm font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:no-underline transition-all">
                            <div className="flex items-center gap-3">
                                {item.icon && <span className="text-primary">{item.icon}</span>}
                                <span>{item.title}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {item.content}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </UiAccordion>
        );
    }

    return (
        <UiAccordion
            type="single"
            defaultValue={defaultOpen[0]}
            collapsible
            className={cn("w-full bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden", className)}
        >
            {items.map((item) => (
                <AccordionItem key={item.value} value={item.value} className="border-slate-200 dark:border-slate-800 last:border-0">
                    <AccordionTrigger className="px-5 py-4 text-sm font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:no-underline transition-all">
                        <div className="flex items-center gap-3">
                            {item.icon && <span className="text-primary">{item.icon}</span>}
                            <span>{item.title}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.content}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </UiAccordion>
    );
};
