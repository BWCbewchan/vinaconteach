"use client";

import { cn } from "@/lib/utils";
import { Alert as UiAlert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, AlertTriangle, Info, X } from "lucide-react";
import { useState } from "react";

export interface AlertProps {
    /** Alert type */
    variant?: "success" | "warning" | "danger" | "info";
    /** Title text */
    title?: string;
    /** Can be closed */
    closable?: boolean;
    /** Custom className */
    className?: string;
    /** Content */
    children: React.ReactNode;
    /** Close callback */
    onClose?: () => void;
}

/**
 * Alert component wrapper around UI Alert
 * @deprecated Use @/components/ui/alert directly
 */
export const Alert: React.FC<AlertProps> = ({
    variant = "info",
    title,
    closable = false,
    className,
    children,
    onClose,
}) => {
    const [visible, setVisible] = useState(true);
    if (!visible) return null;

    let uiVariant: "default" | "destructive" | "success" | "warning" | "info" = "default";
    let Icon = Info;

    switch (variant) {
        case "success":
            uiVariant = "success";
            Icon = CheckCircle;
            break;
        case "warning":
            uiVariant = "warning";
            Icon = AlertTriangle;
            break;
        case "danger":
            uiVariant = "destructive";
            Icon = AlertCircle;
            break;
        case "info":
        default:
            uiVariant = "info";
            Icon = Info;
            break;
    }

    return (
        <UiAlert variant={uiVariant} className={cn("bg-white dark:bg-slate-950", className)}>
            <Icon className="h-4 w-4" />
            <div className="flex-1">
                {title && <AlertTitle className="font-semibold text-slate-900 dark:text-slate-100">{title}</AlertTitle>}
                <AlertDescription className="text-slate-600 dark:text-slate-400">{children}</AlertDescription>
            </div>
            {closable && (
                <button
                    onClick={() => {
                        setVisible(false);
                        onClose?.();
                    }}
                    className="absolute right-3 top-3 rounded-md p-1 opacity-50 transition-opacity hover:opacity-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                    aria-label="Close"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </UiAlert>
    );
};
