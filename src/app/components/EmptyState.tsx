"use client";

import { cn } from "@/lib/utils";
import { AlertTriangle, FolderOpen, Inbox, SearchX } from "lucide-react";

export type EmptyPreset = "no-data" | "no-results" | "error" | "empty-folder";

export interface EmptyStateProps {
    /** Title text */
    title?: string;
    /** Description text */
    description?: string;
    /** Preset icon style */
    preset?: EmptyPreset;
    /** Custom icon (overrides preset) */
    icon?: React.ReactNode;
    /** Action button/element */
    action?: React.ReactNode;
    /** Custom class */
    className?: string;
}

const presetConfig: Record<
    EmptyPreset,
    { icon: React.ReactNode; title: string; description: string; color: string }
> = {
    "no-data": {
        icon: <Inbox className="w-10 h-10" />,
        title: "Chưa có dữ liệu",
        description: "Dữ liệu sẽ xuất hiện sau khi bạn thêm mới.",
        color: "#1152D4",
    },
    "no-results": {
        icon: <SearchX className="w-10 h-10" />,
        title: "Không tìm thấy kết quả",
        description: "Thử tìm kiếm với từ khóa khác.",
        color: "#F2994A",
    },
    error: {
        icon: <AlertTriangle className="w-10 h-10" />,
        title: "Đã xảy ra lỗi",
        description: "Không thể tải dữ liệu. Vui lòng thử lại.",
        color: "#EB5757",
    },
    "empty-folder": {
        icon: <FolderOpen className="w-10 h-10" />,
        title: "Thư mục trống",
        description: "Chưa có file nào trong thư mục này.",
        color: "#64748B",
    },
};

/**
 * Empty state component for empty data displays
 */
export function EmptyState({
    title,
    description,
    preset = "no-data",
    icon,
    action,
    className,
}: EmptyStateProps) {
    const config = presetConfig[preset];

    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center py-16 px-6 text-center",
                className
            )}
        >
            <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                style={{
                    backgroundColor: `${config.color}10`,
                    color: config.color,
                }}
            >
                {icon || config.icon}
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1.5">
                {title || config.title}
            </h3>
            <p className="text-sm text-slate-500 max-w-sm mb-6">
                {description || config.description}
            </p>
            {action && <div>{action}</div>}
        </div>
    );
}
