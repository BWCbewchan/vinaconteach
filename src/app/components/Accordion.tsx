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
    return (
        <UiAccordion
            type={multiple ? "multiple" : "single"}
            defaultValue={multiple ? defaultOpen : defaultOpen[0]}
            collapsible={!multiple}
            className={cn("w-full border rounded-xl overflow-hidden", className)}
        >
            {items.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                    <AccordionTrigger className="px-5 hover:bg-muted/50 hover:no-underline">
                        <div className="flex items-center gap-3">
                            {item.icon}
                            <span className="text-sm">{item.title}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-5 pb-4 text-sm text-muted-foreground">
                        {item.content}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </UiAccordion>
    );
};
