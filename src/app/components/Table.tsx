"use client";

import { cn } from "@/lib/utils";
import { ArrowUpDown } from "lucide-react";

export interface TableColumn<T> {
    key: string;
    title: string;
    sortable?: boolean;
    render?: (value: unknown, row: T, index: number) => React.ReactNode;
    className?: string;
}

export interface TableProps<T> {
    columns: TableColumn<T>[];
    data: T[];
    onSort?: (key: string, direction: "asc" | "desc") => void;
    sortKey?: string;
    sortDirection?: "asc" | "desc";
    striped?: boolean;
    hoverable?: boolean;
    className?: string;
}

export function Table<T extends Record<string, unknown>>({
    columns,
    data,
    onSort,
    sortKey,
    sortDirection,
    striped = true,
    hoverable = true,
    className,
}: TableProps<T>) {
    return (
        <div className={cn("w-full overflow-x-auto rounded-xl border border-slate-200", className)}>
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-slate-50">
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                className={cn(
                                    "px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider",
                                    col.sortable && "cursor-pointer hover:text-slate-700 select-none",
                                    col.className
                                )}
                                onClick={col.sortable ? () => {
                                    const dir = sortKey === col.key && sortDirection === "asc" ? "desc" : "asc";
                                    onSort?.(col.key, dir);
                                } : undefined}
                            >
                                <div className="flex items-center gap-1.5">
                                    {col.title}
                                    {col.sortable && <ArrowUpDown className={cn("w-3 h-3", sortKey === col.key && "text-primary")} />}
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                    {data.map((row, i) => (
                        <tr
                            key={i}
                            className={cn(
                                "transition-colors",
                                striped && i % 2 === 1 && "bg-slate-50/50",
                                hoverable && "hover:bg-slate-50"
                            )}
                        >
                            {columns.map((col) => (
                                <td key={col.key} className={cn("px-4 py-3 text-slate-700", col.className)}>
                                    {col.render ? col.render(row[col.key], row, i) : (row[col.key] as React.ReactNode)}
                                </td>
                            ))}
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={columns.length} className="px-4 py-8 text-center text-slate-400">
                                Không có dữ liệu
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
