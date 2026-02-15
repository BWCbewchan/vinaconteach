"use client";

import { forwardRef } from "react";
import { Textarea as UiTextarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
    fullWidth?: boolean;
}

/**
 * Textarea component wrapper around UI Textarea
 * @deprecated Use @/components/ui/textarea directly
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, helperText, fullWidth = true, className, id, ...props }, ref) => {
        const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

        return (
            <div className={cn("flex flex-col gap-1.5", fullWidth && "w-full")}>
                {label && (
                    <Label htmlFor={textareaId} className={cn(error && "text-destructive")}>
                        {label}
                    </Label>
                )}
                <UiTextarea
                    ref={ref}
                    id={textareaId}
                    className={cn(
                        error && "border-destructive focus-visible:ring-destructive/20",
                        className
                    )}
                    aria-invalid={!!error}
                    {...props}
                />
                {error && (
                    <p className="text-xs text-destructive font-medium" role="alert">
                        {error}
                    </p>
                )}
                {helperText && !error && (
                    <p className="text-xs text-muted-foreground">
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);

Textarea.displayName = "Textarea";
