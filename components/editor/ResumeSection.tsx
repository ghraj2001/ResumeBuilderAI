"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { 
  GripVertical, 
  Pencil, 
  CheckCircle,
  Eye,
  EyeOff
} from "lucide-react";
import { SectionSummary } from "./sections/SectionSummary";
import SectionExperience from "./sections/SectionExperience";
import { SectionEducation } from "./sections/SectionEducation";
import { SectionSkills } from "./sections/SectionSkills";
import { SectionContact } from "./sections/SectionContact";
interface ResumeSectionProps {
  id: string;
  type: string;
  title: string;
  content: any;
  onUpdate: (content: any) => void;
}

export function ResumeSection({ id, type, title, content, onUpdate }: ResumeSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPreviewHidden, setIsPreviewHidden] = useState(false);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const renderSectionContent = () => {
    if (isPreviewHidden) {
      return (
        <div className="py-8 flex flex-col items-center justify-center bg-gray-50 rounded-md border border-dashed border-gray-200">
          <p className="text-gray-400 text-sm">Content hidden</p>
          <button 
            onClick={() => setIsPreviewHidden(false)}
            className="mt-2 text-xs text-blue-600 hover:text-blue-800 transition-colors"
          >
            Show content
          </button>
        </div>
      );
    }
    
    switch (type) {
      case "summary":
        return <SectionSummary content={content} onUpdate={onUpdate} isEditing={isEditing} />;
      case "experience":
        return <SectionExperience experiences={content} onUpdate={onUpdate} isEditing={isEditing} />;
      case "education":
        return <SectionEducation content={content} onUpdate={onUpdate} isEditing={isEditing} />;
      case "skills":
        return <SectionSkills content={content} onUpdate={onUpdate} isEditing={isEditing} />;
      case "contact":
        return <SectionContact content={content} onUpdate={onUpdate} isEditing={isEditing} />;
      default:
        return <div>Unknown section type</div>;
    }
  };

  const getSectionIcon = () => {
    switch (type) {
      case "summary": return "📝";
      case "experience": return "💼";
      case "education": return "🎓";
      case "skills": return "🛠️";
      case "contact": return "📇";
      default: return "📄";
    }
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`mb-8 relative group ${isEditing ? 'ring-2 ring-blue-500 rounded-md' : ''} 
        transition-all duration-300 hover:shadow-md`}
    >
      {/* Section Controls - Only visible on hover or when editing */}
      <div 
        className={`absolute right-0 top-0 flex items-center space-x-1 -mt-3 mr-1 bg-white rounded-md shadow-sm border border-gray-200 z-10
          ${(isHovered || isEditing) ? 'opacity-100' : 'opacity-0'} 
          transition-opacity duration-200`}
      >
        <button 
          className="p-1.5 text-gray-500 hover:text-blue-600 transition-colors"
          onClick={() => setIsPreviewHidden(!isPreviewHidden)}
          title={isPreviewHidden ? "Show section" : "Hide section preview"}
        >
          {isPreviewHidden ? (
            <Eye className="h-3.5 w-3.5" />
          ) : (
            <EyeOff className="h-3.5 w-3.5" />
          )}
        </button>
        <div className="h-4 w-px bg-gray-200"></div>
        <button 
          className="p-1.5 text-gray-500 hover:text-blue-600 transition-colors"
          onClick={() => setIsEditing(!isEditing)}
          title={isEditing ? "Save changes" : "Edit section"}
        >
          {isEditing ? (
            <CheckCircle className="h-3.5 w-3.5 text-green-500" />
          ) : (
            <Pencil className="h-3.5 w-3.5" />
          )}
        </button>
        <div className="h-4 w-px bg-gray-200"></div>
        <button 
          {...attributes} 
          {...listeners}
          className="cursor-grab p-1.5 text-gray-500 hover:text-blue-600 transition-colors"
          title="Drag to reorder"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Section Title */}
      <div className="mb-4 font-bold text-lg text-gray-800 uppercase border-b pb-2 flex items-center gap-2">
        <span className="select-none">{getSectionIcon()}</span>
        <span>{title}</span>
      </div>

      {/* Section Content */}
      <div className={`prose max-w-none transition-opacity duration-300 ${isPreviewHidden ? 'opacity-0' : 'opacity-100'}`}>
        {renderSectionContent()}
      </div>
    </div>
  );
} 