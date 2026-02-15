"use client";

import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  ZAxis,
  ComposedChart
} from 'recharts';
import { cn } from "@/lib/utils";
import React, { memo, useMemo } from "react";

// ============================================================================
// TYPES
// ============================================================================

export interface ChartDataPoint {
  name?: string;
  subject?: string;
  [key: string]: string | number | undefined;
}

export interface OptimizedChartProps {
  /** Chart data */
  data: ChartDataPoint[];
  /** Chart type */
  type: "bar" | "line" | "area" | "pie" | "doughnut" | "radar" | "scatter" | "composed";
  /** Chart dimensions */
  width?: number;
  height?: number;
  /** Custom class */
  className?: string;
  /** Animation settings */
  animationDuration?: number;
  /** Data keys for different series */
  dataKeys?: string[];
  /** Colors for chart segments */
  colors?: string[];
  /** Chart title */
  title?: string;
  /** Show tooltip */
  showTooltip?: boolean;
  /** Show legend */
  showLegend?: boolean;
  /** Custom tooltip formatter */
  tooltipFormatter?: (value: any, name: string, props: any) => [any, string];
  /** Secondary axis data key */
  secondaryDataKey?: string;
}

// ============================================================================
// CONSTANTS
// ============================================================================

const DEFAULT_COLORS = [
  "#3B82F6", // Modern blue
  "#10B981", // Emerald green
  "#F59E0B", // Amber orange
  "#EF4444", // Red
  "#8B5CF6", // Violet
  "#06B6D4", // Cyan
  "#F97316", // Orange
  "#EC4899", // Pink
  "#6366F1", // Indigo
  "#14B8A6", // Teal
];

const ANIMATION_DURATION = 300;

// ============================================================================
// OPTIMIZED TOOLTIP COMPONENT
// ============================================================================

const OptimizedTooltip = memo(({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-900 mb-1">{label}</p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-gray-600">
                {entry.dataKey}: 
                <span className="font-medium text-gray-900 ml-1">
                  {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
});

OptimizedTooltip.displayName = 'OptimizedTooltip';

// ============================================================================
// OPTIMIZED CHART COMPONENTS
// ============================================================================

export const OptimizedBarChart = memo(function OptimizedBarChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys = ['value'],
  colors = DEFAULT_COLORS,
  showTooltip = true,
  showLegend = true,
  animationDuration = ANIMATION_DURATION
}: OptimizedChartProps) {
  // Memoize chart calculations
  const maxValue = useMemo(() => 
    Math.max(...data.flatMap(d => dataKeys.map(key => (d[key] as number) || 0)), 0),
    [data, dataKeys]
  );

  return (
    <div className={cn("w-full", className)} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey={data[0]?.subject ? "subject" : "name"} 
            stroke="#6b7280" 
            angle={0}
            textAnchor="middle"
            height={60}
            tick={{ fontSize: 12 }}
          />
          <YAxis stroke="#6b7280" domain={[0, maxValue * 1.1]} />
          {showTooltip && <Tooltip content={<OptimizedTooltip />} />}
          {showLegend && (
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
            />
          )}
          {dataKeys.map((key, index) => (
            <Bar 
              key={key} 
              dataKey={key} 
              fill={colors[index % colors.length]} 
              radius={[4, 4, 0, 0]}
              animationDuration={animationDuration}
              animationEasing="ease-out"
            >
              {/* Value labels are handled in the main component for better performance */}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});

export const OptimizedLineChart = memo(function OptimizedLineChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys = ['value'],
  colors = DEFAULT_COLORS,
  showTooltip = true,
  showLegend = true,
  animationDuration = ANIMATION_DURATION
}: OptimizedChartProps) {
  return (
    <div className={cn("w-full", className)} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey={data[0]?.subject ? "subject" : "name"} 
            stroke="#6b7280" 
            angle={0}
            textAnchor="middle"
            height={60}
            tick={{ fontSize: 12 }}
          />
          <YAxis stroke="#6b7280" />
          {showTooltip && <Tooltip content={<OptimizedTooltip />} />}
          {showLegend && (
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
            />
          )}
          {dataKeys.map((key, index) => (
            <Line 
              key={key} 
              type="monotone" 
              dataKey={key} 
              stroke={colors[index % colors.length]} 
              strokeWidth={3}
              dot={{ r: 5, fill: colors[index % colors.length], strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 7, stroke: '#fff', strokeWidth: 2 }}
              animationDuration={animationDuration}
              animationEasing="ease-out"
            />
          ))}
          {/* Value labels are handled in the main component for better performance */}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
});

export const OptimizedPieChart = memo(function OptimizedPieChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys = ['value'],
  colors = DEFAULT_COLORS,
  showTooltip = true,
  showLegend = true,
  type = "pie",
  animationDuration = ANIMATION_DURATION
}: OptimizedChartProps & { type?: "pie" | "doughnut" }) {
  const dataKey = dataKeys[0] || 'value';
  const total = useMemo(() => data.reduce((sum, item) => sum + (item[dataKey] as number || 0), 0), [data, dataKey]);

  return (
    <div className={cn("w-full", className)} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={type === "doughnut" ? 80 : 100}
            innerRadius={type === "doughnut" ? 60 : 0}
            fill="#8884d8"
            dataKey={dataKey}
            nameKey={data[0]?.subject ? "subject" : "name"}
            animationDuration={animationDuration}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          {showTooltip && <Tooltip content={<OptimizedTooltip />} />}
          {showLegend && (
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
});

// ============================================================================
// MAIN OPTIMIZED CHART COMPONENT
// ============================================================================

export function OptimizedChart({
  data,
  type,
  width = 400,
  height = 300,
  className,
  dataKeys = ['value'],
  colors = DEFAULT_COLORS,
  title,
  showTooltip = true,
  showLegend = true,
  tooltipFormatter,
  secondaryDataKey,
  animationDuration = ANIMATION_DURATION
}: OptimizedChartProps) {
  const chartProps = {
    data,
    type,
    width,
    height,
    className,
    dataKeys,
    colors,
    showTooltip,
    showLegend,
    tooltipFormatter,
    secondaryDataKey,
    animationDuration
  };

  const renderChart = () => {
    switch (type) {
      case "bar":
        return <OptimizedBarChart {...chartProps} />;
      case "line":
        return <OptimizedLineChart {...chartProps} />;
      case "pie":
        return <OptimizedPieChart {...chartProps} type="pie" />;
      case "doughnut":
        return <OptimizedPieChart {...chartProps} type="doughnut" />;
      default:
        return (
          <div className="w-full h-64 flex items-center justify-center text-muted-foreground">
            Chart type not yet implemented
          </div>
        );
    }
  };

  return (
    <div className="w-full">
      {title && <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>}
      {renderChart()}
    </div>
  );
}

export default OptimizedChart;