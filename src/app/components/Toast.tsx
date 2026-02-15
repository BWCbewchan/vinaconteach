"use client";

import { cn } from "@/lib/utils";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { useEffect, useState } from "react";
import * as React from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * @deprecated Use AnimatedToast from @/components/ui/animated-toast instead
 */
export interface ToastProps {
  /** Toast type */
  variant?: "success" | "error" | "warning" | "info";
  /** Title */
  title: string;
  /** Message */
  message?: string;
  /** Duration in ms (0 = persistent) */
  duration?: number;
  /** Visible */
  isVisible: boolean;
  /** Close handler */
  onClose: () => void;
}

/**
 * @deprecated Use AnimatedToast from @/components/ui/animated-toast instead
 * Toast notification component wrapper for backward compatibility
 */
export const Toast: React.FC<ToastProps> = ({
  variant = "info",
  title,
  message,
  duration = 4000,
  isVisible,
  onClose,
}) => {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  const borderColors = {
    success: "border-l-emerald-500",
    error: "border-l-red-500",
    warning: "border-l-amber-500",
    info: "border-l-blue-500",
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          className={cn(
            "fixed top-6 right-6 z-[100]",
            "w-[340px] bg-white rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
            "border-l-4",
            borderColors[variant]
          )}
          role="alert"
          aria-live="assertive"
        >
          <div className="flex gap-3 p-4">
            <div className="flex-shrink-0 mt-0.5">{icons[variant]}</div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-slate-900">
                {title}
              </p>
              {message && (
                <p className="text-xs text-slate-500 mt-1">
                  {message}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-1 rounded hover:bg-slate-100 transition-colors"
              aria-label="Đóng"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
