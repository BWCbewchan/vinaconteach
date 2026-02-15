"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import {
    Breadcrumb as BreadcrumbRoot,
    BreadcrumbItem as BreadcrumbItemUI,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

/**
 * @deprecated Use Breadcrumb primitives from @/components/ui/breadcrumb instead
 */
export interface BreadcrumbItem {
    /** Label text */
    label: string;
    /** Link href (last item is current page, no link) */
    href?: string;
    /** Icon */
    icon?: React.ReactNode;
}

/**
 * @deprecated Use Breadcrumb primitives from @/components/ui/breadcrumb instead
 */
export interface BreadcrumbProps {
    /** Breadcrumb items */
    items: BreadcrumbItem[];
    /** Separator type */
    separator?: "chevron" | "slash" | "dot";
    /** Custom class */
    className?: string;
}

/**
 * @deprecated Use Breadcrumb primitives from @/components/ui/breadcrumb instead
 * Breadcrumb navigation component wrapper for backward compatibility
 */
export function Breadcrumb({
    items,
    separator = "chevron",
    className,
}: BreadcrumbProps) {
    const separatorElement = {
        chevron: <ChevronRight className="w-3.5 h-3.5 text-slate-400" />,
        slash: <span className="text-slate-300 text-sm">/</span>,
        dot: <span className="text-slate-300 text-xs">●</span>,
    }[separator];

    return (
        <BreadcrumbRoot className={className}>
            <BreadcrumbList>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <React.Fragment key={index}>
                            {index > 0 && (
                                <BreadcrumbSeparator>
                                    {separatorElement}
                                </BreadcrumbSeparator>
                            )}
                            <BreadcrumbItemUI>
                                {isLast ? (
                                    <BreadcrumbPage className="flex items-center gap-1.5">
                                        {item.icon}
                                        {item.label}
                                    </BreadcrumbPage>
                                ) : (
                                    <BreadcrumbLink
                                        asChild
                                        className="flex items-center gap-1.5 text-slate-500 hover:text-[#1152D4] transition-colors"
                                    >
                                        <Link href={item.href || "#"}>
                                            {item.icon}
                                            {item.label}
                                        </Link>
                                    </BreadcrumbLink>
                                )}
                            </BreadcrumbItemUI>
                        </React.Fragment>
                    );
                })}
            </BreadcrumbList>
        </BreadcrumbRoot>
    );
}
