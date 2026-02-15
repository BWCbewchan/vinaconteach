"use client";

import { cn } from "@/lib/utils";
import { ArrowRight, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface CommandItem {
    /** Item label */
    label: string;
    /** Item icon */
    icon?: React.ReactNode;
    /** Item group */
    group: string;
    /** Shortcut keys */
    shortcut?: string;
    /** Action handler */
    onSelect: () => void;
}

export interface SearchCommandProps {
    /** Available command items */
    items: CommandItem[];
    /** Placeholder text */
    placeholder?: string;
    /** Custom class */
    className?: string;
}

/**
 * Command palette / spotlight search (Ctrl+K)
 */
export function SearchCommand({
    items,
    placeholder = "Tìm kiếm hoặc nhập lệnh...",
    className,
}: SearchCommandProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [focusIndex, setFocusIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    // Keyboard shortcut to open
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };
        document.addEventListener("keydown", handler);
        return () => document.removeEventListener("keydown", handler);
    }, []);

    // Focus input when opened
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 50);
            setQuery("");
            setFocusIndex(0);
        }
    }, [isOpen]);

    // Filter items
    const filtered = items.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
    );

    // Group filtered items
    const groups = filtered.reduce<Record<string, CommandItem[]>>(
        (acc, item) => {
            if (!acc[item.group]) acc[item.group] = [];
            acc[item.group].push(item);
            return acc;
        },
        {}
    );

    const flatFiltered = Object.values(groups).flat();

    const handleKeyDown = (e: React.KeyboardEvent) => {
        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setFocusIndex((prev) =>
                    Math.min(prev + 1, flatFiltered.length - 1)
                );
                break;
            case "ArrowUp":
                e.preventDefault();
                setFocusIndex((prev) => Math.max(prev - 1, 0));
                break;
            case "Enter":
                e.preventDefault();
                if (flatFiltered[focusIndex]) {
                    flatFiltered[focusIndex].onSelect();
                    setIsOpen(false);
                }
                break;
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-500 hover:border-slate-300 hover:bg-slate-50 transition-colors",
                    className
                )}
            >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Tìm kiếm...</span>
                <kbd className="hidden sm:inline-flex ml-auto items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-100 text-xs text-slate-400 font-mono">
                    ⌘K
                </kbd>
            </button>
        );
    }

    return (
        <div className="fixed inset-0 z-50">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-sm animate-fade-in"
                onClick={() => setIsOpen(false)}
            />

            {/* Command panel */}
            <div className="absolute left-1/2 top-[20%] -translate-x-1/2 w-full max-w-lg animate-scale-in">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                    {/* Search input */}
                    <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
                        <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                setFocusIndex(0);
                            }}
                            onKeyDown={handleKeyDown}
                            placeholder={placeholder}
                            className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
                        />
                        {query && (
                            <button
                                onClick={() => setQuery("")}
                                className="p-0.5 text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                        <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-xs text-slate-400 font-mono">
                            ESC
                        </kbd>
                    </div>

                    {/* Results */}
                    <div className="max-h-[320px] overflow-y-auto py-2">
                        {Object.keys(groups).length === 0 ? (
                            <div className="px-4 py-8 text-center text-sm text-slate-400">
                                Không tìm thấy kết quả cho &quot;{query}&quot;
                            </div>
                        ) : (
                            Object.entries(groups).map(
                                ([group, groupItems]) => (
                                    <div key={group}>
                                        <p className="px-4 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                            {group}
                                        </p>
                                        {groupItems.map((item) => {
                                            const globalIndex =
                                                flatFiltered.indexOf(item);
                                            return (
                                                <button
                                                    key={item.label}
                                                    onClick={() => {
                                                        item.onSelect();
                                                        setIsOpen(false);
                                                    }}
                                                    onMouseEnter={() =>
                                                        setFocusIndex(
                                                            globalIndex
                                                        )
                                                    }
                                                    className={cn(
                                                        "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors",
                                                        globalIndex ===
                                                            focusIndex
                                                            ? "bg-[#1152D4]/5 text-[#1152D4]"
                                                            : "text-slate-700 hover:bg-slate-50"
                                                    )}
                                                >
                                                    {item.icon && (
                                                        <span className="w-4 h-4 flex-shrink-0">
                                                            {item.icon}
                                                        </span>
                                                    )}
                                                    <span className="flex-1 text-left">
                                                        {item.label}
                                                    </span>
                                                    {item.shortcut && (
                                                        <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-xs text-slate-400 font-mono">
                                                            {item.shortcut}
                                                        </kbd>
                                                    )}
                                                    {globalIndex ===
                                                        focusIndex && (
                                                            <ArrowRight className="w-3.5 h-3.5 text-[#1152D4]" />
                                                        )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )
                            )
                        )}
                    </div>

                    {/* Footer */}
                    <div className="px-4 py-2 border-t border-slate-100 flex items-center gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                            <kbd className="px-1 py-0.5 rounded bg-slate-100 font-mono">↑↓</kbd>
                            Di chuyển
                        </span>
                        <span className="flex items-center gap-1">
                            <kbd className="px-1 py-0.5 rounded bg-slate-100 font-mono">↵</kbd>
                            Chọn
                        </span>
                        <span className="flex items-center gap-1">
                            <kbd className="px-1 py-0.5 rounded bg-slate-100 font-mono">esc</kbd>
                            Đóng
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
