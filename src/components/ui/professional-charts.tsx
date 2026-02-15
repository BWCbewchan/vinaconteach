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
import React, { memo, useMemo, useCallback } from "react";

// ============================================================================ 
// TYPES
// ============================================================================

export interface ChartDataPoint {
  name?: string;
  subject?: string;
  [key: string]: string | number | undefined;
}

export interface ProfessionalChartProps {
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
  /** Performance optimization */
  debounceDelay?: number;
  /** Responsive behavior */
  responsive?: boolean;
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

// Performance optimization constants
const DEBOUNCE_DELAY = 100;
const ANIMATION_DURATION = 300;

// ============================================================================
// CUSTOM TOOLTIP COMPONENT
// ============================================================================

// Memoized tooltip component for better performance
const CustomTooltip = React.memo(({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg backdrop-blur-sm">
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
                  {entry.value.toLocaleString()}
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

CustomTooltip.displayName = 'CustomTooltip';

// ============================================================================
// PROFESSIONAL CHART COMPONENTS
// ============================================================================

interface ProfessionalBarChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  className?: string;
  dataKeys: string[];
  colors: string[];
  showTooltip: boolean;
  showLegend: boolean;
}

export const ProfessionalBarChart = memo(function ProfessionalBarChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys,
  colors,
  showTooltip,
  showLegend,
  animationDuration = ANIMATION_DURATION
}: ProfessionalBarChartProps & { animationDuration?: number }) {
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
          <YAxis stroke="#6b7280" />
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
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
            >
              {data.map((entry, index) => (
                <text
                  key={`label-${index}`}
                  x={index * (280 / data.length) + (280 / data.length / 2) + 50}
                  y={height - 40 - (entry[key as keyof typeof entry] as number) * 0.8 - 10}
                  textAnchor="middle"
                  fill="#4b5563"
                  fontSize={12}
                  fontWeight="500"
                >
                  {entry[key as keyof typeof entry]}
                </text>
              ))}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});

interface ProfessionalLineChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  className?: string;
  dataKeys: string[];
  colors: string[];
  showTooltip: boolean;
  showLegend: boolean;
}

export const ProfessionalLineChart = memo(function ProfessionalLineChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys,
  colors,
  showTooltip,
  showLegend,
  animationDuration = ANIMATION_DURATION
}: ProfessionalLineChartProps & { animationDuration?: number }) {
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
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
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
              strokeWidth={2}
              dot={{ r: 4, fill: colors[index % colors.length] }}
              activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
            />
          ))}
          {/* Add labels to line points */}
          {dataKeys.map((key, index) => (
            data.map((entry, dataIndex) => (
              <text
                key={`line-label-${index}-${dataIndex}`}
                x={50 + dataIndex * ((width - 100) / (data.length - 1))}
                y={height - 40 - ((entry[key as keyof typeof entry] as number) / Math.max(...data.map(d => d[key as keyof typeof entry] as number)) * (height - 80)) - 10}
                textAnchor="middle"
                fill="#4b5563"
                fontSize={12}
                fontWeight="500"
              >
                {entry[key as keyof typeof entry]}
              </text>
            ))
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
});

interface ProfessionalAreaChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  className?: string;
  dataKeys: string[];
  colors: string[];
  showTooltip: boolean;
  showLegend: boolean;
}

export const ProfessionalAreaChart = memo(function ProfessionalAreaChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys,
  colors,
  showTooltip,
  showLegend,
  animationDuration = ANIMATION_DURATION
}: ProfessionalAreaChartProps & { animationDuration?: number }) {
  return (
    <div className={cn("w-full", className)} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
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
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
          {showLegend && (
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
            />
          )}
          {dataKeys.map((key, index) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={0.3}
              strokeWidth={2}
            />
          ))}
          {/* Add labels to area points */}
          {dataKeys.map((key, index) => (
            data.map((entry, dataIndex) => (
              <text
                key={`area-label-${index}-${dataIndex}`}
                x={50 + dataIndex * ((width - 100) / (data.length - 1))}
                y={height - 40 - ((entry[key as keyof typeof entry] as number) / Math.max(...data.map(d => d[key as keyof typeof entry] as number)) * (height - 80)) - 10}
                textAnchor="middle"
                fill="#4b5563"
                fontSize={12}
                fontWeight="500"
              >
                {entry[key as keyof typeof entry]}
              </text>
            ))
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

interface ProfessionalPieChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  className?: string;
  dataKeys: string[];
  colors: string[];
  showTooltip: boolean;
  showLegend: boolean;
  type: "pie" | "doughnut";
}

export const ProfessionalPieChart = memo(function ProfessionalPieChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys,
  colors,
  showTooltip,
  showLegend,
  type,
  animationDuration = ANIMATION_DURATION
}: ProfessionalPieChartProps & { animationDuration?: number }) {
  const dataKey = dataKeys[0] || 'value';
  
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
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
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

interface ProfessionalRadarChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  className?: string;
  dataKeys: string[];
  colors: string[];
  showTooltip: boolean;
}

export const ProfessionalRadarChart = memo(function ProfessionalRadarChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys,
  colors,
  showTooltip,
  animationDuration = ANIMATION_DURATION
}: ProfessionalRadarChartProps & { animationDuration?: number }) {
  return (
    <div className={cn("w-full", className)} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="name" />
          <PolarRadiusAxis />
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
          {dataKeys.map((key, index) => (
            <Radar
              key={key}
              name={key}
              dataKey={key}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={0.3}
              strokeWidth={2}
            />
          ))}
          {/* Add labels to radar points */}
          {data.map((entry, index) => (
            <text
              key={`radar-label-${index}`}
              x={200 + Math.cos((index * 2 * Math.PI) / data.length) * 120}
              y={150 + Math.sin((index * 2 * Math.PI) / data.length) * 120}
              textAnchor="middle"
              fill="#4b5563"
              fontSize={12}
              fontWeight="500"
            >
              {entry[dataKeys[0]]}
            </text>
          ))}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
});

interface ProfessionalScatterChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  className?: string;
  dataKeys: string[];
  colors: string[];
  showTooltip: boolean;
  showLegend: boolean;
}

export const ProfessionalScatterChart = memo(function ProfessionalScatterChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys,
  colors,
  showTooltip,
  showLegend,
  animationDuration = ANIMATION_DURATION
}: ProfessionalScatterChartProps & { animationDuration?: number }) {
  return (
    <div className={cn("w-full", className)} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis type="number" dataKey={dataKeys[0]} stroke="#6b7280" />
          <YAxis type="number" dataKey={dataKeys[1]} stroke="#6b7280" />
          <ZAxis range={[100]} />
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
          {showLegend && (
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
            />
          )}
          <Scatter 
            name="Data Points" 
            data={data} 
            fill={colors[0]} 
            shape="circle"
          >
            {data.map((entry, index) => (
              <text
                key={`scatter-label-${index}`}
                x={entry[dataKeys[0]] as number}
                y={(entry[dataKeys[1]] as number) - 15}
                textAnchor="middle"
                fill="#4b5563"
                fontSize={12}
                fontWeight="500"
              >
                {`(${entry[dataKeys[0]]}, ${entry[dataKeys[1]]})`}
              </text>
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
});

interface ProfessionalComposedChartProps {
  data: ChartDataPoint[];
  width?: number;
  height?: number;
  className?: string;
  dataKeys: string[];
  colors: string[];
  showTooltip: boolean;
  showLegend: boolean;
  secondaryDataKey?: string;
}

export const ProfessionalComposedChart = memo(function ProfessionalComposedChart({ 
  data, 
  width = 400, 
  height = 300, 
  className,
  dataKeys,
  colors,
  showTooltip,
  showLegend,
  secondaryDataKey,
  animationDuration = ANIMATION_DURATION
}: ProfessionalComposedChartProps & { animationDuration?: number }) {
  return (
    <div className={cn("w-full", className)} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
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
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
          {showLegend && (
            <Legend 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
            />
          )}
          
          {/* Bar series */}
          <Bar 
            dataKey={dataKeys[0]} 
            fill={colors[0]} 
            radius={[4, 4, 0, 0]}
          >
            {data.map((entry, index) => (
              <text
                key={`bar-label-${index}`}
                x={index * (width / data.length) + (width / data.length / 2)}
                y={height - 40 - (entry[dataKeys[0] as keyof typeof entry] as number) * 0.8 - 10}
                textAnchor="middle"
                fill="#4b5563"
                fontSize={12}
                fontWeight="500"
              >
                {entry[dataKeys[0] as keyof typeof entry]}
              </text>
            ))}
          </Bar>
          
          {/* Line series */}
          {secondaryDataKey && (
            <Line 
              type="monotone" 
              dataKey={secondaryDataKey} 
              stroke={colors[1]} 
              strokeWidth={2}
              dot={{ r: 4, fill: colors[1] }}
              activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
            />
          )}
          
          {/* Line value labels */}
          {secondaryDataKey && (
            data.map((entry, index) => (
              <text
                key={`line-label-${index}`}
                x={50 + index * ((width - 100) / (data.length - 1))}
                y={height - 40 - ((entry[secondaryDataKey as keyof typeof entry] as number) / Math.max(...data.map(d => d[secondaryDataKey as keyof typeof d] as number)) * (height - 80)) - 10}
                textAnchor="middle"
                fill="#4b5563"
                fontSize={12}
                fontWeight="500"
              >
                {entry[secondaryDataKey as keyof typeof entry]}
              </text>
            ))
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
});

// ============================================================================
// MAIN PROFESSIONAL CHART COMPONENT
// ============================================================================

export function ProfessionalChart({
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
  secondaryDataKey
}: ProfessionalChartProps) {
  const chartProps = {
    data,
    width,
    height,
    className,
    dataKeys,
    colors,
    showTooltip,
    showLegend,
    tooltipFormatter,
    secondaryDataKey
  };

  const renderChart = () => {
    switch (type) {
      case "bar":
        return <ProfessionalBarChart {...chartProps} />;
      case "line":
        return <ProfessionalLineChart {...chartProps} />;
      case "area":
        return <ProfessionalAreaChart {...chartProps} />;
      case "pie":
        return <ProfessionalPieChart {...chartProps} type="pie" />;
      case "doughnut":
        return <ProfessionalPieChart {...chartProps} type="doughnut" />;
      case "radar":
        return <ProfessionalRadarChart {...chartProps} />;
      case "scatter":
        return <ProfessionalScatterChart {...chartProps} />;
      case "composed":
        return <ProfessionalComposedChart {...chartProps} />;
      default:
        return (
          <div className="w-full h-64 flex items-center justify-center text-muted-foreground">
            Unsupported chart type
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

export default ProfessionalChart;