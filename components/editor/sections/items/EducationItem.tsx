"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash, Calendar, MapPin } from "lucide-react";

interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  location: string;
  gpa?: string;
  visible: boolean;
}

interface EducationItemProps {
  education: Education;
  isEditing: boolean;
  onUpdate: (updates: Partial<Education>) => void;
  onRemove: () => void;
}

export function EducationItem({ education, isEditing, onUpdate, onRemove }: EducationItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: education.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1 : 0,
  };

  // Format dates for display
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    
    const date = new Date(dateString + "-01"); // Add day for valid date
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  };

  const displayDate = `${formatDate(education.startDate)} - ${formatDate(education.endDate) || 'Present'}`;

  if (isEditing) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="p-3 border border-gray-200 rounded-md bg-white relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Drag handle */}
        <div className="absolute -left-3 top-1/2 transform -translate-y-1/2 cursor-grab">
          <div {...attributes} {...listeners}>
            <GripVertical className="h-5 w-5 text-gray-400" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Institution
            </label>
            <input
              type="text"
              value={education.institution}
              onChange={(e) => onUpdate({ institution: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Degree / Field of Study
            </label>
            <input
              type="text"
              value={education.degree}
              onChange={(e) => onUpdate({ degree: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="month"
              value={education.startDate}
              onChange={(e) => onUpdate({ startDate: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="month"
              value={education.endDate}
              onChange={(e) => onUpdate({ endDate: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              value={education.location}
              onChange={(e) => onUpdate({ location: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="City, Country"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              GPA / Score
            </label>
            <input
              type="text"
              value={education.gpa || ""}
              onChange={(e) => onUpdate({ gpa: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Optional"
            />
          </div>
        </div>
        
        <div className="flex justify-end">
          <button
            onClick={onRemove}
            className="text-red-600 hover:text-red-800 flex items-center text-sm"
          >
            <Trash className="h-4 w-4 mr-1" />
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="mb-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mb-1">
        <span className="font-bold">{education.degree}</span>
        {education.institution && (
          <span> - <span className="font-semibold">{education.institution}</span></span>
        )}
      </div>
      
      <div className="flex items-center text-sm text-gray-600 mb-2">
        {displayDate && (
          <span className="flex items-center mr-3">
            <Calendar className="h-3 w-3 mr-1" />
            {displayDate}
          </span>
        )}
        {education.location && (
          <span className="flex items-center">
            <MapPin className="h-3 w-3 mr-1" />
            {education.location}
          </span>
        )}
      </div>
      
      {education.gpa && (
        <p className="text-gray-700 text-sm">GPA: {education.gpa}</p>
      )}
    </div>
  );
} 