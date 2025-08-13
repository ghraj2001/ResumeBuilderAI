"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, X } from "lucide-react";

interface Skill {
  id: string;
  name: string;
  proficiency: number;
}

interface SkillItemProps {
  skill: Skill;
  isEditing: boolean;
  onUpdate: (updates: Partial<Skill>) => void;
  onRemove: () => void;
}

export function SkillItem({ skill, isEditing, onUpdate, onRemove }: SkillItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: skill.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleProficiencyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    onUpdate({ proficiency: value });
  };

  if (isEditing) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="p-2 border border-gray-200 rounded-md bg-white relative flex items-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Drag handle */}
        <div 
          {...attributes} 
          {...listeners}
          className="cursor-grab mr-2 text-gray-400 hover:text-gray-600"
        >
          <GripVertical className="h-4 w-4" />
        </div>
        
        <div className="flex-grow">
          <input
            type="text"
            value={skill.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className="w-full text-sm p-1 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
          />
          
          <div className="mt-2 flex items-center">
            <input
              type="range"
              min="1"
              max="5"
              value={skill.proficiency}
              onChange={handleProficiencyChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <span className="ml-2 text-xs text-gray-600">{skill.proficiency}/5</span>
          </div>
        </div>
        
        <button
          onClick={onRemove}
          className="ml-2 text-gray-400 hover:text-red-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return null; // When not editing, the skills are rendered by the parent component
} 