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
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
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
                    "relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200",
                    isDragOver
                        ? "border-[#1152D4] bg-[#1152D4]/5"
                        : "border-slate-300 hover:border-[#1152D4]/50 hover:bg-slate-50",
                    disabled && "opacity-50 cursor-not-allowed pointer-events-none"
                )}
            >
                <div className="flex flex-col items-center gap-3">
                    <div
                        className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                            isDragOver
                                ? "bg-[#1152D4]/10 text-[#1152D4]"
                                : "bg-slate-100 text-slate-400"
                        )}
                    >
                        <Upload className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-700">
                            {isDragOver ? (
                                "Thả file tại đây"
                            ) : (
                                <>
                                    Kéo thả file hoặc{" "}
                                    <span className="text-[#1152D4]">
                                        chọn từ máy tính
                                    </span>
                                </>
                            )}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                            {accept
                                ? `Chấp nhận: ${accept}`
                                : "Tất cả loại file"}{" "}
                            • Tối đa {maxSize}MB
                        </p>
                    </div>
                </div>
            </div>

            {/* Error */}
            {error && (
                <p className="text-xs text-red-500 mt-1.5">{error}</p>
            )}

            {/* Helper text */}
            {helperText && !error && (
                <p className="text-xs text-slate-500 mt-1.5">{helperText}</p>
            )}

            {/* File list */}
            {files.length > 0 && (
                <div className="mt-3 space-y-2">
                    {files.map((file, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200 group hover:border-slate-300 transition-colors"
                        >
                            {getFileIcon(file)}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-700 truncate">
                                    {file.name}
                                </p>
                                <p className="text-xs text-slate-400">
                                    {formatSize(file.size)}
                                </p>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeFile(index);
                                }}
                                className="p-1 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
