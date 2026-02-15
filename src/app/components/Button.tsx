"use client";

import { forwardRef } from "react";
import { Button as UiButton, ButtonProps as UiButtonProps } from "@/components/ui/button";

export interface ButtonProps extends Omit<UiButtonProps, "variant" | "size"> {
  /** Kiểu hiển thị của button */
  variant?: "default" | "primary" | "outline" | "ghost" | "danger" | "success";
  /** Kích thước button */
  size?: "sm" | "md" | "lg" | "icon";
}

/**
 * Button component wrapper around UI Button for backward compatibility
 * @deprecated Use @/components/ui/button directly
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "md", ...props }, ref) => {
    // Map variants
    let uiVariant: UiButtonProps["variant"] = "default";
    switch (variant) {
      case "default":
        uiVariant = "secondary"; // Map old default (slate-100) to secondary
        break;
      case "primary":
        uiVariant = "default"; // Map old primary to new default (primary color)
        break;
      case "outline":
        uiVariant = "outline";
        break;
      case "ghost":
        uiVariant = "ghost";
        break;
      case "danger":
        uiVariant = "destructive";
        break;
      case "success":
        uiVariant = "success";
        break;
      default:
        uiVariant = "default";
    }

    // Map sizes
    let uiSize: UiButtonProps["size"] = "default";
    switch (size) {
      case "sm":
        uiSize = "sm";
        break;
      case "md":
        uiSize = "default";
        break;
      case "lg":
        uiSize = "lg";
        break;
      case "icon":
        uiSize = "icon";
        break;
      default:
        uiSize = "default";
    }

    return (
      <UiButton
        ref={ref}
        variant={uiVariant}
        size={uiSize}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
