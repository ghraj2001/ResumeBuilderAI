import React from "react";
import { Download, Check, StarIcon } from "lucide-react";
import { cn } from "../lib/utils";
import { JobrightButton } from "./ui/jobright-button";

interface ResumeTemplateCardProps {
  name: string;
  image: string;
  isPremium?: boolean;
  isPopular?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function ResumeTemplateCard({
  name,
  image,
  isPremium = false,
  isPopular = false,
  isSelected = false,
  onSelect,
  className,
}: ResumeTemplateCardProps) {
  return (
    <div 
      className={cn(
        "group relative overflow-hidden rounded-xl border transition-all duration-300",
        isSelected ? "ring-2 ring-[var(--tic-blue-600)]" : "hover:shadow-md",
        className
      )}
    >
      {/* Template Preview Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-white">
        <img 
          src={image}
          alt={`${name} resume template`}
          className="object-cover w-full h-full"
        />
        
        {/* Overlay with Actions */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-4">
          <JobrightButton 
            variant="primary" 
            size="sm"
            onClick={onSelect}
            className="w-full"
          >
            {isSelected ? (
              <>
                <Check className="h-4 w-4 mr-1" />
                Selected
              </>
            ) : (
              "Use Template"
            )}
          </JobrightButton>
          
          <JobrightButton
            variant="secondary"
            size="sm"
            className="w-full"
          >
            Preview
          </JobrightButton>
        </div>
      </div>
      
      {/* Template Info */}
      <div className="p-4 bg-background">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-sm">{name}</h3>
          
          <div className="flex items-center">
            {isPremium && (
              <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full font-medium">
                Premium
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* Popular Badge (Jobright-inspired) */}
      {isPopular && (
        <div className="absolute top-2 left-2 bg-[var(--tic-blue-600)] text-white text-xs px-2 py-1 rounded-full font-medium">
          Popular
        </div>
      )}
      
      {/* Selected Checkmark */}
      {isSelected && (
        <div className="absolute top-2 right-2 bg-[var(--tic-blue-600)] text-white h-6 w-6 rounded-full flex items-center justify-center">
          <Check className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}

export function ResumeTemplateGrid({ templates }: { templates: ResumeTemplateCardProps[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {templates.map((template, index) => (
        <ResumeTemplateCard
          key={index}
          {...template}
        />
      ))}
    </div>
  );
} 