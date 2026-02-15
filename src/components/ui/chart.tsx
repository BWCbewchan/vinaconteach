"use client";

import { cn } from "@/lib/utils";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ============================================================================
// TYPES
// ============================================================================

export interface ChartData {
  name: string;
  value: number;
  [key: string]: number | string;
}

export interface ChartProps {
  /** Chart data */
  data: ChartData[];
  /** Chart type */
  type: "bar" | "line" | "pie" | "area" | "scatter";
  /** Data key for x-axis */
  dataKey?: string;
  /** Data keys for y-axis values */
  dataKeys?: string[];
  /** Chart dimensions */
  width?: number;
  height?: number;
  /** Custom class */
  className?: string;
  /** Colors for chart segments */
  colors?: string[];
  /** Show grid */
  showGrid?: boolean;
  /** Show legend */
  showLegend?: boolean;
  /** Show tooltip */
  showTooltip?: boolean;
}

// Individual chart component props (without type)
interface BarChartCompProps extends Omit<ChartProps, 'type'> {}
interface LineChartCompProps extends Omit<ChartProps, 'type'> {}
interface PieChartCompProps extends Omit<ChartProps, 'type'> {}
interface AreaChartCompProps extends Omit<ChartProps, 'type'> {}
interface ScatterChartCompProps extends Omit<ChartProps, 'type'> {}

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

// ============================================================================
// CHART COMPONENTS
// ============================================================================

export function BarChartComp({
  data,
  dataKey = "name",
  dataKeys = ["value"],
  width,
  height,
  className,
  colors = DEFAULT_COLORS,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
}: BarChartCompProps) {
  return (
    <div 
        className={cn(className)}
        style={{ width: width ?? "100%", height: height ?? 320 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" />}
          <XAxis dataKey={dataKey} />
          <YAxis />
          {showTooltip && <Tooltip />}
          {showLegend && <Legend />}
          {dataKeys.map((key, index) => (
            <Bar key={key} dataKey={key} fill={colors[index % colors.length]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LineChartComp({
  data,
  dataKey = "name",
  dataKeys = ["value"],
  width,
  height,
  className,
  colors = DEFAULT_COLORS,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
}: LineChartCompProps) {
  return (
    <div 
        className={cn(className)}
        style={{ width: width ?? "100%", height: height ?? 320 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" />}
          <XAxis dataKey={dataKey} />
          <YAxis />
          {showTooltip && <Tooltip />}
          {showLegend && <Legend />}
          {dataKeys.map((key, index) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={colors[index % colors.length]}
              activeDot={{ r: 8 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PieChartComp({
  data,
  dataKey = "name",
  dataKeys = ["value"],
  width,
  height,
  className,
  colors = DEFAULT_COLORS,
  showLegend = true,
}: PieChartCompProps) {
  return (
    <div 
        className={cn(className)}
        style={{ width: width ?? "100%", height: height ?? 320 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={true}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey={dataKeys[0]}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          {showLegend && <Legend />}
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AreaChartComp({
  data,
  dataKey = "name",
  dataKeys = ["value"],
  width,
  height,
  className,
  colors = DEFAULT_COLORS,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
}: AreaChartCompProps) {
  return (
    <div 
        className={cn(className)}
        style={{ width: width ?? "100%", height: height ?? 320 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" />}
          <XAxis dataKey={dataKey} />
          <YAxis />
          {showTooltip && <Tooltip />}
          {showLegend && <Legend />}
          {dataKeys.map((key, index) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stackId="1"
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ScatterChartComp({
  data,
  dataKey = "name",
  dataKeys = ["value"],
  width,
  height,
  className,
  colors = DEFAULT_COLORS,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
}: ScatterChartCompProps) {
  return (
    <div 
        className={cn(className)}
        style={{ width: width ?? "100%", height: height ?? 320 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          {showGrid && <CartesianGrid />}
          <XAxis type="number" dataKey={dataKeys[0]} name="x" />
          <YAxis type="number" dataKey={dataKeys[1] || dataKeys[0]} name="y" />
          {showTooltip && <Tooltip cursor={{ strokeDasharray: "3 3" }} />}
          {showLegend && <Legend />}
          <Scatter name="Items" data={data} fill={colors[0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

// ============================================================================
// MAIN CHART COMPONENT
// ============================================================================

export function Chart({
  data,
  type,
  dataKey = "name",
  dataKeys = ["value"],
  width,
  height,
  className,
  colors = DEFAULT_COLORS,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
}: ChartProps) {
  switch (type) {
    case "bar":
      return (
        <BarChartComp
          data={data}
          dataKey={dataKey}
          dataKeys={dataKeys}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showGrid={showGrid}
          showLegend={showLegend}
          showTooltip={showTooltip}
        />
      );
    case "line":
      return (
        <LineChartComp
          data={data}
          dataKey={dataKey}
          dataKeys={dataKeys}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showGrid={showGrid}
          showLegend={showLegend}
          showTooltip={showTooltip}
        />
      );
    case "pie":
      return (
        <PieChartComp
          data={data}
          dataKey={dataKey}
          dataKeys={dataKeys}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showLegend={showLegend}
        />
      );
    case "area":
      return (
        <AreaChartComp
          data={data}
          dataKey={dataKey}
          dataKeys={dataKeys}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showGrid={showGrid}
          showLegend={showLegend}
          showTooltip={showTooltip}
        />
      );
    case "scatter":
      return (
        <ScatterChartComp
          data={data}
          dataKey={dataKey}
          dataKeys={dataKeys}
          width={width}
          height={height}
          className={className}
          colors={colors}
          showGrid={showGrid}
          showLegend={showLegend}
          showTooltip={showTooltip}
        />
      );
    default:
      return (
        <div className="w-full h-80 flex items-center justify-center text-muted-foreground">
          Unsupported chart type
        </div>
      );
  }
}

export default Chart;
