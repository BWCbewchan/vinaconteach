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
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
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
            <div className={cn("flex items-center gap-3 cursor-pointer group", className)}>
                <UiSwitch
                    ref={ref}
                    id={switchId}
                    onCheckedChange={handleCheckedChange}
                    {...props}
                />
                {(label || description) && (
                    <div className="grid gap-1.5 leading-none">
                        {label && (
                            <Label
                                htmlFor={switchId}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                {label}
                            </Label>
                        )}
                        {description && (
                            <p className="text-sm text-muted-foreground">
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
