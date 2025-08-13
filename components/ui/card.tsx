import React from "react";
import { cn } from "../../lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "gradient" | "highlight" | "outline";
  className?: string;
  children: React.ReactNode;
}

export function Card({
  variant = "default",
  className,
  children,
  ...props
}: CardProps) {
  // Base classes that are always applied
  const baseClasses = "rounded-xl transition-all duration-300";
  
  // Variant classes
  const variantClasses = {
    default: "bg-card border border-border shadow-sm hover:shadow-md",
    gradient: "tic-gradient-bg text-white shadow-md hover:shadow-lg p-[1px]",
    highlight: "bg-[var(--tic-blue-500)]/5 tic-border shadow-sm hover:shadow-md hover:bg-[var(--tic-blue-500)]/10",
    outline: "bg-transparent border-2 border-[var(--tic-blue-500)] hover:bg-[var(--tic-blue-500)]/5",
  };

  if (variant === "gradient") {
    return (
      <div 
        className={cn(
          baseClasses,
          variantClasses[variant],
          className
        )}
        {...props}
      >
        <div className="bg-card rounded-[calc(0.75rem-1px)] p-6 h-full">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        baseClasses,
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

export function CardHeader({
  className,
  children,
  ...props
}: CardHeaderProps) {
  return (
    <div
      className={cn("px-6 pt-6 pb-2", className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  className?: string;
  children: React.ReactNode;
  gradient?: boolean;
}

export function CardTitle({
  className,
  gradient = false,
  children,
  ...props
}: CardTitleProps) {
  return (
    <h3
      className={cn(
        "text-xl font-bold tracking-tight",
        gradient && "tic-gradient-text",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  className?: string;
  children: React.ReactNode;
}

export function CardDescription({
  className,
  children,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </p>
  );
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

export function CardContent({
  className,
  children,
  ...props
}: CardContentProps) {
  return (
    <div
      className={cn("px-6 py-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

export function CardFooter({
  className,
  children,
  ...props
}: CardFooterProps) {
  return (
    <div
      className={cn("px-6 py-4 border-t border-border", className)}
      {...props}
    >
      {children}
    </div>
  );
} 