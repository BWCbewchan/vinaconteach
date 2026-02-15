"use client";

import { cn } from "@/lib/utils";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { useEffect, useState } from "react";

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
 * Toast notification component
 * Following tieuchuan.txt Toast Config specs
 */
export const Toast: React.FC<ToastProps> = ({
  variant = "info",
  title,
  message,
  duration = 4000,
  isVisible,
  onClose,
}) => {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        setLeaving(true);
        setTimeout(onClose, 300);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible && !leaving) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-status-success" />,
    error: <AlertCircle className="w-5 h-5 text-status-danger" />,
    warning: <AlertTriangle className="w-5 h-5 text-status-warning" />,
    info: <Info className="w-5 h-5 text-accent" />,
  };

  const borderColors = {
    success: "border-l-status-success",
    error: "border-l-status-danger",
    warning: "border-l-status-warning",
    info: "border-l-accent",
  };

  return (
    <div
      className={cn(
        "fixed top-6 right-6 z-[100]",
        "w-[340px] bg-white rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
        "border-l-4",
        "",
        borderColors[variant],
        leaving ? "animate-slide-out-right" : "animate-slide-in-right"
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
          onClick={() => {
            setLeaving(true);
            setTimeout(onClose, 300);
          }}
          className="flex-shrink-0 p-1 rounded hover:bg-slate-100 transition-colors"
          aria-label="Đóng"
        >
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>
    </div>
  );
};
