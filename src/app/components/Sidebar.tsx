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
                "flex flex-col h-full bg-white border-r border-slate-200 transition-all duration-300",
                collapsed ? "w-[68px]" : "w-[260px]",
                className
            )}
        >
            {/* Header */}
            {header && (
                <div
                    className={cn(
                        "p-4 border-b border-slate-100",
                        collapsed && "flex justify-center"
                    )}
                >
                    {header}
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-3 px-2">
                <ul className="space-y-1">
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
                <div className="p-4 border-t border-slate-100">{footer}</div>
            )}

            {/* Collapse toggle */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="p-3 border-t border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
            >
                {collapsed ? (
                    <ChevronRight className="w-4 h-4" />
                ) : (
                    <ChevronLeft className="w-4 h-4" />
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
                <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>
            )}
            {!collapsed && (
                <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#1152D4]/10 text-[#1152D4] font-medium">
                            {item.badge}
                        </span>
                    )}
                    {hasChildren && (
                        <ChevronRight
                            className={cn(
                                "w-4 h-4 text-slate-400 transition-transform",
                                expanded && "rotate-90"
                            )}
                        />
                    )}
                </>
            )}
        </>
    );

    const baseClasses = cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
        item.active
            ? "bg-[#1152D4]/10 text-[#1152D4]"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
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
