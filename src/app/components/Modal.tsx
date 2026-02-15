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
            "gap-0 p-0 overflow-hidden", // Reset padding to handle header/footer layout manually if needed, or use standard
            className
        )}
        // Prevent closing if closeOnOverlay is false
        onPointerDownOutside={(e) => {
            if (!closeOnOverlay) e.preventDefault();
        }}
        onEscapeKeyDown={(e) => {
             // Optional: if we want to prevent escape closing too? usually not requested.
        }}
      >
        {(title || description) && (
             <DialogHeader className="p-6 pb-2">
                {title && <DialogTitle>{title}</DialogTitle>}
                {description && <DialogDescription>{description}</DialogDescription>}
             </DialogHeader>
        )}
        
        <div className={cn("p-6", (title || description) && "pt-2", footer && "pb-2")}>
            {children}
        </div>

        {footer && (
            <DialogFooter className="p-6 pt-2">
                {footer}
            </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};
