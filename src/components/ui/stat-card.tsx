"use client"

import * as React from "react"
import { ArrowUp, ArrowDown, Minus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Label text */
  label: string
  /** Value to display */
  value: string | number
  /** Optional icon */
  icon?: React.ReactNode
  /** Trend text */
  trend?: string
  /** Trend direction */
  trendDirection?: "up" | "down" | "neutral"
}

export function StatCard({
  label,
  value,
  icon,
  trend,
  trendDirection = "neutral",
  className,
  ...props
}: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)} {...props}>
      <CardContent className="p-6 flex items-start gap-4">
        {icon && (
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-muted-foreground mb-1 font-medium">
            {label}
          </p>
          <p className="text-2xl font-bold text-foreground tracking-tight">
            {value}
          </p>
          {trend && (
            <div
              className={cn(
                "flex items-center text-xs font-medium mt-1",
                trendDirection === "up" && "text-emerald-600",
                trendDirection === "down" && "text-rose-600",
                trendDirection === "neutral" && "text-muted-foreground"
              )}
            >
              {trendDirection === "up" && <ArrowUp className="mr-1 h-3 w-3" />}
              {trendDirection === "down" && <ArrowDown className="mr-1 h-3 w-3" />}
              {trendDirection === "neutral" && <Minus className="mr-1 h-3 w-3" />}
              {trend}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
