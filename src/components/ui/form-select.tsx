"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface FormSelectProps {
  /** Label text */
  label?: string
  /** Options array */
  options?: SelectOption[]
  /** Placeholder text */
  placeholder?: string
  /** Error message */
  error?: string
  /** Helper text */
  helperText?: string
  /** Custom class name */
  className?: string
  /** Disabled state */
  disabled?: boolean
  /** Value (controlled) */
  value?: string
  /** Default value (uncontrolled) */
  defaultValue?: string
  /** Change handler */
  onValueChange?: (value: string) => void
  /** Name attribute for form submission */
  name?: string
  /** ID attribute */
  id?: string
  /** Full width container */
  fullWidth?: boolean
  /** Children (for custom content inside SelectContent) */
  children?: React.ReactNode
}

export function FormSelect({
  label,
  options = [],
  placeholder = "Select an option",
  error,
  helperText,
  className,
  disabled,
  value,
  defaultValue,
  onValueChange,
  name,
  id,
  fullWidth = true,
  children,
}: FormSelectProps) {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined)

  return (
    <div className={cn("flex flex-col gap-1.5", fullWidth && "w-full", className)}>
      {label && (
        <Label htmlFor={selectId} className={cn(error && "text-destructive")}>
          {label}
        </Label>
      )}
      <Select
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        name={name}
      >
        <SelectTrigger
          id={selectId}
          className={cn(
            error && "border-destructive focus:ring-destructive/20"
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
            {children ? children : (
                options.map((option) => (
                    <SelectItem 
                        key={option.value} 
                        value={option.value} 
                        disabled={option.disabled}
                    >
                    {option.label}
                    </SelectItem>
                ))
            )}
        </SelectContent>
      </Select>
      {error && (
        <p
          id={`${selectId}-error`}
          className="text-xs text-destructive font-medium"
          role="alert"
        >
          {error}
        </p>
      )}
      {helperText && !error && (
        <p
          id={`${selectId}-helper`}
          className="text-xs text-muted-foreground"
        >
          {helperText}
        </p>
      )}
    </div>
  )
}
