"use client";

import { forwardRef } from "react";
import { RadioGroup as UiRadioGroup, RadioGroupItem as UiRadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface RadioOption {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
}

export interface RadioGroupProps {
    /** Radio options */
    options: RadioOption[];
    /** Group name */
    name: string;
    /** Selected value */
    value?: string;
    /** Change handler */
    onChange?: (value: string) => void;
    /** Layout direction */
    direction?: "horizontal" | "vertical";
    /** Custom className */
    className?: string;
    /** Disabled */
    disabled?: boolean;
}

/**
 * RadioGroup component wrapper around UI RadioGroup
 * @deprecated Use @/components/ui/radio-group directly
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
    options,
    name,
    value,
    onChange,
    direction = "vertical",
    className,
    disabled = false,
}) => {
    return (
        <UiRadioGroup
            value={value}
            onValueChange={onChange}
            disabled={disabled}
            name={name}
            className={cn(
                direction === "vertical" ? "flex-col gap-3" : "flex-row gap-6 flex-wrap",
                className
            )}
        >
            {options.map((option) => (
                <div key={option.value} className="flex items-start space-x-2">
                    <UiRadioGroupItem 
                        value={option.value} 
                        id={`${name}-${option.value}`} 
                        disabled={option.disabled}
                        className="mt-1"
                    />
                    <div className="grid gap-1.5 leading-none">
                        <Label
                            htmlFor={`${name}-${option.value}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            {option.label}
                        </Label>
                        {option.description && (
                            <p className="text-sm text-muted-foreground">
                                {option.description}
                            </p>
                        )}
                    </div>
                </div>
            ))}
        </UiRadioGroup>
    );
};

export const RadioGroupItem = forwardRef<
    HTMLInputElement,
    React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => <input ref={ref} type="radio" {...props} />);

RadioGroupItem.displayName = "RadioGroupItem";
