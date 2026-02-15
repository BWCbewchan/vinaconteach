"use client";

import { cn } from "@/lib/utils";
import { Check, Clock, MapPin, User } from "lucide-react";
import * as React from "react";

// ============================================================================
// TYPES
// ============================================================================

export interface TimelineItem {
  /** Unique identifier */
  id: string;
  /** Title of the event */
  title: string;
  /** Description of the event */
  description?: string;
  /** Date/time of the event */
  date?: string;
  /** Status of the event */
  status?: "pending" | "in-progress" | "completed" | "cancelled";
  /** Icon to display */
  icon?: React.ReactNode;
  /** Color of the event */
  color?: string;
  /** URL for the event */
  url?: string;
}

export interface TimelineProps {
  /** Timeline items */
  items: TimelineItem[];
  /** Timeline orientation */
  orientation?: "vertical" | "horizontal";
  /** Custom class */
  className?: string;
  /** Show icons */
  showIcons?: boolean;
  /** Show status indicators */
  showStatus?: boolean;
  /** Interactive timeline */
  interactive?: boolean;
  /** On item click handler */
  onItemClick?: (item: TimelineItem) => void;
}

// ============================================================================
// CONSTANTS
// ============================================================================

const STATUS_COLORS = {
  pending: "bg-gray-400",
  "in-progress": "bg-blue-500",
  completed: "bg-green-500",
  cancelled: "bg-red-500",
};

const DEFAULT_ICONS = {
  pending: <Clock className="w-4 h-4" />,
  "in-progress": <Clock className="w-4 h-4" />,
  completed: <Check className="w-4 h-4" />,
  cancelled: <Check className="w-4 h-4" />,
};

// ============================================================================
// TIMELINE COMPONENT
// ============================================================================

export function Timeline({
  items,
  orientation = "vertical",
  className,
  showIcons = true,
  showStatus = true,
  interactive = false,
  onItemClick,
}: TimelineProps) {
  if (items.length === 0) return null;

  const containerClasses = cn(
    "w-full",
    orientation === "vertical" 
      ? "flex flex-col space-y-6" 
      : "flex flex-row space-x-6",
    className
  );

  const itemClasses = cn(
    "relative",
    orientation === "vertical" 
      ? "flex flex-row items-start" 
      : "flex flex-col items-center"
  );

  return (
    <div className={containerClasses}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const statusColor = STATUS_COLORS[item.status || "pending"];
        const icon = item.icon || DEFAULT_ICONS[item.status || "pending"];

        return (
          <div key={item.id} className={itemClasses}>
            {/* Timeline connector */}
            {orientation === "vertical" && (
              <>
                <div className="flex flex-col items-center mr-4">
                  {/* Dot */}
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-4 border-white z-10",
                      statusColor,
                      interactive && "cursor-pointer hover:scale-110 transition-transform"
                    )}
                    onClick={() => onItemClick?.(item)}
                  />
                  
                  {/* Line */}
                  {!isLast && (
                    <div className="w-0.5 h-full bg-gray-200 my-2 flex-1" />
                  )}
                </div>
                
                {/* Content */}
                <div 
                  className={cn(
                    "flex-1 bg-white p-4 rounded-lg shadow-sm border border-gray-200",
                    interactive && "cursor-pointer hover:shadow-md transition-shadow"
                  )}
                  onClick={() => onItemClick?.(item)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      {item.description && (
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      )}
                      {item.date && (
                        <p className="text-xs text-gray-500 mt-2 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {item.date}
                        </p>
                      )}
                    </div>
                    
                    {showStatus && item.status && (
                      <span className={cn(
                        "text-xs px-2 py-1 rounded-full capitalize",
                        item.status === "completed" && "bg-green-100 text-green-800",
                        item.status === "in-progress" && "bg-blue-100 text-blue-800",
                        item.status === "pending" && "bg-yellow-100 text-yellow-800",
                        item.status === "cancelled" && "bg-red-100 text-red-800",
                      )}>
                        {item.status.replace("-", " ")}
                      </span>
                    )}
                  </div>
                </div>
              </>
            )}

            {orientation === "horizontal" && (
              <>
                <div className="flex flex-col items-center mb-2">
                  {/* Dot */}
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-4 border-white z-10",
                      statusColor,
                      interactive && "cursor-pointer hover:scale-110 transition-transform"
                    )}
                    onClick={() => onItemClick?.(item)}
                  />
                  
                  {/* Content */}
                  <div 
                    className={cn(
                      "mt-2 bg-white p-3 rounded-lg shadow-sm border border-gray-200 max-w-[200px]",
                      interactive && "cursor-pointer hover:shadow-md transition-shadow"
                    )}
                    onClick={() => onItemClick?.(item)}
                  >
                    <h3 className="font-semibold text-xs text-gray-900">{item.title}</h3>
                    {item.date && (
                      <p className="text-xs text-gray-500 mt-1 flex items-center">
                        <Clock className="w-2.5 h-2.5 mr-1" />
                        {item.date}
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Line */}
                {!isLast && (
                  <div className="w-full h-0.5 bg-gray-200 my-2 flex-1" />
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Timeline;