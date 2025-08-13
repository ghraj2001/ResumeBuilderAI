import React from "react";
import { cn } from "../../lib/utils";

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "subtle";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function GradientButton({
  variant = "default",
  size = "md",
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: GradientButtonProps) {
  // Base classes that are always applied
  const baseClasses = "flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring/50";
  
  // Size classes
  const sizeClasses = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2 gap-2",
    lg: "text-base px-5 py-2.5 gap-2.5",
  };
  
  // Variant classes
  const variantClasses = {
    default: "tic-gradient-bg tic-gradient-hover text-white shadow-md hover:shadow-lg",
    outline: "bg-transparent border-2 border-[var(--tic-blue-500)] text-[var(--tic-blue-600)] hover:bg-[var(--tic-blue-500)]/10",
    ghost: "bg-transparent hover:tic-gradient-bg hover:text-white text-[var(--tic-blue-600)]",
    subtle: "bg-[var(--tic-blue-500)]/10 text-[var(--tic-blue-600)] hover:bg-[var(--tic-blue-500)]/20",
  };
  
  // Loading state
  const LoadingSpinner = () => (
    <svg 
      className="animate-spin -ml-1 mr-2 h-4 w-4" 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle 
        className="opacity-25" 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="4"
      ></circle>
      <path 
        className="opacity-75" 
        fill="currentColor" 
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );

  return (
    <button
      className={cn(
        baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        isLoading && "opacity-80 cursor-not-allowed",
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <LoadingSpinner />
          {loadingText || children}
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="inline-flex">{rightIcon}</span>}
        </>
      )}
    </button>
  );
} 