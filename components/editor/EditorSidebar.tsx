"use client";

import { Eye, EyeOff, Plus, Layout, Award, Briefcase, GraduationCap, Wrench, UserCircle } from "lucide-react";

interface SidebarProps {
  sections: Array<{
    id: string;
    type: string;
    title: string;
    isVisible: boolean;
  }>;
  onToggleVisibility: (id: string) => void;
}

export function EditorSidebar({ sections, onToggleVisibility }: SidebarProps) {
  const getSectionIcon = (type: string) => {
    switch (type) {
      case "summary":
        return <Layout className="h-4 w-4" />;
      case "experience":
        return <Briefcase className="h-4 w-4" />;
      case "education":
        return <GraduationCap className="h-4 w-4" />;
      case "skills":
        return <Wrench className="h-4 w-4" />;
      case "contact":
        return <UserCircle className="h-4 w-4" />;
      case "awards":
        return <Award className="h-4 w-4" />;
      default:
        return <Layout className="h-4 w-4" />;
    }
  };

  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
        <h2 className="font-medium text-lg mb-4">Resume Sections</h2>
        
        <div className="space-y-2">
          {sections.map((section) => (
            <div 
              key={section.id}
              className={`flex items-center justify-between p-3 rounded-md ${
                section.isVisible 
                  ? 'bg-blue-50 border border-blue-100' 
                  : 'bg-gray-50 border border-gray-100'
              }`}
            >
              <div className="flex items-center">
                <span className={`mr-3 ${section.isVisible ? 'text-blue-500' : 'text-gray-400'}`}>
                  {getSectionIcon(section.type)}
                </span>
                <span className={section.isVisible ? 'text-gray-900' : 'text-gray-400'}>
                  {section.title}
                </span>
              </div>
              
              <button 
                onClick={() => onToggleVisibility(section.id)}
                className={`text-sm p-1 rounded-md ${
                  section.isVisible 
                    ? 'text-blue-600 hover:text-blue-800' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                title={section.isVisible ? "Hide section" : "Show section"}
              >
                {section.isVisible ? (
                  <Eye className="h-4 w-4" />
                ) : (
                  <EyeOff className="h-4 w-4" />
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-gray-200 pt-4">
          <h3 className="font-medium mb-3">Add Sections</h3>
          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center gap-1 p-2 border border-gray-200 rounded-md text-sm hover:bg-gray-50 text-gray-700">
              <Plus className="h-3 w-3" />
              Projects
            </button>
            <button className="flex items-center justify-center gap-1 p-2 border border-gray-200 rounded-md text-sm hover:bg-gray-50 text-gray-700">
              <Plus className="h-3 w-3" />
              Certifications
            </button>
            <button className="flex items-center justify-center gap-1 p-2 border border-gray-200 rounded-md text-sm hover:bg-gray-50 text-gray-700">
              <Plus className="h-3 w-3" />
              Languages
            </button>
            <button className="flex items-center justify-center gap-1 p-2 border border-gray-200 rounded-md text-sm hover:bg-gray-50 text-gray-700">
              <Plus className="h-3 w-3" />
              Interests
            </button>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-200 pt-4">
          <h3 className="font-medium mb-3">Settings</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Font Size</span>
              <select className="text-sm border border-gray-200 rounded-md p-1">
                <option>Small</option>
                <option selected>Medium</option>
                <option>Large</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Spacing</span>
              <select className="text-sm border border-gray-200 rounded-md p-1">
                <option>Compact</option>
                <option selected>Normal</option>
                <option>Spacious</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Style</span>
              <select className="text-sm border border-gray-200 rounded-md p-1">
                <option selected>Professional</option>
                <option>Creative</option>
                <option>Modern</option>
                <option>Classic</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-200 pt-4">
          <h3 className="font-medium mb-2">AI Assistant</h3>
          <button className="w-full flex items-center justify-center gap-2 p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-md text-white text-sm hover:from-blue-600 hover:to-purple-600">
            <span>Improve With AI</span>
          </button>
        </div>
      </div>
    </div>
  );
} 