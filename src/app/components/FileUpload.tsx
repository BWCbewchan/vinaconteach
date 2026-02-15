"use client";

import { cn } from "@/lib/utils";
import { File, FileText, Image, Upload, X } from "lucide-react";
import { useCallback, useState } from "react";

export interface FileUploadProps {
    /** Label */
    label?: string;
    /** Accepted file types */
    accept?: string;
    /** Max file size in MB */
    maxSize?: number;
    /** Multiple files */
    multiple?: boolean;
    /** On files selected */
    onFilesSelected?: (files: File[]) => void;
    /** Helper text */
    helperText?: string;
    /** Disabled */
    disabled?: boolean;
    /** Custom class */
    className?: string;
}

/**
 * Drag & drop file upload component
 */
export function FileUpload({
    label,
    accept,
    maxSize = 10,
    multiple = false,
    onFilesSelected,
    helperText,
    disabled = false,
    className,
}: FileUploadProps) {
    const [isDragOver, setIsDragOver] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [error, setError] = useState<string | null>(null);

    const validateFiles = useCallback(
        (fileList: File[]): File[] => {
            setError(null);
            const valid: File[] = [];
            for (const file of fileList) {
                if (file.size > maxSize * 1024 * 1024) {
                    setError(`File "${file.name}" vượt quá ${maxSize}MB`);
                    continue;
                }
                valid.push(file);
            }
            return valid;
        },
        [maxSize]
    );

    const handleFiles = useCallback(
        (fileList: FileList | null) => {
            if (!fileList) return;
            const newFiles = validateFiles(Array.from(fileList));
            const updated = multiple
                ? [...files, ...newFiles]
                : newFiles.slice(0, 1);
            setFiles(updated);
            onFilesSelected?.(updated);
        },
        [files, multiple, onFilesSelected, validateFiles]
    );

    const removeFile = (index: number) => {
        const updated = files.filter((_, i) => i !== index);
        setFiles(updated);
        onFilesSelected?.(updated);
    };

    const getFileIcon = (file: File) => {
        if (file.type.startsWith("image/"))
            return <Image className="w-4 h-4 text-[#9B51E0]" />;
        if (file.type.includes("pdf"))
            return <FileText className="w-4 h-4 text-red-500" />;
        return <File className="w-4 h-4 text-[#1152D4]" />;
    };

    const formatSize = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    return (
        <div className={cn("w-full", className)}>
            {label && (
                <label className="block text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {label}
                </label>
            )}

            {/* Drop zone */}
            <div
                onDragOver={(e) => {
                    e.preventDefault();
                    if (!disabled) setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setIsDragOver(false);
                    if (!disabled) handleFiles(e.dataTransfer.files);
                }}
                onClick={() => {
                    if (disabled) return;
                    const input = document.createElement("input");
                    input.type = "file";
                    input.accept = accept || "";
                    input.multiple = multiple;
                    input.onchange = (e) =>
                        handleFiles(
                            (e.target as HTMLInputElement).files
                        );
                    input.click();
                }}
                className={cn(
                    "relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300",
                    isDragOver
                        ? "border-primary bg-primary/5 shadow-inner"
                        : "border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-900/50",
                    disabled && "opacity-50 cursor-not-allowed pointer-events-none"
                )}
            >
                <div className="flex flex-col items-center gap-4">
                    <div
                        className={cn(
                            "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm",
                            isDragOver
                                ? "bg-primary text-primary-foreground scale-110"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-primary"
                        )}
                    >
                        <Upload className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                            {isDragOver ? (
                                "Thả file để tải lên"
                            ) : (
                                <>
                                    Kéo thả file hoặc{" "}
                                    <span className="text-primary hover:underline underline-offset-4 transition-all">
                                        chọn từ máy tính
                                    </span>
                                </>
                            )}
                        </p>
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                            {accept
                                ? `Hỗ trợ: ${accept}`
                                : "Hỗ trợ tất cả định dạng"}{" "}
                            • Tối đa {maxSize}MB
                        </p>
                    </div>
                </div>
            </div>

            {/* Error */}
            {error && (
                <p className="text-xs font-bold text-red-500 mt-2 flex items-center gap-1.5 animate-in slide-in-from-top-1">
                    <span className="w-1 h-1 rounded-full bg-red-500" /> {error}
                </p>
            )}

            {/* Helper text */}
            {helperText && !error && (
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2">{helperText}</p>
            )}

            {/* File list */}
            {files.length > 0 && (
                <div className="mt-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    {files.map((file, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 group hover:border-primary/30 hover:shadow-sm transition-all duration-200"
                        >
                            <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg group-hover:bg-primary/5 transition-colors">
                                {getFileIcon(file)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 truncate group-hover:text-primary transition-colors">
                                    {file.name}
                                </p>
                                <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                                    {formatSize(file.size)}
                                </p>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeFile(index);
                                }}
                                className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 opacity-0 group-hover:opacity-100 transition-all duration-200"
                                title="Xóa file"
                            >
                                <X className="w-4.5 h-4.5" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
