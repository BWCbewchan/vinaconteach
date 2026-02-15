"use client";

import { cn } from "@/lib/utils";
import * as React from "react";

// ============================================================================
// TYPES
// ============================================================================

export interface RangeSliderProps {
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Initial value(s) - single number for single slider, array for range */
  value: number | [number, number];
  /** On value change */
  onChange: (value: number | [number, number]) => void;
  /** Custom class */
  className?: string;
  /** Track color */
  trackColor?: string;
  /** Fill color */
  fillColor?: string;
  /** Thumb color */
  thumbColor?: string;
  /** Show tooltip */
  showTooltip?: boolean;
  /** Show ticks */
  showTicks?: boolean;
  /** Tick interval */
  tickInterval?: number;
  /** Orientation */
  orientation?: "horizontal" | "vertical";
  /** Disabled state */
  disabled?: boolean;
  /** Label */
  label?: string;
  /** Show value */
  showValue?: boolean;
  /** Value formatter */
  valueFormatter?: (value: number) => string;
}

// ============================================================================
// RANGE SLIDER COMPONENT
// ============================================================================

export function RangeSlider({
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  className,
  trackColor = "#D1D5DB",
  fillColor = "#1152D4",
  thumbColor = "#1152D4",
  showTooltip = true,
  showTicks = false,
  tickInterval = 10,
  orientation = "horizontal",
  disabled = false,
  label,
  showValue = true,
  valueFormatter,
}: RangeSliderProps) {
  const isRange = Array.isArray(value);
  const [internalValue, setInternalValue] = React.useState<number | [number, number]>(value);
  
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  // Update internal state when value prop changes
  React.useEffect(() => {
    setInternalValue(value);
  }, [value]);
  
  const handleChange = (newValue: number | [number, number]) => {
    setInternalValue(newValue);
    onChange(newValue);
  };
  
  const handleMouseDown = (e: React.MouseEvent, thumbIndex?: 0 | 1) => {
    if (disabled) return;
    
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;
    
    const updatePosition = (clientX: number) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      let position = (clientX - rect.left) / rect.width;
      position = Math.max(0, Math.min(1, position));
      
      const newValue = min + position * (max - min);
      const roundedValue = Math.round(newValue / step) * step;
      
      if (isRange && typeof internalValue === "object") {
        if (thumbIndex === 0) {
          // Moving lower thumb
          handleChange([Math.min(roundedValue, internalValue[1]), internalValue[1]]);
        } else if (thumbIndex === 1) {
          // Moving upper thumb
          handleChange([internalValue[0], Math.max(roundedValue, internalValue[0])]);
        } else {
          // Clicking on track - move closest thumb
          const lowerDiff = Math.abs(internalValue[0] - roundedValue);
          const upperDiff = Math.abs(internalValue[1] - roundedValue);
          
          if (lowerDiff <= upperDiff) {
            handleChange([Math.min(roundedValue, internalValue[1]), internalValue[1]]);
          } else {
            handleChange([internalValue[0], Math.max(roundedValue, internalValue[0])]);
          }
        }
      } else if (!isRange) {
        // Single slider
        handleChange(roundedValue);
      }
    };
    
    updatePosition(e.clientX);
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      updatePosition(moveEvent.clientX);
    };
    
    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
    
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };
  
  const formatValue = (val: number) => {
    return valueFormatter ? valueFormatter(val) : val.toString();
  };
  
  const containerClasses = cn(
    "relative flex items-center",
    orientation === "horizontal" ? "w-full h-8" : "h-48 w-8 flex-col",
    disabled && "opacity-50 cursor-not-allowed",
    className
  );
  
  // Calculate positions for thumbs and fill
  let lowerPos = 0;
  let upperPos = 100;
  
  if (isRange && Array.isArray(internalValue)) {
    lowerPos = ((internalValue[0] - min) / (max - min)) * 100;
    upperPos = ((internalValue[1] - min) / (max - min)) * 100;
  } else if (!isRange && typeof internalValue === "number") {
    lowerPos = 0;
    upperPos = ((internalValue - min) / (max - min)) * 100;
  }
  
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      
      <div 
        ref={containerRef}
        className={containerClasses}
        onClick={handleMouseDown}
        style={{
          ...(orientation === "horizontal" 
            ? {} 
            : { flexDirection: "column-reverse" })
        }}
      >
        {/* Track */}
        <div 
          className="absolute rounded-full"
          style={{ 
            backgroundColor: trackColor,
            ...(orientation === "horizontal" 
              ? { height: "6px", width: "100%", top: "50%", transform: "translateY(-50%)" } 
              : { width: "6px", height: "100%", left: "50%", transform: "translateX(-50%)" })
          }}
        />
        
        {/* Fill */}
        <div 
          className="absolute rounded-full"
          style={{ 
            backgroundColor: fillColor,
            ...(orientation === "horizontal"
              ? { 
                  height: "6px", 
                  left: `${lowerPos}%`, 
                  right: `${100 - upperPos}%`,
                  top: "50%",
                  transform: "translateY(-50%)"
                }
              : {
                  width: "6px",
                  bottom: `${lowerPos}%`,
                  top: `${100 - upperPos}%`,
                  left: "50%",
                  transform: "translateX(-50%)"
                })
          }}
        />
        
        {/* Ticks */}
        {showTicks && (
          <div 
            className={cn(
              "absolute flex",
              orientation === "horizontal" 
                ? "w-full h-full" 
                : "h-full w-full flex-col"
            )}
          >
            {Array.from({ length: Math.floor((max - min) / tickInterval) + 1 }).map((_, i) => {
              const tickValue = min + i * tickInterval;
              const position = ((tickValue - min) / (max - min)) * 100;
              
              return (
                <div
                  key={i}
                  className={cn(
                    "absolute bg-gray-300",
                    orientation === "horizontal" 
                      ? "top-1/2 -translate-y-1/2 w-px h-2" 
                      : "left-1/2 -translate-x-1/2 w-2 h-px"
                  )}
                  style={{
                    ...(orientation === "horizontal" 
                      ? { left: `${position}%` } 
                      : { top: `${position}%` })
                  }}
                />
              );
            })}
          </div>
        )}
        
        {/* Lower thumb (for range sliders) */}
        {isRange && Array.isArray(internalValue) && (
          <div
            className="absolute w-5 h-5 rounded-full cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-md"
            style={{
              backgroundColor: thumbColor,
              ...(orientation === "horizontal"
                ? { 
                    left: `${lowerPos}%`, 
                    top: "50%", 
                    transform: "translateX(-50%) translateY(-50%)" 
                  }
                : { 
                    bottom: `${lowerPos}%`, 
                    left: "50%", 
                    transform: "translateX(-50%) translateY(50%)" 
                  }),
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              handleMouseDown(e, 0);
            }}
          />
        )}
        
        {/* Upper thumb (for range sliders or single slider) */}
        <div
          className="absolute w-5 h-5 rounded-full cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-md"
          style={{
            backgroundColor: thumbColor,
            ...(orientation === "horizontal"
              ? { 
                  left: `${upperPos}%`, 
                  top: "50%", 
                  transform: "translateX(-50%) translateY(-50%)" 
                }
              : { 
                  bottom: `${upperPos}%`, 
                  left: "50%", 
                  transform: "translateX(-50%) translateY(50%)" 
                }),
          }}
          onMouseDown={(e) => {
            e.stopPropagation();
            if (isRange) {
              handleMouseDown(e, 1);
            } else {
              handleMouseDown(e);
            }
          }}
        />
        
        {/* Tooltips */}
        {showTooltip && isRange && Array.isArray(internalValue) && (
          <div 
            className="absolute pointer-events-none z-10"
            style={{
              ...(orientation === "horizontal"
                ? { left: `${lowerPos}%`, top: "-25px", transform: "translateX(-50%)" }
                : { bottom: `${lowerPos}%`, left: "calc(100% + 10px)", transform: "translateY(0)" }),
            }}
          >
            <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              {formatValue(internalValue[0])}
            </div>
          </div>
        )}
        
        {showTooltip && (
          <div 
            className="absolute pointer-events-none z-10"
            style={{
              ...(orientation === "horizontal"
                ? { left: `${upperPos}%`, top: "-25px", transform: "translateX(-50%)" }
                : { bottom: `${upperPos}%`, left: "calc(100% + 10px)", transform: "translateY(0)" }),
            }}
          >
            <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              {formatValue(Array.isArray(internalValue) ? internalValue[1] : internalValue)}
            </div>
          </div>
        )}
      </div>
      
      {showValue && (
        <div className="text-xs text-gray-500 mt-1">
          {isRange && Array.isArray(internalValue)
            ? `${formatValue(internalValue[0])} - ${formatValue(internalValue[1])}`
            : typeof internalValue === "number"
            ? `${formatValue(internalValue)}`
            : ""}
        </div>
      )}
    </div>
  );
}

export default RangeSlider;