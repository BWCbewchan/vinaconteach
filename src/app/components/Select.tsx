"use client";

import { FormSelect, type FormSelectProps, type SelectOption } from "@/components/ui/form-select";
import { Label } from "@/components/ui/label";
import { SelectItem } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { forwardRef } from "react";

export type { SelectOption };

export interface SelectProps extends Omit<FormSelectProps, "options" | "onValueChange" | "value"> {
  /** Options */
  options?: SelectOption[];
  /** Size - ignored in new implementation but kept for compatibility */
  size?: "sm" | "md" | "lg";
  /** Full width - handled by FormSelect */
  fullWidth?: boolean;
  /** Allow multiple selections (forces native select) */
  multiple?: boolean;
  /** Value */
  value?: string | number | readonly string[];
  /** OnChange handler for native compatibility */
  onChange?: React.ChangeEventHandler<HTMLSelectElement> | ((value: string) => void);
}

/**
 * Select/Dropdown component wrapper around FormSelect
 * @deprecated Use @/components/ui/form-select directly for single select. For native behavior, use native <select>.
 */
export const Select = forwardRef<any, SelectProps>(
  (
    {
      options = [],
      placeholder,
      size, // ignored for FormSelect, used for native styling
      fullWidth = true,
      children,
      multiple,
      value,
      onChange,
      label,
      error,
      helperText,
      className,
      disabled,
      name,
      id,
      ...props
    },
    ref
  ) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    
    // If multiple is true OR onChange is provided but NOT onValueChange compatible (event handler),
    // we fallback to a styled native select.
    // Actually, checking function signature is hard.
    // If multiple is true, we MUST use native.
    // If onChange is present, we try to use FormSelect and bridge it, unless it's strictly native expected.
    // But Radix Select doesn't support "name" prop perfectly for forms without a hidden input, though it has one.
    
    // Simplification: If multiple, use native.
    // If single, use FormSelect (Radix) but bridge onChange if needed.
    
    if (multiple) {
        return (
            <div className={cn("flex flex-col gap-1.5", fullWidth && "w-full", className)}>
              {label && (
                <Label htmlFor={selectId} className={cn(error && "text-destructive")}>
                  {label}
                </Label>
              )}
              <div className="relative">
                <select
                    ref={ref}
                    id={selectId}
                    multiple={multiple}
                    disabled={disabled}
                    name={name}
                    value={value as string | number | readonly string[] | undefined}
                    onChange={onChange as React.ChangeEventHandler<HTMLSelectElement>}
                    className={cn(
                        "flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                        error && "border-destructive focus:ring-destructive/20"
                    )}
                    {...props}
                >
                    {placeholder && <option value="" disabled>{placeholder}</option>}
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                            {opt.label}
                        </option>
                    ))}
                    {children}
                </select>
                {!multiple && <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50 pointer-events-none" />}
              </div>
              {error && (
                <p id={`${selectId}-error`} className="text-xs text-destructive font-medium" role="alert">{error}</p>
              )}
              {helperText && !error && (
                <p id={`${selectId}-helper`} className="text-xs text-muted-foreground">{helperText}</p>
              )}
            </div>
        );
    }

    // Single select using FormSelect (Radix)
    const handleValueChange = (newValue: string) => {
        if (onChange) {
            // Check if onChange expects an event or value
            // Since we can't check function arity reliably or what it expects, 
            // we'll try to support the common pattern: onChange(value) or onChange(event)
            // But strict typing says it's ChangeEventHandler.
            
            // We construct a synthetic event-like object
            const syntheticEvent = {
                target: {
                    value: newValue,
                    name: name,
                    type: "select-one",
                },
                currentTarget: {
                    value: newValue,
                    name: name,
                },
                preventDefault: () => {},
                stopPropagation: () => {},
            } as unknown as React.ChangeEvent<HTMLSelectElement>;

            // If consumer passed (e) => ... this works.
            // If consumer passed (val) => ... this might break if they strictly typed it as string.
            // However, in the old Select component, onChange was ChangeEventHandler.
            // So calling it with event is correct.
            
            // CASTING to any to call it, hoping for the best compatibility.
            (onChange as any)(syntheticEvent);
        }
    };

    return (
      <FormSelect
        placeholder={placeholder}
        fullWidth={fullWidth}
        options={options}
        label={label}
        error={error}
        helperText={helperText}
        className={className}
        disabled={disabled}
        name={name}
        id={id}
        value={value as string}
        onValueChange={handleValueChange}
        {...props}
      >
        {children ? children : options.map((opt) => (
             <SelectItem key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
             </SelectItem>
        ))}
      </FormSelect>
    );
  }
);

Select.displayName = "Select";
