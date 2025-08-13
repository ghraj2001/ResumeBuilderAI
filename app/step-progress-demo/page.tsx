"use client";

import { useState } from "react";
import StepProgress from "@/components/ui/step-progress";
import CircleStepProgress from "@/components/ui/circle-step-progress";

export default function StepProgressDemo() {
  const steps = ["Personal Info", "Education", "Experience", "Skills", "Summary"];
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Step Progress Components Demo</h1>
      
      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Linear Step Progress</h2>
        <StepProgress
          steps={steps}
          currentStep={currentStep}
          onChange={setCurrentStep}
          className="mb-8"
        />
      </div>
      
      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Circle Step Progress</h2>
        <div className="flex flex-col items-center gap-8">
          <div className="flex gap-8 flex-wrap justify-center">
            <div className="flex flex-col items-center">
              <p className="mb-2">Small</p>
              <CircleStepProgress
                steps={steps.length}
                currentStep={currentStep}
                size="sm"
              />
            </div>
            <div className="flex flex-col items-center">
              <p className="mb-2">Medium (default)</p>
              <CircleStepProgress
                steps={steps.length}
                currentStep={currentStep}
              />
            </div>
            <div className="flex flex-col items-center">
              <p className="mb-2">Large</p>
              <CircleStepProgress
                steps={steps.length}
                currentStep={currentStep}
                size="lg"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={handlePrev}
          disabled={currentStep === 0}
          className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentStep === steps.length - 1}
          className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
} 