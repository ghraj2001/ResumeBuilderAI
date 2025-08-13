"use client";

import { useState, useEffect } from "react";

interface SectionSummaryProps {
  content: any; // Changed from string to any to handle possible object
  onUpdate: (content: string) => void;
  isEditing: boolean;
}

export function SectionSummary({ content, onUpdate, isEditing }: SectionSummaryProps) {
  // Extract content string if an object is passed
  const contentString = typeof content === 'object' && content !== null && 'content' in content
    ? content.content
    : (typeof content === 'string' ? content : '');
  
  const [editableContent, setEditableContent] = useState(contentString);
  
  // Update the editable content when the prop changes
  useEffect(() => {
    const newContentString = typeof content === 'object' && content !== null && 'content' in content
      ? content.content
      : (typeof content === 'string' ? content : '');
    setEditableContent(newContentString);
  }, [content]);
  
  // When the user finishes editing, update the parent component
  const handleBlur = () => {
    if (editableContent !== contentString) {
      onUpdate(editableContent);
    }
  };
  
  // Calculate character count and feedback
  const getCharacterFeedback = () => {
    const charCount = editableContent.length;
    
    if (charCount === 0) return { message: "Add a professional summary", color: "text-gray-500" };
    if (charCount < 50) return { message: "Too short - add more details", color: "text-amber-500" };
    if (charCount > 200) return { message: "Consider shortening your summary", color: "text-amber-500" };
    return { message: "Good length", color: "text-green-600" };
  };
  
  const feedback = getCharacterFeedback();

  if (isEditing) {
    return (
      <div className="mt-2">
        <div className="relative">
          <textarea
            value={editableContent}
            onChange={(e) => setEditableContent(e.target.value)}
            onBlur={handleBlur}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 min-h-[120px] transition-colors text-gray-700 resize-y"
            placeholder="Write a professional summary that highlights your experience, skills, and career goals..."
          />
          <div className="absolute bottom-3 right-3 text-xs bg-white px-2 py-1 rounded-full shadow-sm border border-gray-100">
            {editableContent.length} chars
          </div>
        </div>
        <div className="mt-2 flex justify-between items-center">
          <span className={`text-xs ${feedback.color} font-medium`}>
            {feedback.message}
          </span>
          <span className="text-xs text-gray-500">
            Recommended: 100-200 characters
          </span>
        </div>
        <div className="mt-4 bg-blue-50 border border-blue-100 rounded-md p-3">
          <p className="text-xs text-blue-700">
            <strong>Pro tip:</strong> A great summary briefly describes your expertise, key achievements, and career focus. 
            Keep it concise and tailored to the job you're targeting.
          </p>
        </div>
      </div>
    );
  }

  return (
    <p className="text-gray-700 leading-relaxed bg-white p-4 rounded-md border-l-2 border-gray-300 italic">
      {editableContent || (
        <span className="text-gray-400">No professional summary added yet. Click the edit button to add one.</span>
      )}
    </p>
  );
} 