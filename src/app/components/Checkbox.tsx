"use client";

import { forwardRef } from "react";
import { Checkbox as UiCheckbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface CheckboxProps
    extends Omit<React.ComponentPropsWithoutRef<typeof UiCheckbox>, "onCheckedChange"> {
    /** Label text */
    label?: string;
    /** Description text */
    description?: string;
    /** Size - ignored in new implementation */
    size?: "sm" | "md" | "lg";
    /** OnChange compatibility */
    onChange?: (e: any) => void;
}

/**
 * Checkbox component wrapper around UI Checkbox
 * @deprecated Use @/components/ui/checkbox directly
 */
export const Checkbox = forwardRef<React.ElementRef<typeof UiCheckbox>, CheckboxProps>(
    ({ label, description, size = "md", className, id, onChange, ...props }, ref) => {
        const checkboxId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

        const handleCheckedChange = (checked: boolean) => {
            if (onChange) {
                // Create synthetic event
                const syntheticEvent = {
                    target: {
                        checked,
                        type: "checkbox",
                        name: props.name,
                    },
                    currentTarget: {
                        checked,
                        name: props.name,
                    }
                } as unknown as React.ChangeEvent<HTMLInputElement>;
                onChange(syntheticEvent);
            }
        };

        return (
            <div className={cn("flex items-start gap-2.5 cursor-pointer group", className)}>
                <div className="flex items-center h-5">
                    <UiCheckbox
                        ref={ref}
                        id={checkboxId}
                        onCheckedChange={handleCheckedChange}
                        className="border-slate-300 dark:border-slate-700 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all"
                        {...props}
                    />
                </div>
                {(label || description) && (
                    <div className="grid gap-1 leading-none">
                        {label && (
                            <Label
                                htmlFor={checkboxId}
                                className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                                {label}
                            </Label>
                        )}
                        {description && (
                            <p className="text-[13px] text-slate-500 dark:text-slate-400">
                                {description}
                            </p>
                        )}
                    </div>
                )}
            </div>
        );
    }
);

Checkbox.displayName = "Checkbox";
