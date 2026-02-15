"use client";

import { forwardRef } from "react";
import { Switch as UiSwitch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface SwitchProps
    extends Omit<React.ComponentPropsWithoutRef<typeof UiSwitch>, "onCheckedChange"> {
    /** Label */
    label?: string;
    /** Description */
    description?: string;
    /** Size - ignored in new implementation */
    size?: "sm" | "md" | "lg";
    /** OnChange compatibility */
    onChange?: (e: any) => void;
}

/**
 * Switch/Toggle component wrapper around UI Switch
 * @deprecated Use @/components/ui/switch directly
 */
export const Switch = forwardRef<React.ElementRef<typeof UiSwitch>, SwitchProps>(
    ({ label, description, size = "md", className, id, onChange, ...props }, ref) => {
        const switchId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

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
            <div className={cn("flex items-start gap-3 cursor-pointer group", className)}>
                <UiSwitch
                    ref={ref}
                    id={switchId}
                    onCheckedChange={handleCheckedChange}
                    className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-slate-200 dark:data-[state=unchecked]:bg-slate-800 transition-all"
                    {...props}
                />
                {(label || description) && (
                    <div className="grid gap-1 leading-none">
                        {label && (
                            <Label
                                htmlFor={switchId}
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

Switch.displayName = "Switch";
