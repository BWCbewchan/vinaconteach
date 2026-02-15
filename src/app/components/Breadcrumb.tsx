"use client";

import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface BreadcrumbItem {
    /** Label text */
    label: string;
    /** Link href (last item is current page, no link) */
    href?: string;
    /** Icon */
    icon?: React.ReactNode;
}

export interface BreadcrumbProps {
    /** Breadcrumb items */
    items: BreadcrumbItem[];
    /** Separator type */
    separator?: "chevron" | "slash" | "dot";
    /** Custom class */
    className?: string;
}

/**
 * Breadcrumb navigation component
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
        <nav aria-label="Breadcrumb" className={cn("flex items-center", className)}>
            <ol className="flex items-center gap-1.5 text-sm">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <li key={index} className="flex items-center gap-1.5">
                            {index > 0 && separatorElement}
                            {isLast ? (
                                <span className="flex items-center gap-1.5 font-medium text-slate-900">
                                    {item.icon}
                                    {item.label}
                                </span>
                            ) : (
                                <Link
                                    href={item.href || "#"}
                                    className="flex items-center gap-1.5 text-slate-500 hover:text-[#1152D4] transition-colors"
                                >
                                    {item.icon}
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
