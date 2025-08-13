'use client';

import { Fragment } from "react";
import { Check } from "lucide-react";
import { cn } from "../lib/utils";

interface StepProgressProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export function StepProgress({ steps, currentStep, className }: StepProgressProps) {
  return (
    <nav aria-label="Progress">
      <ol role="list" className={cn("flex items-center", className)}>
        {steps.map((step, stepIdx) => (
          <li key={step} className={stepIdx !== steps.length - 1 ? 'flex-1' : ''}>
            {stepIdx < currentStep ? (
              // Completed step
              <div className="group flex items-center">
                <span className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full bg-[var(--tic-blue-600)] group-hover:bg-[var(--tic-blue-700)]">
                  <Check className="h-4 w-4 text-white" aria-hidden="true" />
                </span>
                <span className="ml-3 text-sm font-medium text-[var(--tic-blue-600)]">
                  {step}
                </span>

                {stepIdx !== steps.length - 1 && (
                  <div className="ml-4 flex-1 h-0.5 bg-[var(--tic-blue-600)]" aria-hidden="true" />
                )}
              </div>
            ) : stepIdx === currentStep ? (
              // Current step
              <div className="flex items-center" aria-current="step">
                <span className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full border-2 border-[var(--tic-blue-600)] text-[var(--tic-blue-600)]">
                  <span>{stepIdx + 1}</span>
                </span>
                <span className="ml-3 text-sm font-medium text-[var(--tic-blue-600)]">{step}</span>

                {stepIdx !== steps.length - 1 && (
                  <div className="ml-4 flex-1 h-0.5 bg-gray-200" aria-hidden="true" />
                )}
              </div>
            ) : (
              // Upcoming step
              <div className="group flex items-center">
                <span className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-500">
                  <span>{stepIdx + 1}</span>
                </span>
                <span className="ml-3 text-sm font-medium text-gray-500">{step}</span>

                {stepIdx !== steps.length - 1 && (
                  <div className="ml-4 flex-1 h-0.5 bg-gray-200" aria-hidden="true" />
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface CircleStepProgressProps {
  totalSteps: number;
  currentStep: number;
  className?: string;
}

export function CircleStepProgress({ totalSteps, currentStep, className }: CircleStepProgressProps) {
  const percentage = Math.round((currentStep / (totalSteps - 1)) * 100);
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg className="w-20 h-20 transform -rotate-90">
        {/* Gray background circle */}
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="5"
          fill="transparent"
          className="text-gray-200"
        />
        
        {/* Colored progress circle */}
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="5"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-[var(--tic-blue-600)]"
          strokeLinecap="round"
        />
      </svg>
      
      {/* Progress text in center */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-lg font-bold">{currentStep + 1}/{totalSteps}</span>
        <span className="text-xs text-gray-500">Step</span>
      </div>
    </div>
  );
} 