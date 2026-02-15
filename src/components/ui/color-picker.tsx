"use client";

import { cn } from "@/lib/utils";
import { Palette, Check } from "lucide-react";
import * as React from "react";

// ============================================================================
// TYPES
// ============================================================================

export interface ColorPickerProps {
  /** Selected color */
  value?: string;
  /** On color change */
  onChange?: (color: string) => void;
  /** Color options */
  colors?: string[];
  /** Custom class */
  className?: string;
  /** Show input field */
  showInput?: boolean;
  /** Show eye dropper */
  showEyeDropper?: boolean;
  /** Size of the color picker */
  size?: "sm" | "md" | "lg";
  /** Disabled state */
  disabled?: boolean;
  /** Show label */
  label?: string;
  /** Show preview */
  showPreview?: boolean;
}

// ============================================================================
// DEFAULT COLORS
// ============================================================================

const DEFAULT_COLORS = [
  "#1152D4", // Primary blue
  "#27AE60", // Success green
  "#F2994A", // Warning orange
  "#EB5757", // Danger red
  "#9B51E0", // Purple
  "#2D9CDB", // Sky blue
  "#F2C94C", // Yellow
  "#56CCF2", // Light blue
  "#BB6BD9", // Light purple
  "#219653", // Medium green
  "#000000", // Black
  "#FFFFFF", // White
  "#8B5CF6", // Violet
  "#EC4899", // Pink
  "#10B981", // Emerald
  "#F59E0B", // Amber
  "#EF4444", // Red
  "#8B5CF6", // Indigo
  "#06B6D4", // Cyan
  "#84CC16", // Lime
];

// ============================================================================
// COLOR PICKER COMPONENT
// ============================================================================

export function ColorPicker({
  value,
  onChange,
  colors = DEFAULT_COLORS,
  className,
  showInput = true,
  showEyeDropper = false,
  size = "md",
  disabled = false,
  label,
  showPreview = true,
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(value || "");
  const [customColor, setCustomColor] = React.useState(value || "#1152D4");
  const [eyeDropperSupported, setEyeDropperSupported] = React.useState(false);
  
  const wrapperClasses = cn(
    "relative inline-block",
    className
  );
  
  const buttonClasses = cn(
    "flex items-center gap-2 px-3 py-2 rounded-md border transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
    size === "sm" && "text-sm",
    size === "md" && "text-base",
    size === "lg" && "text-lg",
    disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-50",
    value ? "border-gray-300" : "border-dashed border-gray-300"
  );
  
  const pickerClasses = cn(
    "absolute z-50 mt-2 p-3 bg-white border border-gray-200 rounded-lg shadow-lg",
    "min-w-[200px] w-[240px]"
  );
  
  // Check if eye dropper is supported
  React.useEffect(() => {
    if (typeof (window as any).EyeDropper !== "undefined") {
      setEyeDropperSupported(true);
    }
  }, []);
  
  // Update input value when value changes
  React.useEffect(() => {
    if (value) {
      setInputValue(value);
      setCustomColor(value);
    }
  }, [value]);
  
  const handleColorSelect = (color: string) => {
    onChange?.(color);
    setInputValue(color);
    setCustomColor(color);
    setIsOpen(false);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setInputValue(newColor);
    setCustomColor(newColor);
  };
  
  const handleInputBlur = () => {
    if (inputValue) {
      onChange?.(inputValue);
    }
  };
  
  const openEyeDropper = async () => {
    try {
      const eyeDropper = new (window as any).EyeDropper();
      const result = await eyeDropper.open();
      handleColorSelect(result.sRGBHex);
    } catch (err) {
      console.error("EyeDropper not supported or cancelled:", err);
    }
  };
  
  return (
    <div className={wrapperClasses}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      
      <div className="relative">
        <button
          type="button"
          className={buttonClasses}
          onClick={() => setIsOpen(!isOpen)}
          disabled={disabled}
        >
          {showPreview && (
            <div 
              className="w-6 h-6 rounded border border-gray-300"
              style={{ backgroundColor: value }}
            />
          )}
          <span className="truncate">
            {value || "Choose color"}
          </span>
          <Palette className="w-4 h-4 text-gray-500" />
        </button>
        
        {isOpen && (
          <div className={pickerClasses}>
            <div className="grid grid-cols-5 gap-2 mb-3">
              {colors.map((color, index) => (
                <button
                  key={index}
                  type="button"
                  className={cn(
                    "w-8 h-8 rounded border-2 transition-transform hover:scale-110",
                    value === color 
                      ? "border-primary scale-110 ring-2 ring-primary/30" 
                      : "border-gray-200"
                  )}
                  style={{ backgroundColor: color }}
                  onClick={() => handleColorSelect(color)}
                  aria-label={`Select color ${color}`}
                >
                  {value === color && (
                    <Check className="w-4 h-4 text-white m-auto" />
                  )}
                </button>
              ))}
            </div>
            
            {showInput && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  placeholder="#RRGGBB"
                />
                <div
                  className="w-8 h-8 rounded border border-gray-300"
                  style={{ backgroundColor: inputValue || customColor }}
                />
              </div>
            )}
            
            {showEyeDropper && eyeDropperSupported && (
              <button
                type="button"
                className="mt-2 w-full py-1 text-sm text-center text-gray-700 border border-gray-300 rounded hover:bg-gray-50"
                onClick={openEyeDropper}
              >
                Pick Color
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ColorPicker;