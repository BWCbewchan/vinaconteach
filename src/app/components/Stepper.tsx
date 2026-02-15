"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface StepItem {
    /** Step label */
    label: string;
    /** Step description */
    description?: string;
    /** Step icon override */
    icon?: React.ReactNode;
}

export interface StepperProps {
    /** Array of step items */
    steps: StepItem[];
    /** Current active step (0-indexed) */
    currentStep: number;
    /** Orientation */
    orientation?: "horizontal" | "vertical";
    /** Click handler for step navigation */
    onStepClick?: (step: number) => void;
    /** Custom class */
    className?: string;
}

/**
 * Stepper component for multi-step processes
 */
export function Stepper({
    steps,
    currentStep,
    orientation = "horizontal",
    onStepClick,
    className,
}: StepperProps) {
    const isHorizontal = orientation === "horizontal";

    if (isHorizontal) {
        return (
            <div className={cn("w-full", className)}>
                <div className="flex">
                    {steps.map((step, index) => {
                        const isCompleted = index < currentStep;
                        const isActive = index === currentStep;
                        const isLast = index === steps.length - 1;

                        return (
                            <div
                                key={index}
                                className={cn(
                                    "flex flex-col",
                                    isLast ? "items-center" : "flex-1"
                                )}
                            >
                                {/* Circle + Connector Row */}
                                <div className="flex items-center w-full">
                                    <button
                                        type="button"
                                        onClick={() => onStepClick?.(index)}
                                        disabled={!onStepClick}
                                        className={cn(
                                            "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300",
                                            isCompleted &&
                                            "bg-[#1152D4] text-white shadow-md shadow-[#1152D4]/30",
                                            isActive &&
                                            "bg-[#1152D4] text-white ring-4 ring-[#1152D4]/20 shadow-md",
                                            !isCompleted &&
                                            !isActive &&
                                            "bg-slate-100 text-slate-400 border-2 border-slate-200",
                                            onStepClick &&
                                            "cursor-pointer hover:scale-110"
                                        )}
                                    >
                                        {isCompleted ? (
                                            <Check className="w-5 h-5" />
                                        ) : step.icon ? (
                                            step.icon
                                        ) : (
                                            index + 1
                                        )}
                                    </button>

                                    {/* Connector line */}
                                    {!isLast && (
                                        <div
                                            className={cn(
                                                "flex-1 h-0.5 mx-2 rounded-full transition-all duration-500",
                                                isCompleted ? "bg-[#1152D4]" : "bg-slate-200"
                                            )}
                                        />
                                    )}
                                </div>

                                {/* Label - aligned left under circle */}
                                <div className={cn("mt-3", isLast ? "text-center w-10" : "text-left pr-4")}>
                                    <p
                                        className={cn(
                                            "text-sm font-semibold transition-colors",
                                            isActive
                                                ? "text-[#1152D4]"
                                                : isCompleted
                                                    ? "text-slate-900"
                                                    : "text-slate-400"
                                        )}
                                    >
                                        {step.label}
                                    </p>
                                    {step.description && (
                                        <p
                                            className={cn(
                                                "text-xs mt-0.5",
                                                isActive ? "text-slate-600" : "text-slate-400"
                                            )}
                                        >
                                            {step.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }

    // Vertical orientation
    return (
        <div className={cn("w-full flex flex-col", className)}>
            {steps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isActive = index === currentStep;
                const isLast = index === steps.length - 1;

                return (
                    <div key={index} className="flex">
                        <div className="flex flex-col items-center">
                            {/* Circle */}
                            <button
                                type="button"
                                onClick={() => onStepClick?.(index)}
                                disabled={!onStepClick}
                                className={cn(
                                    "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300",
                                    isCompleted &&
                                    "bg-[#1152D4] text-white shadow-md shadow-[#1152D4]/30",
                                    isActive &&
                                    "bg-[#1152D4] text-white ring-4 ring-[#1152D4]/20 shadow-md",
                                    !isCompleted &&
                                    !isActive &&
                                    "bg-slate-100 text-slate-400 border-2 border-slate-200",
                                    onStepClick &&
                                    "cursor-pointer hover:scale-110"
                                )}
                            >
                                {isCompleted ? (
                                    <Check className="w-5 h-5" />
                                ) : step.icon ? (
                                    step.icon
                                ) : (
                                    index + 1
                                )}
                            </button>

                            {/* Connector line */}
                            {!isLast && (
                                <div
                                    className={cn(
                                        "w-0.5 min-h-[32px] my-2 rounded-full transition-all duration-500",
                                        isCompleted ? "bg-[#1152D4]" : "bg-slate-200"
                                    )}
                                />
                            )}
                        </div>

                        {/* Label */}
                        <div className="ml-4 pb-8">
                            <p
                                className={cn(
                                    "text-sm font-semibold transition-colors",
                                    isActive
                                        ? "text-[#1152D4]"
                                        : isCompleted
                                            ? "text-slate-900"
                                            : "text-slate-400"
                                )}
                            >
                                {step.label}
                            </p>
                            {step.description && (
                                <p
                                    className={cn(
                                        "text-xs mt-0.5",
                                        isActive ? "text-slate-600" : "text-slate-400"
                                    )}
                                >
                                    {step.description}
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
