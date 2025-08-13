"use client";

import { FC } from "react";
import { cn } from "../../lib/utils";

interface CircleStepProgressProps {
  steps: number;
  currentStep: number;
  size?: number;
  strokeWidth?: number;
  onChange?: (step: number) => void;
  className?: string;
  showStepNumbers?: boolean;
}

export const CircleStepProgress: FC<CircleStepProgressProps> = ({
  steps,
  currentStep,
  size = 200,
  strokeWidth = 8,
  onChange,
  className,
  showStepNumbers = true,
}) => {
  // Calculate circle properties
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progressPercentage = ((currentStep - 1) / (steps - 1)) * 100;
  const dashoffset = circumference - (progressPercentage / 100) * circumference;
  
  // Generate points around the circle for steps
  const generatePointsOnCircle = (numPoints: number, radius: number) => {
    const points = [];
    const center = size / 2;
    
    for (let i = 0; i < numPoints; i++) {
      // Start from the top (270 degrees) and go clockwise
      const angle = ((i / numPoints) * 2 * Math.PI) - (Math.PI / 2);
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      points.push({ x, y });
    }
    
    return points;
  };
  
  const stepPoints = generatePointsOnCircle(steps, radius);
  
  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      {/* Background circle */}
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200 dark:text-gray-700"
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          strokeLinecap="round"
          className="text-blue-600 dark:text-blue-400 transition-all duration-500 ease-in-out"
        />
      </svg>
      
      {/* Step indicators */}
      {stepPoints.map((point, index) => (
        <div
          key={index}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ 
            left: point.x, 
            top: point.y,
            zIndex: 10
          }}
        >
          <button
            onClick={() => onChange?.(index + 1)}
            disabled={!onChange}
            className={cn(
              "flex items-center justify-center rounded-full transition-all duration-300",
              index + 1 < currentStep 
                ? "bg-blue-600 dark:bg-blue-400 text-white" 
                : index + 1 === currentStep
                ? "bg-blue-600 dark:bg-blue-400 text-white ring-4 ring-blue-100 dark:ring-blue-900" 
                : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400",
              showStepNumbers ? "w-8 h-8 text-sm" : "w-4 h-4"
            )}
          >
            {showStepNumbers && (index + 1)}
          </button>
        </div>
      ))}
      
      {/* Current step display in center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
          {currentStep}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          of {steps}
        </span>
      </div>
    </div>
  );
};

export default CircleStepProgress; 