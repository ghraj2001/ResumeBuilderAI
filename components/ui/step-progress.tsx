"use client";

import { FC } from "react";
import { cn } from "../../lib/utils";

interface StepProgressProps {
  steps: string[];
  currentStep: number;
  onChange?: (step: number) => void;
  className?: string;
}

export const StepProgress: FC<StepProgressProps> = ({
  steps,
  currentStep,
  onChange,
  className,
}) => {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between relative">
        {/* Progress bar background */}
        <div className="absolute h-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full" />
        
        {/* Active progress bar */}
        <div 
          className="absolute h-1 bg-blue-600 dark:bg-blue-400 rounded-full transition-all duration-300 ease-in-out" 
          style={{
            width: `${Math.max(0, (currentStep - 1) / (steps.length - 1) * 100)}%`,
          }}
        />
        
        {/* Step circles */}
        {steps.map((step, index) => (
          <div 
            key={index}
            className="relative z-10 flex flex-col items-center"
          >
            <button
              onClick={() => onChange?.(index + 1)}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                index + 1 < currentStep 
                  ? "bg-blue-600 dark:bg-blue-400 text-white" 
                  : index + 1 === currentStep
                  ? "bg-blue-600 dark:bg-blue-400 text-white ring-4 ring-blue-100 dark:ring-blue-900" 
                  : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
              )}
              disabled={!onChange}
            >
              {index + 1}
            </button>
            
            <span className={cn(
              "text-xs mt-2 text-center",
              index + 1 <= currentStep 
                ? "text-blue-600 dark:text-blue-400 font-medium" 
                : "text-gray-500 dark:text-gray-400"
            )}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepProgress; 