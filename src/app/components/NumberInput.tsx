"use client";

import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import { forwardRef, useState } from "react";

export interface NumberInputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "onChange"> {
    /** Label text */
    label?: string;
    /** Min value */
    min?: number;
    /** Max value */
    max?: number;
    /** Step increment */
    step?: number;
    /** Current value (controlled) */
    value?: number;
    /** Change handler */
    onChange?: (value: number) => void;
    /** Size */
    size?: "sm" | "md" | "lg";
    /** Error message */
    error?: string;
    /** Helper text */
    helperText?: string;
    /** Custom class */
    className?: string;
}

/**
 * Numeric input with increment/decrement buttons
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
    (
        {
            label,
            min = 0,
            max = Infinity,
            step = 1,
            value: controlledValue,
            onChange,
            size = "md",
            error,
            helperText,
            disabled,
            className,
            id,
            ...props
        },
        ref
    ) => {
        const [internalValue, setInternalValue] = useState(min);
        const value = controlledValue ?? internalValue;
        const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

        const updateValue = (newVal: number) => {
            const clamped = Math.min(max, Math.max(min, newVal));
            if (controlledValue === undefined) {
                setInternalValue(clamped);
            }
            onChange?.(clamped);
        };

        const sizeClasses = {
            sm: "h-8 text-sm",
            md: "h-10 text-sm",
            lg: "h-12 text-base",
        }[size];

        const buttonSize = {
            sm: "w-8 h-8",
            md: "w-10 h-10",
            lg: "w-12 h-12",
        }[size];

        return (
            <div className={cn("w-full", className)}>
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-bold text-slate-900 dark:text-slate-100 mb-2"
                    >
                        {label}
                    </label>
                )}
                <div
                    className={cn(
                        "inline-flex items-center rounded-xl border overflow-hidden transition-all duration-200",
                        error
                            ? "border-red-300 ring-4 ring-red-500/10"
                            : "border-slate-200 dark:border-slate-800 focus-within:ring-4 focus-within:ring-primary/10 focus-within:border-primary",
                        disabled && "opacity-50 pointer-events-none"
                    )}
                >
                    <button
                        type="button"
                        onClick={() => updateValue(value - step)}
                        disabled={disabled || value <= min}
                        className={cn(
                            buttonSize,
                            "flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary transition-all border-r border-slate-200 dark:border-slate-800",
                            "disabled:opacity-30 disabled:cursor-not-allowed"
                        )}
                    >
                        <Minus className="w-4 h-4" />
                    </button>
                    <input
                        ref={ref}
                        id={inputId}
                        type="number"
                        value={value}
                        onChange={(e) => updateValue(Number(e.target.value))}
                        min={min}
                        max={max}
                        step={step}
                        disabled={disabled}
                        className={cn(
                            sizeClasses,
                            "w-20 text-center bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-bold outline-none",
                            "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        )}
                        {...props}
                    />
                    <button
                        type="button"
                        onClick={() => updateValue(value + step)}
                        disabled={disabled || value >= max}
                        className={cn(
                            buttonSize,
                            "flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary transition-all border-l border-slate-200 dark:border-slate-800",
                            "disabled:opacity-30 disabled:cursor-not-allowed"
                        )}
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>
                {error && (
                    <p className="text-xs font-bold text-red-500 mt-2 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-red-500" /> {error}
                    </p>
                )}
                {helperText && !error && (
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2">{helperText}</p>
                )}
            </div>
        );
    }
);

NumberInput.displayName = "NumberInput";
