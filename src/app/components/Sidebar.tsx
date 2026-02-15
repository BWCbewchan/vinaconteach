"use client";

import { cn } from "@/lib/utils";
import {
    ChevronLeft,
    ChevronRight,
    X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export interface SidebarItem {
    /** Menu item label */
    label: string;
    /** Menu item icon */
    icon?: React.ReactNode;
    /** Link href */
    href?: string;
    /** Click handler */
    onClick?: () => void;
    /** Is active */
    active?: boolean;
    /** Badge text */
    badge?: string;
    /** Sub items */
    children?: SidebarItem[];
}

export interface SidebarProps {
    /** Menu items */
    items: SidebarItem[];
    /** Header content */
    header?: React.ReactNode;
    /** Footer content */
    footer?: React.ReactNode;
    /** Collapsed state (controlled) */
    collapsed?: boolean;
    /** Toggle collapsed */
    onCollapsedChange?: (collapsed: boolean) => void;
    /** Custom class */
    className?: string;
}

/**
 * Sidebar navigation component with collapsible menu
 */
export function Sidebar({
    items,
    header,
    footer,
    collapsed: controlledCollapsed,
    onCollapsedChange,
    className,
}: SidebarProps) {
    const [internalCollapsed, setInternalCollapsed] = useState(false);
    const collapsed = controlledCollapsed ?? internalCollapsed;
    const setCollapsed = onCollapsedChange ?? setInternalCollapsed;
    const [expandedGroups, setExpandedGroups] = useState<string[]>([]);

    const toggleGroup = (label: string) => {
        setExpandedGroups((prev) =>
            prev.includes(label)
                ? prev.filter((g) => g !== label)
                : [...prev, label]
        );
    };

    return (
        <aside
            className={cn(
                "flex flex-col h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out",
                collapsed ? "w-[72px]" : "w-[260px]",
                className
            )}
        >
            {/* Header */}
            {header && (
                <div
                    className={cn(
                        "p-6 border-b border-slate-50 dark:border-slate-900/50",
                        collapsed && "flex justify-center px-0"
                    )}
                >
                    {header}
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 scrollbar-none">
                <ul className="space-y-1.5">
                    {items.map((item) => (
                        <SidebarMenuItem
                            key={item.label}
                            item={item}
                            collapsed={collapsed}
                            expanded={expandedGroups.includes(item.label)}
                            onToggle={() => toggleGroup(item.label)}
                        />
                    ))}
                </ul>
            </nav>

            {/* Footer */}
            {footer && (
                <div className="p-4 border-t border-slate-50 dark:border-slate-900/50 bg-slate-50/30 dark:bg-slate-900/10">
                    {footer}
                </div>
            )}

            {/* Collapse toggle */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="p-3 border-t border-slate-100 dark:border-slate-900 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200"
                title={collapsed ? "Mở rộng" : "Thu gọn"}
            >
                {collapsed ? (
                    <ChevronRight className="w-5 h-5" />
                ) : (
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-60">
                        <ChevronLeft className="w-4 h-4" />
                        <span>Thu gọn</span>
                    </div>
                )}
            </button>
        </aside>
    );
}

function SidebarMenuItem({
    item,
    collapsed,
    expanded,
    onToggle,
}: {
    item: SidebarItem;
    collapsed?: boolean;
    expanded?: boolean;
    onToggle?: () => void;
}) {
    const hasChildren = item.children && item.children.length > 0;

    const content = (
        <>
            {item.icon && (
                <span className={cn(
                    "flex-shrink-0 w-5 h-5 transition-transform duration-200",
                    item.active ? "text-primary" : "text-slate-500 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-100"
                )}>
                    {item.icon}
                </span>
            )}
            {!collapsed && (
                <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-primary/10 text-primary font-bold uppercase tracking-wider">
                            {item.badge}
                        </span>
                    )}
                    {hasChildren && (
                        <ChevronRight
                            className={cn(
                                "w-4 h-4 text-slate-400 transition-transform duration-200",
                                expanded && "rotate-90 text-primary"
                            )}
                        />
                    )}
                </>
            )}
        </>
    );

    const baseClasses = cn(
        "group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 outline-none",
        item.active
            ? "bg-primary/10 text-primary shadow-sm shadow-primary/5"
            : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-slate-100",
        collapsed && "justify-center px-0"
    );

    return (
        <li>
            {item.href ? (
                <Link href={item.href} className={baseClasses}>
                    {content}
                </Link>
            ) : (
                <button
                    onClick={hasChildren ? onToggle : item.onClick}
                    className={baseClasses}
                >
                    {content}
                </button>
            )}

            {/* Sub items */}
            {hasChildren && expanded && !collapsed && (
                <ul className="ml-6 mt-1 space-y-0.5 border-l border-slate-200 pl-2">
                    {item.children!.map((child) => (
                        <li key={child.label}>
                            {child.href ? (
                                <Link
                                    href={child.href}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                                        child.active
                                            ? "text-[#1152D4] font-medium"
                                            : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                                    )}
                                >
                                    {child.icon && (
                                        <span className="w-4 h-4">
                                            {child.icon}
                                        </span>
                                    )}
                                    {child.label}
                                </Link>
                            ) : (
                                <button
                                    onClick={child.onClick}
                                    className={cn(
                                        "w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                                        child.active
                                            ? "text-[#1152D4] font-medium"
                                            : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                                    )}
                                >
                                    {child.icon && (
                                        <span className="w-4 h-4">
                                            {child.icon}
                                        </span>
                                    )}
                                    {child.label}
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
}

/* ========== Mobile Sidebar Overlay ========== */
export interface MobileSidebarProps extends SidebarProps {
    open: boolean;
    onClose: () => void;
}

export function MobileSidebar({
    open,
    onClose,
    ...sidebarProps
}: MobileSidebarProps) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30 animate-fade-in"
                onClick={onClose}
            />
            {/* Sidebar */}
            <div className="absolute left-0 top-0 h-full w-[280px] animate-slide-in-left">
                <div className="relative h-full">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-1 rounded-md text-slate-400 hover:text-slate-600"
                    >
                        <X className="w-5 h-5" />
                    </button>
                    <Sidebar {...sidebarProps} collapsed={false} />
                </div>
            </div>
        </div>
    );
}
