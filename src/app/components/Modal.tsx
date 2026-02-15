"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface ModalProps {
  /** Open state */
  isOpen: boolean;
  /** Close handler */
  onClose: () => void;
  /** Title */
  title?: string;
  /** Description */
  description?: string;
  /** Size */
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** Children */
  children: React.ReactNode;
  /** Footer */
  footer?: React.ReactNode;
  /** Custom className */
  className?: string;
  /** Close on overlay click (default: true) */
  closeOnOverlay?: boolean;
}

/**
 * Modal component wrapper around Dialog
 * @deprecated Use @/components/ui/dialog directly
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  size = "md",
  children,
  footer,
  className,
  closeOnOverlay = true,
}) => {
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[95vw] max-h-[95vh]",
  };

  return (
    <Dialog 
        open={isOpen} 
        onOpenChange={(open) => {
            if (!open) onClose();
        }}
    >
      <DialogContent
        className={cn(
            sizeClasses[size], 
            "gap-0 p-0 overflow-hidden bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 shadow-2xl rounded-xl",
            className
        )}
        // Prevent closing if closeOnOverlay is false
        onPointerDownOutside={(e) => {
            if (!closeOnOverlay) e.preventDefault();
        }}
      >
        {(title || description) && (
             <DialogHeader className="p-6 pb-2 border-b border-slate-50 dark:border-slate-900/50">
                {title && <DialogTitle className="text-xl font-bold text-slate-900 dark:text-slate-100">{title}</DialogTitle>}
                {description && <DialogDescription className="text-slate-500 dark:text-slate-400 mt-1">{description}</DialogDescription>}
             </DialogHeader>
        )}
        
        <div className={cn("p-6", (title || description) && "pt-6", footer && "pb-4")}>
            {children}
        </div>

        {footer && (
            <DialogFooter className="p-6 pt-4 border-t border-slate-50 dark:border-slate-900/50 bg-slate-50/50 dark:bg-slate-900/20">
                {footer}
            </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};
