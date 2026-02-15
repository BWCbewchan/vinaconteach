"use client";

import { Progress as UiProgress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface ProgressProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  color?: "primary" | "success" | "warning" | "danger";
  showLabel?: boolean;
  className?: string;
}

/**
 * Progress component wrapper around UI Progress
 * @deprecated Use @/components/ui/progress directly
 */
export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  size = "md",
  color = "primary",
  showLabel = false,
  className,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizeClasses = {
      sm: "h-1.5",
      md: "h-2.5",
      lg: "h-4",
  };

  const colorClasses = {
      primary: "bg-primary",
      success: "bg-emerald-500",
      warning: "bg-amber-500",
      danger: "bg-red-500",
  };

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between text-[13px] font-medium mb-1.5">
          <span className="text-slate-500 dark:text-slate-400">Tiến độ</span>
          <span className="text-slate-900 dark:text-slate-100">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={cn("relative w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800", sizeClasses[size])}>
        <div 
          className={cn("h-full w-full flex-1 transition-all duration-500 ease-in-out", colorClasses[color])}
          style={{ transform: `translateX(-${100 - percentage}%)` }}
        />
      </div>
    </div>
  );
};

/* Circular Progress */
export interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: "primary" | "success" | "warning" | "danger";
  showLabel?: boolean;
  className?: string;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  max = 100,
  size = 64,
  strokeWidth = 6,
  color = "primary",
  showLabel = true,
  className,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const colorMap = { 
      primary: "stroke-primary", 
      success: "stroke-green-500", 
      warning: "stroke-yellow-500", 
      danger: "stroke-red-500" 
  };

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={strokeWidth} className="stroke-muted" />
        <circle 
            cx={size / 2} 
            cy={size / 2} 
            r={radius} 
            fill="none" 
            strokeWidth={strokeWidth} 
            strokeLinecap="round" 
            strokeDasharray={circumference} 
            strokeDashoffset={strokeDashoffset} 
            className={cn("transition-all duration-500 ease-out", colorMap[color])} 
        />
      </svg>
      {showLabel && (
        <span className="absolute text-xs font-bold text-foreground">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
};
