"use client";

import { cn } from "@/lib/utils";
import * as React from "react";

// ============================================================================
// TYPES
// ============================================================================

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface SimpleChartProps {
  /** Chart data */
  data: ChartData[];
  /** Chart type */
  type: "bar" | "line" | "pie" | "doughnut" | "area" | "scatter" | "combo";
  /** Chart dimensions */
  width?: number;
  height?: number;
  /** Custom class */
  className?: string;
  /** Colors for chart segments */
  colors?: string[];
  /** Show labels */
  showLabels?: boolean;
  /** Show values */
  showValues?: boolean;
  /** Secondary data for combo charts */
  secondaryData?: ChartData[];
  /** Gradient colors */
  gradientColors?: [string, string];
}

// ============================================================================
// CONSTANTS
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
];

const GRADIENT_COLORS: [string, string][] = [
  ["#1152D4", "#56CCF2"],
  ["#27AE60", "#56CCF2"],
  ["#F2994A", "#F2C94C"],
  ["#EB5757", "#F2994A"],
  ["#9B51E0", "#BB6BD9"],
];

// ============================================================================
// BAR CHART COMPONENT
// ============================================================================

interface BarChartProps extends Omit<SimpleChartProps, 'type'> {
  type?: "bar";
}

export function BarChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  colors = DEFAULT_COLORS,
  showLabels = true,
  showValues = true
}: BarChartProps) {
  if (data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value), 0);
  const barWidth = (width - 60) / data.length;
  const barSpacing = 10;

  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      <svg width={width} height={height} className="overflow-visible">
        {/* Y-axis */}
        <line 
          x1={50} 
          y1={20} 
          x2={50} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        
        {/* X-axis */}
        <line 
          x1={50} 
          y1={height - 40} 
          x2={width - 20} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        
        {/* Bars */}
        {data.map((item, index) => {
          const barHeight = maxValue > 0 ? (item.value / maxValue) * (height - 80) : 0;
          const x = 60 + index * (barWidth + barSpacing);
          const y = height - 40 - barHeight;
          
          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth - barSpacing}
                height={barHeight}
                fill={item.color || colors[index % colors.length]}
                rx={4}
              />
              
              {/* Values */}
              {showValues && (
                <text
                  x={x + (barWidth - barSpacing) / 2}
                  y={y - 5}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#4B5563"
                >
                  {item.value}
                </text>
              )}
              
              {/* Labels */}
              {showLabels && (
                <text
                  x={x + (barWidth - barSpacing) / 2}
                  y={height - 20}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#6B7280"
                >
                  {item.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================================
// LINE CHART COMPONENT
// ============================================================================

interface LineChartProps extends Omit<SimpleChartProps, 'type'> {
  type?: "line";
}

export function LineChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  colors = DEFAULT_COLORS,
  showLabels = true,
  showValues = true
}: LineChartProps) {
  if (data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value), 0);
  const pointSpacing = (width - 80) / Math.max(data.length - 1, 1);

  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      <svg width={width} height={height} className="overflow-visible">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <g key={i}>
            <line
              x1={50}
              y1={20 + ratio * (height - 80)}
              x2={width - 20}
              y2={20 + ratio * (height - 80)}
              stroke="#E5E7EB"
              strokeWidth={0.5}
            />
            <text
              x={40}
              y={25 + ratio * (height - 80)}
              textAnchor="end"
              fontSize={10}
              fill="#9CA3AF"
            >
              {Math.round(maxValue * (1 - ratio))}
            </text>
          </g>
        ))}
        
        {/* X-axis */}
        <line 
          x1={50} 
          y1={height - 40} 
          x2={width - 20} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        
        {/* Line */}
        <polyline
          fill="none"
          stroke={colors[0]}
          strokeWidth={2}
          points={data.map((item, index) => {
            const x = 50 + index * pointSpacing;
            const y = height - 40 - (item.value / maxValue) * (height - 80);
            return `${x},${y}`;
          }).join(" ")}
        />
        
        {/* Points */}
        {data.map((item, index) => {
          const x = 50 + index * pointSpacing;
          const y = height - 40 - (item.value / maxValue) * (height - 80);
          
          return (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r={4}
                fill={colors[0]}
                stroke="white"
                strokeWidth={2}
              />
              
              {/* Values */}
              {showValues && (
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#4B5563"
                >
                  {item.value}
                </text>
              )}
              
              {/* Labels */}
              {showLabels && (
                <text
                  x={50 + index * pointSpacing}
                  y={height - 20}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#6B7280"
                >
                  {item.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================================
// PIE CHART COMPONENT
// ============================================================================

interface PieChartProps extends Omit<SimpleChartProps, 'type'> {
  type?: "pie";
}

export function PieChart({ 
  data, 
  width = 300, 
  height = 300, 
  className,
  colors = DEFAULT_COLORS
}: PieChartProps) {
  if (data.length === 0) return null;
  
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const center = { x: width / 2, y: height / 2 };
  const radius = Math.min(width, height) / 2 - 20;
  
  let startAngle = 0;
  
  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      <svg width={width} height={height} className="overflow-visible">
        {data.map((item, index) => {
          const sliceAngle = (item.value / total) * 2 * Math.PI;
          const endAngle = startAngle + sliceAngle;
          
          // Calculate start and end points
          const startX = center.x + radius * Math.cos(startAngle);
          const startY = center.y + radius * Math.sin(startAngle);
          const endX = center.x + radius * Math.cos(endAngle);
          const endY = center.y + radius * Math.sin(endAngle);
          
          // Large arc flag (if slice is larger than half circle)
          const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;
          
          const pathData = [
            `M ${center.x} ${center.y}`,  // Move to center
            `L ${startX} ${startY}`,      // Line to start of arc
            `A ${radius} ${radius}`,      // Arc command
            `0 ${largeArcFlag} 1`,        // Arc flags
            `${endX} ${endY}`,            // End of arc
            `Z`                           // Close path
          ].join(" ");
          
          const midAngle = startAngle + sliceAngle / 2;
          const labelX = center.x + (radius * 0.7) * Math.cos(midAngle);
          const labelY = center.y + (radius * 0.7) * Math.sin(midAngle);
          
          startAngle = endAngle;
          
          return (
            <g key={index}>
              <path
                d={pathData}
                fill={item.color || colors[index % colors.length]}
                stroke="white"
                strokeWidth={2}
              />
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={12}
                fill="white"
                fontWeight="bold"
              >
                {Math.round((item.value / total) * 100)}%
              </text>
            </g>
          );
        })}
        
        {/* Legend */}
        <g transform={`translate(${width - 120}, 20)`}>
          {data.map((item, index) => (
            <g key={index} transform={`translate(0, ${index * 20})`}>
              <rect
                x={0}
                y={0}
                width={12}
                height={12}
                fill={item.color || colors[index % colors.length]}
                rx={2}
              />
              <text x={18} y={10} fontSize={12} fill="#4B5563">
                {item.name}: {item.value}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// AREA CHART COMPONENT
// ============================================================================

interface AreaChartProps extends Omit<SimpleChartProps, 'type'> {
  type?: "area";
  gradientColors?: [string, string];
}

export function AreaChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  colors = DEFAULT_COLORS,
  gradientColors = GRADIENT_COLORS[0],
  showLabels = true,
  showValues = true
}: AreaChartProps) {
  if (data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value), 0);
  const pointSpacing = (width - 80) / Math.max(data.length - 1, 1);
  
  const points = data.map((item, index) => {
    const x = 50 + index * pointSpacing;
    const y = height - 40 - (item.value / maxValue) * (height - 80);
    return { x, y, item };
  });
  
  const areaPoints = [
    `50,${height - 40}`,
    ...points.map(p => `${p.x},${p.y}`),
    `${50 + (data.length - 1) * pointSpacing},${height - 40}`
  ].join(' ');
  
  const linePoints = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      <svg width={width} height={height} className="overflow-visible">
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={gradientColors[0]} stopOpacity="0.3" />
            <stop offset="100%" stopColor={gradientColors[1]} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <g key={i}>
            <line
              x1={50}
              y1={20 + ratio * (height - 80)}
              x2={width - 20}
              y2={20 + ratio * (height - 80)}
              stroke="#E5E7EB"
              strokeWidth={0.5}
            />
            <text
              x={40}
              y={25 + ratio * (height - 80)}
              textAnchor="end"
              fontSize={10}
              fill="#9CA3AF"
            >
              {Math.round(maxValue * (1 - ratio))}
            </text>
          </g>
        ))}
        
        {/* X-axis */}
        <line 
          x1={50} 
          y1={height - 40} 
          x2={width - 20} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        
        {/* Area */}
        <polygon
          points={areaPoints}
          fill="url(#areaGradient)"
          stroke="none"
        />
        
        {/* Line */}
        <polyline
          fill="none"
          stroke={gradientColors[0]}
          strokeWidth={2}
          points={linePoints}
        />
        
        {/* Points */}
        {points.map((point, index) => (
          <g key={index}>
            <circle
              cx={point.x}
              cy={point.y}
              r={4}
              fill={gradientColors[0]}
              stroke="white"
              strokeWidth={2}
            />
            
            {/* Values */}
            {showValues && (
              <text
                x={point.x}
                y={point.y - 10}
                textAnchor="middle"
                fontSize={12}
                fill="#4B5563"
              >
                {point.item.value}
              </text>
            )}
            
            {/* Labels */}
            {showLabels && (
              <text
                x={point.x}
                y={height - 20}
                textAnchor="middle"
                fontSize={12}
                fill="#6B7280"
              >
                {point.item.name}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

// ============================================================================
// DOUGHNUT CHART COMPONENT
// ============================================================================

interface DoughnutChartProps extends Omit<SimpleChartProps, 'type'> {
  type?: "doughnut";
}

export function DoughnutChart({ 
  data, 
  width = 300, 
  height = 300, 
  className,
  colors = DEFAULT_COLORS
}: DoughnutChartProps) {
  if (data.length === 0) return null;
  
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const center = { x: width / 2, y: height / 2 };
  const outerRadius = Math.min(width, height) / 2 - 20;
  const innerRadius = outerRadius * 0.6;
  
  let startAngle = 0;
  
  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      <svg width={width} height={height} className="overflow-visible">
        {data.map((item, index) => {
          const sliceAngle = (item.value / total) * 2 * Math.PI;
          const endAngle = startAngle + sliceAngle;
          
          // Calculate points for the doughnut slice
          const outerStartX = center.x + outerRadius * Math.cos(startAngle);
          const outerStartY = center.y + outerRadius * Math.sin(startAngle);
          const outerEndX = center.x + outerRadius * Math.cos(endAngle);
          const outerEndY = center.y + outerRadius * Math.sin(endAngle);
          
          const innerStartX = center.x + innerRadius * Math.cos(endAngle);
          const innerStartY = center.y + innerRadius * Math.sin(endAngle);
          const innerEndX = center.x + innerRadius * Math.cos(startAngle);
          const innerEndY = center.y + innerRadius * Math.sin(startAngle);
          
          const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;
          
          const pathData = [
            `M ${outerStartX} ${outerStartY}`,
            `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEndX} ${outerEndY}`,
            `L ${innerStartX} ${innerStartY}`,
            `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerEndX} ${innerEndY}`,
            `Z`
          ].join(' ');
          
          const midAngle = startAngle + sliceAngle / 2;
          const labelX = center.x + ((outerRadius + innerRadius) / 2) * Math.cos(midAngle);
          const labelY = center.y + ((outerRadius + innerRadius) / 2) * Math.sin(midAngle);
          
          startAngle = endAngle;
          
          return (
            <g key={index}>
              <path
                d={pathData}
                fill={item.color || colors[index % colors.length]}
                stroke="white"
                strokeWidth={2}
              />
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={12}
                fill="#4B5563"
                fontWeight="bold"
              >
                {Math.round((item.value / total) * 100)}%
              </text>
            </g>
          );
        })}
        
        {/* Legend */}
        <g transform={`translate(${width - 120}, 20)`}>
          {data.map((item, index) => (
            <g key={index} transform={`translate(0, ${index * 20})`}>
              <rect
                x={0}
                y={0}
                width={12}
                height={12}
                fill={item.color || colors[index % colors.length]}
                rx={2}
              />
              <text x={18} y={10} fontSize={12} fill="#4B5563">
                {item.name}: {item.value}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// SCATTER CHART COMPONENT
// ============================================================================

interface ScatterChartProps extends Omit<SimpleChartProps, 'type'> {
  type?: "scatter";
}

export function ScatterChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  colors = DEFAULT_COLORS,
  showLabels = true
}: ScatterChartProps) {
  if (data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(d => d.value), 0);
  const minValue = Math.min(...data.map(d => d.value), 0);
  const valueRange = maxValue - minValue || 1;
  
  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      <svg width={width} height={height} className="overflow-visible">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <g key={i}>
            <line
              x1={50}
              y1={20 + ratio * (height - 80)}
              x2={width - 20}
              y2={20 + ratio * (height - 80)}
              stroke="#E5E7EB"
              strokeWidth={0.5}
            />
            <line
              x1={50 + ratio * (width - 70)}
              y1={20}
              x2={50 + ratio * (width - 70)}
              y2={height - 40}
              stroke="#E5E7EB"
              strokeWidth={0.5}
            />
          </g>
        ))}
        
        {/* Axes */}
        <line 
          x1={50} 
          y1={20} 
          x2={50} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        <line 
          x1={50} 
          y1={height - 40} 
          x2={width - 20} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        
        {/* Points */}
        {data.map((item, index) => {
          const x = 50 + (index / Math.max(data.length - 1, 1)) * (width - 70);
          const y = height - 40 - ((item.value - minValue) / valueRange) * (height - 80);
          const size = Math.max(6, Math.min(12, (item.value / maxValue) * 12));
          
          return (
            <g key={index}>
              <circle
                cx={x}
                cy={y}
                r={size}
                fill={item.color || colors[index % colors.length]}
                stroke="white"
                strokeWidth={2}
                opacity="0.8"
              />
              
              {/* Labels */}
              {showLabels && (
                <text
                  x={x}
                  y={y - size - 5}
                  textAnchor="middle"
                  fontSize={10}
                  fill="#4B5563"
                >
                  {item.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================================
// COMBO CHART COMPONENT
// ============================================================================

interface ComboChartProps extends Omit<SimpleChartProps, 'type'> {
  type?: "combo";
  secondaryData?: ChartData[];
}

export function ComboChart({ 
  data, 
  secondaryData = [],
  width = 400, 
  height = 300, 
  className,
  colors = DEFAULT_COLORS,
  showLabels = true,
  showValues = true
}: ComboChartProps) {
  if (data.length === 0) return null;
  
  const allValues = [...data.map(d => d.value), ...secondaryData.map(d => d.value)];
  const maxValue = Math.max(...allValues, 0);
  const barWidth = (width - 60) / data.length;
  const barSpacing = 10;
  const pointSpacing = (width - 80) / Math.max(data.length - 1, 1);

  return (
    <div className={cn("relative", className)} style={{ width, height }}>
      <svg width={width} height={height} className="overflow-visible">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <g key={i}>
            <line
              x1={50}
              y1={20 + ratio * (height - 80)}
              x2={width - 20}
              y2={20 + ratio * (height - 80)}
              stroke="#E5E7EB"
              strokeWidth={0.5}
            />
            <text
              x={40}
              y={25 + ratio * (height - 80)}
              textAnchor="end"
              fontSize={10}
              fill="#9CA3AF"
            >
              {Math.round(maxValue * (1 - ratio))}
            </text>
          </g>
        ))}
        
        {/* Axes */}
        <line 
          x1={50} 
          y1={20} 
          x2={50} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        <line 
          x1={50} 
          y1={height - 40} 
          x2={width - 20} 
          y2={height - 40} 
          stroke="#D1D5DB" 
          strokeWidth={1} 
        />
        
        {/* Bars */}
        {data.map((item, index) => {
          const barHeight = maxValue > 0 ? (item.value / maxValue) * (height - 80) : 0;
          const x = 60 + index * (barWidth + barSpacing);
          const y = height - 40 - barHeight;
          
          return (
            <g key={`bar-${index}`}>
              <rect
                x={x}
                y={y}
                width={barWidth - barSpacing}
                height={barHeight}
                fill={item.color || colors[index % colors.length]}
                rx={4}
                opacity="0.7"
              />
              
              {/* Bar values */}
              {showValues && (
                <text
                  x={x + (barWidth - barSpacing) / 2}
                  y={y - 5}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#4B5563"
                >
                  {item.value}
                </text>
              )}
            </g>
          );
        })}
        
        {/* Line for secondary data */}
        {secondaryData.length > 0 && (
          <polyline
            fill="none"
            stroke={colors[1] || "#27AE60"}
            strokeWidth={3}
            points={secondaryData.map((item, index) => {
              const x = 50 + index * pointSpacing;
              const y = height - 40 - (item.value / maxValue) * (height - 80);
              return `${x},${y}`;
            }).join(" ")}
          />
        )}
        
        {/* Points for secondary data */}
        {secondaryData.map((item, index) => {
          const x = 50 + index * pointSpacing;
          const y = height - 40 - (item.value / maxValue) * (height - 80);
          
          return (
            <g key={`line-${index}`}>
              <circle
                cx={x}
                cy={y}
                r={5}
                fill={colors[1] || "#27AE60"}
                stroke="white"
                strokeWidth={2}
              />
              
              {/* Line values */}
              {showValues && (
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  fontSize={12}
                  fill="#4B5563"
                >
                  {item.value}
                </text>
              )}
            </g>
          );
        })}
        
        {/* Labels */}
        {showLabels && data.map((item, index) => {
          const x = 60 + index * (barWidth + barSpacing) + (barWidth - barSpacing) / 2;
          return (
            <text
              key={`label-${index}`}
              x={x}
              y={height - 20}
              textAnchor="middle"
              fontSize={12}
              fill="#6B7280"
            >
              {item.name}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================================
// MAIN SIMPLE CHART COMPONENT
// ============================================================================

export function SimpleChart({
  data,
  type,
  width = 400,
  height = 300,
  className,
  colors = DEFAULT_COLORS,
  showLabels = true,
  showValues = true,
  secondaryData,
  gradientColors
}: SimpleChartProps) {
  switch (type) {
    case "bar":
      return (
        <BarChart
          data={data}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showLabels={showLabels}
          showValues={showValues}
        />
      );
    case "line":
      return (
        <LineChart
          data={data}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showLabels={showLabels}
          showValues={showValues}
        />
      );
    case "pie":
      return (
        <PieChart
          data={data}
          width={width}
          height={height}
          className={className}
          colors={colors}
        />
      );
    case "area":
      return (
        <AreaChart
          data={data}
          width={width}
          height={height}
          className={className}
          colors={colors}
          gradientColors={gradientColors}
          showLabels={showLabels}
          showValues={showValues}
        />
      );
    case "doughnut":
      return (
        <DoughnutChart
          data={data}
          width={width}
          height={height}
          className={className}
          colors={colors}
        />
      );
    case "scatter":
      return (
        <ScatterChart
          data={data}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showLabels={showLabels}
        />
      );
    case "combo":
      return (
        <ComboChart
          data={data}
          secondaryData={secondaryData}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showLabels={showLabels}
          showValues={showValues}
        />
      );
    default:
      return (
        <div className="w-full h-64 flex items-center justify-center text-muted-foreground">
          Unsupported chart type
        </div>
      );
  }
}

export default SimpleChart;