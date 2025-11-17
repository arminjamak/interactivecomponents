import React, { useEffect, useState } from "react";
import {
  CheckCircleIcon,
  XCircleIcon,
  InfoIcon,
  AlertCircleIcon,
  XIcon,
} from "lucide-react";

/**
 * ToastNotification Component
 *
 * A toast notification component for displaying temporary messages.
 * Supports different variants (success, error, info, warning) and auto-dismiss.
 *
 * @component
 * @example
 * ```tsx
 * <ToastNotification
 *   message="Feedback submitted"
 *   variant="success"
 *   onClose={() => console.log('Toast closed')}
 * />
 * ```
 */

export type ToastVariant = "success" | "error" | "info" | "warning";

export interface ToastNotificationProps {
  /** The message to display */
  message: string;
  /** Visual variant of the toast */
  variant?: ToastVariant;
  /** Duration in milliseconds before auto-dismiss (0 = no auto-dismiss) */
  duration?: number;
  /** Callback when toast is closed */
  onClose?: () => void;
  /** Whether to show a close button */
  showCloseButton?: boolean;
  /** Whether to show an icon */
  showIcon?: boolean;
  /** Optional CSS classes */
  className?: string;
}

export function ToastNotification({
  message,
  variant = "info",
  duration = 3000,
  onClose,
  showCloseButton = false,
  showIcon = false,
  className = "",
}: ToastNotificationProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  if (!isVisible) return null;

  const variantStyles = {
    success: "bg-green-600 text-white",
    error: "bg-red-600 text-white",
    info: "bg-[#4a525d] text-white",
    warning: "bg-amber-600 text-white",
  };

  const icons = {
    success: CheckCircleIcon,
    error: XCircleIcon,
    info: InfoIcon,
    warning: AlertCircleIcon,
  };

  const Icon = icons[variant];

  return (
    <div
      className={`flex items-center gap-2 px-2 py-1 rounded-lg ${variantStyles[variant]} ${className}`}
      role="alert"
    >
      {showIcon && <Icon className="w-5 h-5 flex-shrink-0" />}

      <span className="text-base font-normal flex-1">{message}</span>

      {showCloseButton && (
        <button
          onClick={handleClose}
          className="w-5 h-5 flex items-center justify-center hover:opacity-80 transition-opacity"
          aria-label="Close"
        >
          <XIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

/**
 * useToast Hook
 *
 * A custom hook for managing toast notifications.
 *
 * @example
 * ```tsx
 * const { showToast, toast } = useToast()
 *
 * <button onClick={() => showToast('Success!', 'success')}>
 *   Show Toast
 * </button>
 *
 * {toast && (
 *   <ToastNotification
 *     message={toast.message}
 *     variant={toast.variant}
 *     onClose={hideToast}
 *   />
 * )}
 * ```
 */

export interface Toast {
  message: string;
  variant: ToastVariant;
}

export function useToast() {
  const [toast, setToast] = useState<Toast | null>(null);

  const showToast = (message: string, variant: ToastVariant = "info") => {
    setToast({ message, variant });
  };

  const hideToast = () => {
    setToast(null);
  };

  return {
    toast,
    showToast,
    hideToast,
  };
}

/**
 * ToastContainer Component
 *
 * A container for positioning toast notifications.
 * Supports different positions on the screen.
 */

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToastContainerProps {
  /** Position of the toast container */
  position?: ToastPosition;
  /** Children (toast notifications) */
  children: React.ReactNode;
  /** Optional CSS classes */
  className?: string;
}

export function ToastContainer({
  position = "bottom-center",
  children,
  className = "",
}: ToastContainerProps) {
  const positionStyles = {
    "top-left": "top-4 left-4",
    "top-center": "top-4 left-1/2 -translate-x-1/2",
    "top-right": "top-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
    "bottom-right": "bottom-4 right-4",
  };

  return (
    <div
      className={`fixed ${positionStyles[position]} z-50 ${className}`}
      aria-live="polite"
    >
      {children}
    </div>
  );
}
